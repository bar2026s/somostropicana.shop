import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

export function FaqSection({ full = false }: { full?: boolean }) {
  return (
    <section id="preguntas" className="scroll-mt-32 relative overflow-hidden bg-accent py-ds-xl sm:py-ds-2xl lg:py-ds-3xl" data-oid="60bc0f56ec" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-primary/20 blur-3xl" data-oid="73ea4f2222" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      <div className="relative mx-auto grid max-w-7xl gap-ds-xl px-ds-md sm:px-ds-xl lg:grid-cols-12 lg:gap-ds-2xl" data-oid="863226d651" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
        <div className="lg:col-span-4" data-oid="776128d006" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div className="lg:sticky lg:top-32" data-oid="aadeb439c3" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="element:p|element:h2|element:p|expression:6dcd05a49fed">
            <p className="font-label text-label uppercase text-secondary" data-oid="f252fa1397" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Resolvemos tus dudas</p>
            <h2 className="mt-ds-sm font-display text-4xl font-semibold uppercase text-foreground sm:text-5xl lg:text-6xl" data-oid="b522732925" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Preguntas frecuentes</h2>
            <p className="mt-ds-md font-body font-light text-muted-foreground" data-oid="ae7617d60f" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Lo que más nos preguntan antes de pedir.</p>
            {!full && (
              <Link to="/preguntas" className="ds-button ds-button-secondary mt-ds-lg inline-flex w-full items-center justify-center gap-ds-sm sm:w-fit" data-oid="72c4c8c68f" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                Ver todas las preguntas
                <ArrowRight className="h-4 w-4 shrink-0" data-oid="0ea8f01dac" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
              </Link>
            )}
          </div>
        </div>

        <div className="divide-y divide-primary/30 rounded-lg border border-primary/40 bg-background px-ds-md shadow-sm sm:px-ds-lg lg:col-span-8" data-oid="5e48762201" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="element:details|element:details|element:details|element:details|element:details|expression:a99305ad963e">
          <details className="group py-ds-md" open data-oid="a5701ae025" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="5d86b478c2" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="8f76d8d050" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Cómo hago un pedido?</h3>
              <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="2b84a42fa5" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
            </summary>
            <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="50d58d5ea5" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Elige tu joya en el catálogo, toca “Pedir por WhatsApp” y envíanos el mensaje ya armado. Te confirmamos disponibilidad, el total con envío y los datos para pagar. Así de simple.</p>
          </details>

          <details className="group py-ds-md" data-oid="0532794bce" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="e1104d3198" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="320eed4003" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Qué métodos de pago aceptan?</h3>
              <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="3c065b8f10" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
            </summary>
            <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="2830a3e8b4" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Transferencia bancaria, efectivo y pago contra entrega en estaciones de metro. Te enviamos los datos de transferencia al confirmar tu pedido.</p>
          </details>

          <details className="group py-ds-md" data-oid="354be327bf" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="cdbedf2aaf" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="66a4c9e76e" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Cuánto demora el envío?</h3>
              <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="e360505296" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
            </summary>
            <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="51c7e2fc22" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Los pedidos llegan en 3 días hábiles desde la confirmación del pago. Para recibir antes de Navidad, pide antes del [fecha límite, por ejemplo 15 de diciembre].</p>
          </details>

          <details className="group py-ds-md" data-oid="9825cfe7e6" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="30d8ed7c77" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="3d042f512c" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Puedo cambiar un regalo?</h3>
              <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="6ae3d87691" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
            </summary>
            <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="d521e06c78" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Sí, dentro de los 7 días posteriores a la entrega, según las condiciones de nuestra <Link to="/politicas" className="font-medium text-foreground underline underline-offset-2 hover:text-primary" data-oid="ee8d355453" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">política de cambios</Link>. Los aros no admiten cambio voluntario por razones de higiene.</p>
          </details>

          <details className="group py-ds-md" data-oid="1155d40a54" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="68d8eb5c3c" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
              <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="bfaa37a0a3" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Qué materiales usan?</h3>
              <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="0510f4097d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
            </summary>
            <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="7d1e84be7b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">[Completar: por ejemplo, baño de oro de 18k sobre acero inoxidable, o el material exacto de cada línea]. Cuidamos el acabado para que dure y luzca como el primer día.</p>
          </details>

          {full && (
            <>
              <details className="group py-ds-md" data-oid="bb5d0284e4" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="a98e6aa530" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="2b6ebb00f2" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Cuánto cuesta el envío?</h3>
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="040daf7fc8" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
                </summary>
                <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="6cdc8f2b82" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Depende de la comuna y el método de entrega. Te lo confirmamos en el mensaje antes de pagar, para que sepas el total final desde el inicio.</p>
              </details>

              <details className="group py-ds-md" data-oid="421019e753" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="47b5f73425" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="9cad8fdc0d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Hacen envíos fuera de Santiago?</h3>
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="f489703c9b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
                </summary>
                <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="d47816b421" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">[Completar: zonas de cobertura y si hay costo adicional]. Si tienes dudas sobre tu comuna, escríbenos y te confirmamos.</p>
              </details>

              <details className="group py-ds-md" data-oid="d117796ab6" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="871d1cfd47" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="8600d1a85b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Qué diferencia hay entre transferencia + envío y contra entrega en metro?</h3>
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="b269768f2a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
                </summary>
                <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="0359beb715" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Con transferencia, pagas por adelantado y recibes tu joya en tu domicilio. Con contra entrega en metro, pagas al recibir en una estación de metro, en efectivo o transferencia.</p>
              </details>

              <details className="group py-ds-md" data-oid="6677540d08" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="e2c068ba33" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="d722151492" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Cómo cuido mi joya?</h3>
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="aaf5cba415" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
                </summary>
                <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="643fccb332" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Guárdala en un lugar seco y separada de otras piezas, retírala antes de ducharte, nadar o usar perfumes y cremas, y límpiala suavemente con un paño suave.</p>
              </details>

              <details className="group py-ds-md" data-oid="1be6e6b27f" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="9e717fe1ab" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="0e94bdf182" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Qué talla necesito para anillos y pulseras?</h3>
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="23968dceda" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
                </summary>
                <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="21556280d0" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Anillos abiertos y ear cuffs son de talla única ajustable. Para pulseras, [completar: medida estándar o guía de tallas]. Si tienes dudas, escríbenos y te ayudamos a elegir.</p>
              </details>

              <details className="group py-ds-md" data-oid="a5669b1a5a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="5549b97587" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="0e5528d4e7" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Los aros son hipoalergénicos?</h3>
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="dd5a1017ad" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
                </summary>
                <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="061dceb28d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">[Completar: si los materiales son aptos para piel sensible, por ejemplo, níquel free.]</p>
              </details>

              <details className="group py-ds-md" data-oid="af5ed7fa27" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="a00ed8aaf4" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="a09457186e" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Puedo personalizar mi regalo o pedir envoltorio?</h3>
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="076fe38057" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
                </summary>
                <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="de18b36c52" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">[Completar: si ofreces envoltorio o tarjeta personalizada, y si tiene costo.] También puedes armar un set de regalo con anillo + aros o ear cuff.</p>
              </details>

              <details className="group py-ds-md" data-oid="63c7ce4983" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-ds-md" data-oid="aa6a4b8185" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="131c5499c5" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">¿Qué pasa si mi joya llega con algún problema?</h3>
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-primary transition-transform group-open:rotate-45" data-oid="eb5a215202" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">+</span>
                </summary>
                <p className="mt-ds-sm font-body font-light text-muted-foreground" data-oid="23e25291a5" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">Revisa nuestra página <Link to="/politicas" className="font-medium text-foreground underline underline-offset-2 hover:text-primary" data-oid="bf12784eb9" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">“Compra protegida Tropicana”</Link>. Escríbenos por WhatsApp con tu número de pedido y fotos, y lo resolvemos.</p>
              </details>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
