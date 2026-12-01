import { Link } from "react-router-dom"
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./SocialIcons"
import { WHATSAPP_DISPLAY, trackWhatsAppClick, whatsappLink } from "../lib/whatsapp"

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background" data-oid="12f5990420" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-ds-md border-t border-background/15 px-ds-md py-ds-lg text-center sm:px-ds-xl lg:flex-row" data-oid="6a8c0f1e9d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
        <p className="font-body text-sm font-light text-background/60" data-oid="e16506328f" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">© 2026 Tropicana Joyas</p>
        <nav aria-label="Enlaces del pie" className="flex flex-wrap items-center justify-center gap-x-ds-lg gap-y-ds-sm" data-oid="ff997c8864" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <Link to="/politicas" className="font-body text-sm font-normal text-background/80 underline-offset-4 hover:text-primary hover:underline" data-oid="511ef90344" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Compra protegida y cambios</Link>
          <Link to="/preguntas" className="font-body text-sm font-normal text-background/80 underline-offset-4 hover:text-primary hover:underline" data-oid="0fd7ef2599" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Preguntas frecuentes</Link>
          <span className="whitespace-nowrap font-body text-sm font-light text-background/60" data-oid="dd72f35c9b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="text|expression:51a6799aaa5d">WhatsApp {WHATSAPP_DISPLAY}</span>
        </nav>
        <div className="flex items-center gap-ds-sm" data-oid="60d7430497" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <a href="https://www.instagram.com/somostropicana/" target="_blank" rel="noreferrer" aria-label="Instagram de Tropicana" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background hover:border-primary hover:text-primary" data-oid="7d01f14b5e" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <InstagramIcon className="h-5 w-5" />
          </a>
          <a href="https://www.tiktok.com/@somostropicana?lang=es-419" target="_blank" rel="noreferrer" aria-label="TikTok de Tropicana" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background hover:border-primary hover:text-primary" data-oid="e0db7858a8" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <TikTokIcon className="h-5 w-5" />
          </a>
          <a href={whatsappLink("¡Hola Tropicana!")} onClick={trackWhatsAppClick} onAuxClick={trackWhatsAppClick} target="_blank" rel="noreferrer" aria-label="WhatsApp de Tropicana" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background hover:border-primary hover:text-primary" data-oid="1a531bfca9" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
