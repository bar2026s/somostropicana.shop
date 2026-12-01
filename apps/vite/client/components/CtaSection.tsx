import { WhatsAppIcon } from "./SocialIcons"
import { assetPath } from "../lib/assetPath"
import { trackWhatsAppClick, whatsappLink } from "../lib/whatsapp"

export function CtaSection() {
  return (
    <section id="contacto" className="relative overflow-hidden bg-foreground py-ds-xl text-background sm:py-ds-2xl lg:py-ds-3xl" data-oid="d398ba5f4b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[500px] -translate-x-1/2 sm:h-[500px] sm:w-[900px] rounded-full bg-primary/25 blur-3xl" data-oid="d3b0720027" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-ds-md text-center sm:px-ds-xl" data-oid="9cce636cdb">
        <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/logo-cream.png")} alt="Tropicana — Donde tu estilo encuentra significado" className="h-16 w-auto sm:h-24" data-oid="7729996219" />
        <h2 className="mt-ds-xl font-display text-5xl font-semibold leading-none sm:mt-ds-2xl sm:text-6xl lg:text-[80px] text-background" data-oid="45e8691c8e">Esta Navidad, regala <em className="text-primary" data-oid="36c960b89a">significado</em></h2>
        <p className="mt-ds-lg max-w-xl font-body text-base font-light sm:text-lg text-background/80" data-oid="4cf1ec0b64">Stock limitado para las fiestas. Reserva hoy tu joya y asegúrala antes del 24.</p>
        <a
          href={whatsappLink("¡Hola Tropicana! Quiero hablar con una asesora para elegir una joya de Navidad.")}
          onClick={trackWhatsAppClick}
          onAuxClick={trackWhatsAppClick}
          target="_blank"
          rel="noreferrer"
          className="ds-button ds-button-primary mt-ds-xl inline-flex items-center gap-ds-sm px-ds-lg py-ds-md text-base sm:px-ds-xl sm:text-lg" data-oid="44883d00cb"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          Hablar con una asesora
        </a>
      </div>
    </section>
  )
}
