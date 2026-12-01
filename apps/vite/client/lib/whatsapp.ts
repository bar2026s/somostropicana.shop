import type { MouseEvent } from "react"
import { trackMetaContact, trackMetaInitiateCheckout, type MetaProduct } from "./metaMeasurement"

export const WHATSAPP_DISPLAY = "+56 9 5730 5651"
export const WHATSAPP_NUMBER = "56957305651"

function isMobileDevice(): boolean {
  if (typeof navigator === "undefined") return false
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
}

export function whatsappLink(message: string): string {
  const text = encodeURIComponent(message)
  // Mobile: open the WhatsApp app directly.
  if (isMobileDevice()) {
    return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${text}`
  }
  // Desktop: go straight to WhatsApp Web so the tab doesn't close trying to launch the app.
  return `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${text}`
}

// Native anchor navigation is preserved: tracking starts synchronously before WhatsApp opens.
export function trackWhatsAppClick(event: MouseEvent<HTMLAnchorElement>): void {
  if (event.defaultPrevented || (event.button !== 0 && event.button !== 1)) return
  trackMetaContact()
}

export function trackCartWhatsAppClick(event: MouseEvent<HTMLAnchorElement>, items: readonly MetaProduct[]): void {
  if (event.defaultPrevented || (event.button !== 0 && event.button !== 1) || !items.length) return
  trackMetaInitiateCheckout(items)
  trackMetaContact(items)
}
