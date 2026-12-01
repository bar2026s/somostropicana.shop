import { Gift, Heart, ShieldCheck, Sparkles } from "lucide-react"
import { WhatsAppIcon } from "./WhatsAppIcon"
import { trackWhatsAppClick, whatsappLink } from "../lib/whatsapp"

export function GuaranteeSection() {
  return (
    <section id="garantia" className="relative overflow-hidden bg-background py-ds-xl sm:py-ds-2xl lg:py-ds-3xl" data-oid="4eb965b85e" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-primary/15 blur-3xl" data-oid="bc743eeea1" />
      <div className="relative mx-auto max-w-7xl px-ds-md sm:px-ds-xl" data-oid="9544cd8775">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center" data-oid="61170dd9a6">
          <p className="inline-flex items-center gap-ds-sm font-label text-label font-semibold uppercase text-secondary" data-oid="5b4cd32177">
            <ShieldCheck className="h-4 w-4" data-oid="f5530eb453" />
            Garantía y cambios
          </p>
          <h2 className="mt-ds-sm flex items-center justify-center gap-ds-sm font-display text-4xl font-semibold uppercase text-foreground sm:text-5xl lg:text-6xl" data-oid="4ca9e55fe5">
            Compra protegida Tropicana
            <Heart className="hidden h-9 w-9 shrink-0 fill-current text-secondary sm:block" data-oid="535953cddd" />
          </h2>
          <p className="mt-ds-md font-body text-base font-light text-muted-foreground sm:text-lg" data-oid="3287b9abf1">Queremos que cada joya que llegue a tus manos sea tan especial como la imaginaste.</p>
        </div>

        <div className="mt-ds-xl grid gap-ds-lg md:grid-cols-2" data-oid="d48b9084cd">
          <article className="rounded-lg border border-primary/40 bg-accent p-ds-lg shadow-sm sm:p-ds-xl" data-oid="473330378d">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground" data-oid="5140886e17">
              <Sparkles className="h-5 w-5" data-oid="310f9ba892" />
            </span>
            <h3 className="mt-ds-md font-heading text-2xl font-semibold text-foreground sm:text-3xl" data-oid="d2a66f3eca">Revisamos cada pedido</h3>
            <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="1e8eff5657">Antes de enviarlo, comprobamos que las joyas estén en buen estado y correspondan a tu compra.</p>
          </article>

          <article className="rounded-lg border border-primary/40 bg-accent p-ds-lg shadow-sm sm:p-ds-xl" data-oid="57c7bc0e73">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground" data-oid="9a0c3a3839">
              <Heart className="h-5 w-5" data-oid="120eb9d042" />
            </span>
            <h3 className="mt-ds-md font-heading text-2xl font-semibold text-foreground sm:text-3xl" data-oid="8c6b9b11cd">¿Tu joya llegó con algún problema?</h3>
            <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="30992c27f4">Por ejemplo: pieza rota, chapa desgastada o un producto distinto al que pediste. Escríbenos por WhatsApp con tu número de pedido y fotos, y respondemos en un máximo de 24 horas hábiles. Si el problema es de fabricación o de envío, los costos de devolución y reposición los asumimos nosotros.</p>
          </article>

          <article className="rounded-lg border border-primary/40 bg-accent p-ds-lg shadow-sm sm:p-ds-xl" data-oid="7f317bc087">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-success text-success-foreground" data-oid="5dcea802cc">
              <Gift className="h-5 w-5" data-oid="0566edb857" />
            </span>
            <h3 className="mt-ds-md font-heading text-2xl font-semibold text-foreground sm:text-3xl" data-oid="18593ebf91">¿Quieres cambiar un regalo?</h3>
            <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="c4e6966fa9">Ofrecemos cambios voluntarios dentro de los 7 días posteriores a la entrega, siempre que la joya esté sin uso, en buen estado y sujeta a disponibilidad. Los costos de envío del cambio son a cargo del cliente. Los aros no admiten cambio voluntario por razones de higiene.</p>
          </article>

          <article className="flex flex-col rounded-lg bg-foreground p-ds-lg shadow-sm sm:p-ds-xl" data-oid="46f49e5418">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground" data-oid="3eb5da7e50">
              <WhatsAppIcon className="h-5 w-5" />
            </span>
            <h3 className="mt-ds-md font-heading text-2xl font-semibold text-background sm:text-3xl" data-oid="ff9e2f6a34">Estamos para ayudarte</h3>
            <p className="mt-ds-sm flex-1 font-body font-light text-background/80" data-oid="56c135300e">Toda nuestra atención posventa se realiza por WhatsApp.</p>
            <a href={whatsappLink("Hola, necesito ayuda con mi pedido de Tropicana. Mi número de pedido es: ")} onClick={trackWhatsAppClick} onAuxClick={trackWhatsAppClick} target="_blank" rel="noreferrer" className="ds-button ds-button-primary mt-ds-lg inline-flex w-full items-center justify-center gap-ds-sm sm:w-fit" data-oid="07d1bb625f">
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              Ayuda con mi pedido
            </a>
          </article>
        </div>

        <p className="mx-auto mt-ds-xl max-w-3xl text-center font-body text-xs font-light text-muted-foreground" data-oid="35ee1cf8ca">Esta política de beneficios adicionales no limita los derechos de garantía legal ni de retracto que correspondan conforme a la legislación chilena.</p>
      </div>
    </section>
  )
}
