// Netlify Function (v2, ESM): Meta Conversions API relay for SOMOSTROPICANA.
// Public URL after deploy: /.netlify/functions/meta-capi
// Secrets live ONLY in Netlify environment variables (scope: Functions):
//   META_CAPI_ACCESS_TOKEN  (required)  – never commit it, never prefix with VITE_
//   META_PIXEL_ID           (optional)  – defaults to the existing pixel below
//   META_TEST_EVENT_CODE    (optional)  – only while using Meta "Test events"
//   META_ALLOWED_ORIGINS    (optional)  – comma list, e.g. https://somostropicana.cl,https://www.somostropicana.cl

const DEFAULT_PIXEL_ID = "2127467711467756"
const GRAPH_VERSION = "v21.0"
const ALLOWED_EVENTS = new Set(["AddToCart", "InitiateCheckout", "Contact"])
const MAX_BODY_BYTES = 8 * 1024
const MAX_VALUE_CLP = 50_000_000
const EVENT_ID_RE = /^[A-Za-z0-9-]{16,64}$/
const PRODUCT_ID_RE = /^[A-Za-z0-9._-]{1,120}$/
const FB_COOKIE_RE = /^fb\.\d+\.\d+\.[A-Za-z0-9._-]{1,450}$/

function allowedOrigins(req) {
  const fromEnv = (process.env.META_ALLOWED_ORIGINS || "")
    .split(",")
    .map((value) => value.trim().replace(/\/$/, ""))
    .filter(Boolean)
  const self = new URL(req.url).origin
  return new Set([self, ...fromEnv])
}

function json(status, body, origin) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    Vary: "Origin",
  }
  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
    headers["Access-Control-Allow-Headers"] = "Content-Type"
  }
  return new Response(JSON.stringify(body), { status, headers })
}

const isSafeInt = (value, min, max) =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= min && value <= max

function validateCustomData(eventName, data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return null
  const keys = Object.keys(data)

  // Contact for a plain enquiry carries no commerce data.
  if (eventName === "Contact" && keys.length === 0) return {}

  if (data.currency !== "CLP" || data.content_type !== "product") return null
  if (!isSafeInt(data.value, 0, MAX_VALUE_CLP) || !isSafeInt(data.num_items, 1, 500)) return null
  if (!Array.isArray(data.contents) || data.contents.length < 1 || data.contents.length > 50) return null
  if (!Array.isArray(data.content_ids) || data.content_ids.length !== data.contents.length) return null

  let total = 0
  let count = 0
  const contents = []
  for (let i = 0; i < data.contents.length; i++) {
    const item = data.contents[i]
    if (!item || typeof item !== "object") return null
    if (typeof item.id !== "string" || !PRODUCT_ID_RE.test(item.id)) return null
    if (item.id !== data.content_ids[i]) return null
    if (!isSafeInt(item.quantity, 1, 500) || !isSafeInt(item.item_price, 0, MAX_VALUE_CLP)) return null
    total += item.quantity * item.item_price
    count += item.quantity
    contents.push({ id: item.id, quantity: item.quantity, item_price: item.item_price })
  }
  if (total !== data.value || count !== data.num_items) return null

  return {
    currency: "CLP",
    value: data.value,
    content_type: "product",
    content_ids: contents.map((item) => item.id),
    contents,
    num_items: count,
  }
}

export default async (req, context) => {
  const origins = allowedOrigins(req)
  const origin = req.headers.get("origin")
  const corsOrigin = origin && origins.has(origin) ? origin : null

  if (req.method === "OPTIONS") {
    return corsOrigin ? new Response(null, { status: 204, headers: {
      "Access-Control-Allow-Origin": corsOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "600",
      Vary: "Origin",
    } }) : json(403, { ok: false, error: "origin_not_allowed" })
  }
  if (req.method !== "POST") return json(405, { ok: false, error: "method_not_allowed" }, corsOrigin)
  if (!corsOrigin) return json(403, { ok: false, error: "origin_not_allowed" })

  const token = process.env.META_CAPI_ACCESS_TOKEN
  if (!token) return json(500, { ok: false, error: "missing_server_config" }, corsOrigin)

  const raw = await req.text()
  if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "payload_too_large" }, corsOrigin)

  let body
  try {
    body = JSON.parse(raw)
  } catch {
    return json(400, { ok: false, error: "invalid_json" }, corsOrigin)
  }

  const eventName = body?.event_name
  if (!ALLOWED_EVENTS.has(eventName)) return json(400, { ok: false, error: "invalid_event_name" }, corsOrigin)

  const eventId = body?.event_id
  if (typeof eventId !== "string" || !EVENT_ID_RE.test(eventId)) {
    return json(400, { ok: false, error: "invalid_event_id" }, corsOrigin)
  }

  let sourceUrl
  try {
    const parsed = new URL(body?.event_source_url)
    if (!origins.has(parsed.origin)) throw new Error("origin")
    sourceUrl = `${parsed.origin}${parsed.pathname}`
  } catch {
    return json(400, { ok: false, error: "invalid_event_source_url" }, corsOrigin)
  }

  const customData = validateCustomData(eventName, body?.custom_data)
  if (!customData) return json(400, { ok: false, error: "invalid_custom_data" }, corsOrigin)

  // Server-trusted values only: IP from Netlify's connection metadata, UA from the request.
  const userData = {
    client_ip_address: context?.ip || undefined,
    client_user_agent: (req.headers.get("user-agent") || "").slice(0, 512) || undefined,
  }
  const fbp = body?.user_data?.fbp
  const fbc = body?.user_data?.fbc
  if (typeof fbp === "string" && FB_COOKIE_RE.test(fbp)) userData.fbp = fbp
  if (typeof fbc === "string" && FB_COOKIE_RE.test(fbc)) userData.fbc = fbc
  if (!userData.client_ip_address || !userData.client_user_agent) {
    return json(400, { ok: false, error: "missing_client_context" }, corsOrigin)
  }

  const payload = {
    data: [
      {
        event_name: eventName,
        event_id: eventId,
        event_time: Math.floor(Date.now() / 1000),
        action_source: "website",
        event_source_url: sourceUrl,
        user_data: userData,
        custom_data: customData,
      },
    ],
  }
  const testCode = process.env.META_TEST_EVENT_CODE
  if (testCode) payload.test_event_code = testCode

  const pixelId = process.env.META_PIXEL_ID || DEFAULT_PIXEL_ID
  const endpoint = `https://graph.facebook.com/${GRAPH_VERSION}/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(token)}`

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) {
      // Never log the token or full cookies.
      console.error("meta-capi: Meta rejected event", eventName, response.status, result?.error?.message)
      return json(502, { ok: false, error: "meta_rejected" }, corsOrigin)
    }
    return json(200, { ok: true, events_received: result?.events_received ?? 0 }, corsOrigin)
  } catch (error) {
    console.error("meta-capi: network error", eventName, String(error?.message || error).slice(0, 200))
    return json(502, { ok: false, error: "meta_unreachable" }, corsOrigin)
  }
}
