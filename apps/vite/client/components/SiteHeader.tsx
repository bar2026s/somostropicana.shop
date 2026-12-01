import { useEffect, useState } from "react"
import { ShoppingBag } from "lucide-react"
import { useCart } from "../lib/cart"
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./SocialIcons"
import { AnnouncementBar } from "./AnnouncementBar"
import { assetPath } from "../lib/assetPath"
import { trackWhatsAppClick, whatsappLink } from "../lib/whatsapp"

const SECTION_IDS = ["inicio", "coleccion", "preventa", "regalo", "pedidos", "preguntas", "contacto"]

export function SiteHeader() {
  const [active, setActive] = useState("inicio")
  const { count, open } = useCart()

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const offset = 160
      let current = "inicio"
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top - offset <= 0) current = id
      }
      setActive((prev) => {
        if (prev !== current) {
          window.history.replaceState(null, "", current === "inicio" ? window.location.pathname : `#${current}`)
        }
        return current
      })
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur" data-oid="7cd32f6a73" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <AnnouncementBar />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-ds-md px-ds-md py-ds-sm sm:px-ds-xl sm:py-ds-md" data-oid="34a78fb56c">
        <a href="#inicio" className="block" data-oid="1d31c9aabe">
          <img src={assetPath("mercury-attachments/logo-brown.png")} alt="Tropicana" className="h-8 w-auto sm:h-10" data-oid="d45d153da9" />
        </a>
        <nav className="hidden items-center gap-ds-md md:flex xl:gap-ds-lg" data-oid="9721884c72">
          <a href="#coleccion" aria-current={active === "coleccion" ? "location" : undefined} className="border-b-2 border-transparent py-ds-xs font-label text-label uppercase text-foreground transition-colors hover:text-primary aria-[current=location]:border-primary aria-[current=location]:text-primary" data-oid="298e13db45">Colección</a>
          <a href="#preventa" aria-current={active === "preventa" ? "location" : undefined} className="border-b-2 border-transparent py-ds-xs font-label text-label uppercase text-foreground transition-colors hover:text-primary aria-[current=location]:border-primary aria-[current=location]:text-primary" data-oid="ce63248c5c">Preventa</a>
          <a href="#regalo" aria-current={active === "regalo" ? "location" : undefined} className="border-b-2 border-transparent py-ds-xs font-label text-label uppercase text-foreground transition-colors hover:text-primary aria-[current=location]:border-primary aria-[current=location]:text-primary" data-oid="e6b5805093">Regalar</a>
          <a href="#pedidos" aria-current={active === "pedidos" ? "location" : undefined} className="border-b-2 border-transparent py-ds-xs font-label text-label uppercase text-foreground transition-colors hover:text-primary aria-[current=location]:border-primary aria-[current=location]:text-primary" data-oid="729683fa50">Cómo pedir</a>
          <a href="#preguntas" aria-current={active === "preguntas" ? "location" : undefined} className="hidden border-b-2 border-transparent py-ds-xs font-label text-label uppercase text-foreground transition-colors hover:text-primary aria-[current=location]:border-primary aria-[current=location]:text-primary lg:inline" data-oid="772e05801e">Preguntas</a>
        </nav>
        <div className="flex items-center gap-ds-sm sm:gap-ds-md" data-oid="f823f38ed3">
          <a href="https://www.instagram.com/somostropicana/" target="_blank" rel="noreferrer" aria-label="Instagram de Tropicana" className="hidden h-9 w-9 items-center justify-center rounded-full text-foreground hover:bg-accent hover:text-primary sm:inline-flex" data-oid="f6b9453887">
            <InstagramIcon className="h-5 w-5" />
          </a>
          <a href="https://www.tiktok.com/@somostropicana?lang=es-419" target="_blank" rel="noreferrer" aria-label="TikTok de Tropicana" className="hidden h-9 w-9 items-center justify-center rounded-full text-foreground hover:bg-accent hover:text-primary sm:inline-flex" data-oid="5c4c501ef4">
            <TikTokIcon className="h-5 w-5" />
          </a>
        <button
          type="button"
          onClick={open}
          aria-label={`Abrir carrito (${count} productos)`}
          className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-foreground hover:bg-accent hover:text-primary" data-oid="d441de0d93" data-oid-text-editable="false"
        >
          <ShoppingBag className="h-5 w-5" data-oid="f76135e1c8" />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-ds-xs font-label text-[11px] font-semibold text-secondary-foreground" data-oid="0b48a48ba1">{count}</span>
          )}
        </button>
        <a
          href={whatsappLink("¡Hola Tropicana! Quiero hacer un pedido de Navidad 🎄")}
          onClick={trackWhatsAppClick}
          onAuxClick={trackWhatsAppClick}
          target="_blank"
          rel="noreferrer"
          className="ds-button ds-button-primary inline-flex shrink-0 items-center gap-ds-sm whitespace-nowrap" data-oid="ccc9e0766c"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span className="sm:hidden" data-oid="9505985768">Pedir</span>
          <span className="hidden sm:inline" data-oid="8a2fb3db1b">Pedir por WhatsApp</span>
        </a>
        </div>
      </div>
    </header>
  )
}
