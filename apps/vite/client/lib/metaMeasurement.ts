// GTM owns the existing Meta pixel. Never load fbevents.js, call init, or emit PageView here.
const PIXEL_ID = "2127467711467756"
const EVENT_NAMES = new Set(["AddToCart", "InitiateCheckout", "Contact"])

export type MetaEventName = "AddToCart" | "InitiateCheckout" | "Contact"
export type MetaProduct = { id: string; name: string; price: number; qty: number }

type CommerceData = {
  currency: "CLP"
  value: number
  content_type: "product"
  content_ids: string[]
  contents: { id: string; quantity: number; item_price: number }[]
  num_items: number
}

type EventData = Partial<CommerceData>
type MetaEvent = {
  event_name: MetaEventName
  event_id: string
  event_source_url: string
  custom_data: EventData
  user_data: { fbp?: string; fbc?: string }
}

type PixelFunction = (
  command: "trackSingle",
  pixelId: string,
  eventName: MetaEventName,
  parameters: EventData,
  options: { eventID: string },
) => void

// Public endpoint of the Netlify Function (no secret here; the token lives only in Netlify env).
// Production builds default to the same-origin function; VITE_META_CAPI_ENDPOINT can override it.
function configuredEndpoint(): string | null {
  const override = import.meta.env.VITE_META_CAPI_ENDPOINT
  const value =
    typeof override === "string" && override.trim()
      ? override
      : import.meta.env.PROD && typeof window !== "undefined" && window.location.protocol === "https:"
        ? `${window.location.origin}/.netlify/functions/meta-capi`
        : ""
  if (!value) return null
  try {
    const url = new URL(value)
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) return null
    return url.href
  } catch {
    return null
  }
}

const capiEndpoint = configuredEndpoint()
const pendingPixelEvents: { event: MetaEvent; expires: number }[] = []
let pixelTimer: number | undefined

export function isValidMetaProduct(value: unknown): value is MetaProduct {
  if (!value || typeof value !== "object") return false
  const item = value as Partial<MetaProduct>
  return (
    typeof item.id === "string" && item.id.trim().length > 0 && item.id.length <= 200 &&
    typeof item.name === "string" && item.name.trim().length > 0 && item.name.length <= 200 &&
    typeof item.price === "number" && Number.isSafeInteger(item.price) && item.price >= 0 &&
    typeof item.qty === "number" && Number.isSafeInteger(item.qty) && item.qty > 0 &&
    Number.isSafeInteger(item.price * item.qty)
  )
}

function commerceData(items: readonly MetaProduct[]): CommerceData | null {
  if (!items.length || !items.every(isValidMetaProduct)) return null
  const value = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const count = items.reduce((sum, item) => sum + item.qty, 0)
  if (!Number.isSafeInteger(value) || value < 0 || !Number.isSafeInteger(count)) return null
  return {
    currency: "CLP",
    value,
    content_type: "product",
    content_ids: items.map((item) => item.id),
    contents: items.map((item) => ({ id: item.id, quantity: item.qty, item_price: item.price })),
    num_items: count,
  }
}

function eventId(): string {
  if (typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID()
  const bytes = window.crypto.getRandomValues(new Uint8Array(16))
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("")
}

function attributionCookie(name: "_fbp" | "_fbc"): string | undefined {
  try {
    const part = document.cookie.split(";").find((cookie) => cookie.trim().startsWith(`${name}=`))
    if (!part) return undefined
    const value = decodeURIComponent(part.trim().slice(name.length + 1))
    return /^fb\.\d+\.\d+\.[A-Za-z0-9._-]{1,450}$/.test(value) ? value : undefined
  } catch {
    return undefined
  }
}

function flushPixelEvents(): void {
  pixelTimer = undefined
  const pixel = (window as Window & { fbq?: PixelFunction }).fbq
  const now = Date.now()
  const remaining = pendingPixelEvents.splice(0)
  for (const queued of remaining) {
    if (queued.expires <= now) continue
    if (typeof pixel !== "function") {
      pendingPixelEvents.push(queued)
      continue
    }
    try {
      pixel("trackSingle", PIXEL_ID, queued.event.event_name, queued.event.custom_data, {
        eventID: queued.event.event_id,
      })
    } catch {
      // Tracking must never block shopping or navigation. Do not resend a possibly delivered event.
    }
  }
  if (pendingPixelEvents.length) pixelTimer = window.setTimeout(flushPixelEvents, 250)
}

function sendServerCopy(event: MetaEvent): void {
  if (!capiEndpoint) return
  // No IP, user agent, event_time, form fields, WhatsApp text, or secret is supplied by the client.
  // The receiver must validate again and obtain time/IP/user-agent from its trusted server context.
  void fetch(capiEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event),
    credentials: new URL(capiEndpoint).origin === window.location.origin ? "same-origin" : "omit",
    keepalive: true,
    mode: "cors",
    redirect: "error",
  }).then((response) => {
    if (!response.ok) console.warn("Tropicana: el receptor CAPI no confirmó el evento.")
  }).catch(() => {
    console.warn("Tropicana: no se pudo entregar el evento al receptor CAPI.")
  })
}

function emit(eventName: MetaEventName, customData: EventData): void {
  if (!EVENT_NAMES.has(eventName) || typeof window === "undefined") return
  try {
    const event: MetaEvent = {
      event_name: eventName,
      event_id: eventId(),
      // Avoid leaking query-string or fragment values to either channel.
      event_source_url: `${window.location.origin}${window.location.pathname}`,
      custom_data: customData,
      user_data: {
        fbp: attributionCookie("_fbp"),
        fbc: attributionCookie("_fbc"),
      },
    }
    // One immutable envelope and ID for both channels; no GTM custom event that could fire a second tag.
    if (pendingPixelEvents.length < 100) {
      pendingPixelEvents.push({ event, expires: Date.now() + 30_000 })
      if (pixelTimer === undefined) flushPixelEvents()
    }
    sendServerCopy(event)
  } catch {
    // Measurement failures must not affect the cart or WhatsApp.
  }
}

export function trackMetaAddToCart(item: MetaProduct): void {
  const data = commerceData([item])
  if (data) emit("AddToCart", data)
}

export function trackMetaInitiateCheckout(items: readonly MetaProduct[]): void {
  const data = commerceData(items)
  if (data) emit("InitiateCheckout", data)
}

export function trackMetaContact(items?: readonly MetaProduct[]): void {
  const data = items ? commerceData(items) : {}
  if (data) emit("Contact", data)
}
