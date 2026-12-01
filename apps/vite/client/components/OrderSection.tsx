import { Link } from "react-router-dom"
import { ShieldCheck } from "lucide-react"
import { WHATSAPP_DISPLAY } from "../lib/whatsapp"

export function OrderSection() {
  return (
    <section id="pedidos" className="scroll-mt-32 bg-background py-ds-xl sm:py-ds-2xl" data-oid="8cbedf6452" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-7xl px-ds-md sm:px-ds-xl" data-oid="9d95efa4a4">
        <div className="flex flex-col gap-ds-xs text-center lg:flex-row lg:items-end lg:justify-between lg:text-left" data-oid="87d5a9dca3">
          <p className="font-label text-label uppercase text-secondary" data-oid="3c9659d4e2">Cómo pedir</p>
          <h2 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl" data-oid="6f1db57c11">Tres pasos y es tuyo</h2>
        </div>

        <ol className="mt-ds-lg grid divide-y divide-primary/30 rounded-lg border border-primary/40 bg-accent shadow-md shadow-primary/10 md:grid-cols-3 md:divide-x md:divide-y-0" data-oid="e4ef058be8">
          <li className="flex items-start gap-ds-md p-ds-lg" data-oid="0263f256be">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-2xl font-semibold leading-none text-primary-foreground" data-oid="80257f4b0b">1</span>
            <div data-oid="24c1b449fa">
              <h3 className="font-heading text-2xl font-semibold text-foreground" data-oid="fc3e9815b4">Elige tu joya</h3>
              <p className="mt-ds-xs font-body text-sm font-normal text-muted-foreground" data-oid="1b5d778bf8">Toca “Pedir por WhatsApp” en la pieza que te guste.</p>
            </div>
          </li>
          <li className="flex items-start gap-ds-md p-ds-lg" data-oid="ea82eb15f1">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-2xl font-semibold leading-none text-primary-foreground" data-oid="e6f497e1f4">2</span>
            <div data-oid="03e610f47f">
              <h3 className="font-heading text-2xl font-semibold text-foreground" data-oid="2a77488ab3">Confirmamos por WhatsApp</h3>
              <p className="mt-ds-xs font-body text-sm font-normal text-muted-foreground" data-oid="314df999f0">Disponibilidad y total final al <span className="whitespace-nowrap" data-oid="0c7fe2346d">{WHATSAPP_DISPLAY}</span>.</p>
            </div>
          </li>
          <li className="flex items-start gap-ds-md p-ds-lg" data-oid="613ad69cd7">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-2xl font-semibold leading-none text-primary-foreground" data-oid="08d965cef1">3</span>
            <div data-oid="0a2fe881b9">
              <h3 className="font-heading text-2xl font-semibold text-foreground" data-oid="7db73e5334">Paga y recibe</h3>
              <p className="mt-ds-xs font-body text-sm font-normal text-muted-foreground" data-oid="433e1e879d">Transferencia con envío (delivery o Paket) o pago contra entrega en metro.</p>
            </div>
          </li>
        </ol>

        <p className="mt-ds-md flex flex-wrap items-center justify-center gap-ds-sm text-center font-body text-sm font-normal text-foreground" data-oid="63477c1111">
          <ShieldCheck className="h-4 w-4 shrink-0 text-success" data-oid="f8ec314884" />
          Cambios dentro de 7 días ·
          <Link to="/politicas" className="font-semibold text-success underline underline-offset-2 hover:text-foreground" data-oid="592b058cea">Compra protegida</Link>
        </p>
      </div>
    </section>
  )
}
