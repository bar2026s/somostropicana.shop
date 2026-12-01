import { useEffect, useState } from "react"
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react"
import { WhatsAppIcon } from "./WhatsAppIcon"
import { formatCLP, useCart } from "../lib/cart"
import { trackCartWhatsAppClick, whatsappLink } from "../lib/whatsapp"

export function CartDrawer() {
  const { items, count, total, isOpen, open, close, setQty, remove, clear } = useCart()
  const [name, setName] = useState("")
  const [delivery, setDelivery] = useState("")

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [isOpen, close])

  const lines = items.map((i) => `• ${i.qty} x ${i.name} — ${formatCLP(i.qty * i.price)}`)
  const message = [
    "¡Hola Tropicana! Quiero hacer este pedido:",
    "",
    ...lines,
    "",
    `Total: ${formatCLP(total)}`,
    name.trim() ? `Nombre: ${name.trim()}` : "",
    delivery.trim() ? `Entrega: ${delivery.trim()}` : "",
    "",
    "¿Me confirmas disponibilidad y tiempo de entrega?",
  ]
    .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
    .join("\n")

  return (
    <>
      {count > 0 && !isOpen && (
        <button
          type="button"
          onClick={open}
          aria-label={`Abrir carrito (${count} productos)`}
          className="fixed bottom-ds-lg right-ds-lg z-40 inline-flex items-center gap-ds-sm rounded-full bg-foreground px-ds-lg py-ds-md font-label text-sm font-semibold uppercase tracking-[0.1em] text-background shadow-2xl ring-2 ring-primary transition-transform hover:scale-105" data-oid="91dc0735c1"
        >
          <ShoppingBag className="h-5 w-5 text-primary" data-oid="a4d007dcf4" />
          <span data-oid="5c43443a6c">Carrito</span>
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-ds-xs text-xs text-primary-foreground" data-oid="8a301362fc">{count}</span>
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-labelledby="cart-title" data-oid="ca304bfd03">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={close} data-oid="5ebfb9d9e5" />
          <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-background shadow-2xl" data-oid="a85517f635" data-oid-text-editable="false" data-oid-text-source="element:div|expression:9cc78db6d17d">
            <div className="flex items-center justify-between border-b border-border px-ds-lg py-ds-md" data-oid="c04de12a85">
              <div data-oid="8cf761a1ca">
                <p className="font-label text-label uppercase text-secondary" data-oid="f4d008eaba">Tu pedido</p>
                <h2 id="cart-title" className="font-display text-3xl font-semibold uppercase text-foreground" data-oid="5a8e9cbce7">Carrito</h2>
              </div>
              <button type="button" onClick={close} aria-label="Cerrar carrito" className="flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-accent" data-oid="6cfd8d01f8">
                <X className="h-5 w-5" data-oid="cae25abce0" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-ds-md px-ds-lg text-center" data-oid="27cf4bd3be">
                <ShoppingBag className="h-12 w-12 text-primary" data-oid="43327dfcd5" />
                <p className="font-heading text-2xl font-semibold text-foreground" data-oid="bb883b4587">Tu carrito está vacío</p>
                <p className="font-body text-sm font-light text-muted-foreground" data-oid="c0d418cdcf">Elige tus joyas favoritas y presiona “Comprar”.</p>
                <button type="button" onClick={close} className="ds-button ds-button-secondary" data-oid="7f1941d377">Seguir mirando</button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-border overflow-y-auto px-ds-lg" data-oid="d6f3538873">
                  {items.map((item, index) => (
                    <li key={item.id} data-index={index} className="flex items-start justify-between gap-ds-md py-ds-md" data-oid="74bc9cfe8c" data-oid-shared="true" data-oid-instance-targetable="true">
                      <div className="min-w-0 flex-1" data-oid="ff4e996fa2" data-oid-shared="true" data-oid-instance-targetable="true">
                        <p className="font-heading text-xl font-semibold leading-tight text-foreground" data-oid="b6227a4fee" data-oid-shared="true" data-oid-instance-targetable="true">{item.name}</p>
                        <p className="mt-ds-xs font-body text-sm font-light text-muted-foreground" data-oid="7cafddd71d" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:3806fee90881|text">{formatCLP(item.price)} c/u</p>
                        <div className="mt-ds-sm inline-flex items-center rounded-sm border border-border" data-oid="090bfe1764" data-oid-shared="true" data-oid-instance-targetable="true">
                          <button type="button" aria-label={`Quitar una unidad de ${item.name}`} onClick={() => setQty(item.id, item.qty - 1)} className="flex h-8 w-8 items-center justify-center text-foreground hover:text-primary" data-oid="5e7c140113" data-oid-shared="true" data-oid-instance-targetable="true">
                            <Minus className="h-4 w-4" data-oid="9bd296a178" data-oid-shared="true" data-oid-instance-targetable="true" />
                          </button>
                          <output className="min-w-6 text-center font-label text-sm font-semibold text-foreground" data-oid="cd7e69454d" data-oid-shared="true" data-oid-instance-targetable="true">{item.qty}</output>
                          <button type="button" aria-label={`Agregar una unidad de ${item.name}`} onClick={() => setQty(item.id, Math.min(20, item.qty + 1))} className="flex h-8 w-8 items-center justify-center text-foreground hover:text-primary" data-oid="83211dc26c" data-oid-shared="true" data-oid-instance-targetable="true">
                            <Plus className="h-4 w-4" data-oid="cc5733f252" data-oid-shared="true" data-oid-instance-targetable="true" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-ds-sm" data-oid="e1e1fc21a4" data-oid-shared="true" data-oid-instance-targetable="true">
                        <p className="font-heading text-xl font-semibold text-foreground" data-oid="f84b73ffcf" data-oid-shared="true" data-oid-instance-targetable="true">{formatCLP(item.qty * item.price)}</p>
                        <button type="button" onClick={() => remove(item.id)} aria-label={`Eliminar ${item.name}`} className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-destructive" data-oid="9fbb202400" data-oid-shared="true" data-oid-instance-targetable="true">
                          <Trash2 className="h-4 w-4" data-oid="f4fdf5d4ba" data-oid-shared="true" data-oid-instance-targetable="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-border bg-card px-ds-lg py-ds-md" data-oid="37f233a057">
                  <div className="grid gap-ds-sm" data-oid="4c0c4eb736">
                    <div className="ds-field" data-oid="f3d363f69c">
                      <label htmlFor="cart-name" className="ds-field-label" data-oid="d3f19780f7">Tu nombre (opcional)</label>
                      <input id="cart-name" className="ds-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej: Camila" data-oid="4a4ae3b4c3" />
                    </div>
                    <div className="ds-field" data-oid="39c8adedd8">
                      <label htmlFor="cart-delivery" className="ds-field-label" data-oid="bf9cc2b51d">Comuna o estación de metro (opcional)</label>
                      <input id="cart-delivery" className="ds-input" value={delivery} onChange={(e) => setDelivery(e.target.value)} placeholder="Ej: Providencia / Metro Los Leones" data-oid="35100820ee" />
                    </div>
                  </div>
                  <div className="mt-ds-md flex items-baseline justify-between" data-oid="979ac9114e">
                    <span className="font-label text-label uppercase text-muted-foreground" data-oid="1376bd9bfa" data-oid-text-editable="false" data-oid-text-source="text|expression:ee9f38e186ba|expression:bf5d35519fb5|text">Total ({count} {count === 1 ? "producto" : "productos"})</span>
                    <p className="font-display text-4xl font-semibold text-foreground" data-oid="3daa61693f">{formatCLP(total)}</p>
                  </div>
                  <a
                    href={whatsappLink(message)}
                    onClick={(event) => trackCartWhatsAppClick(event, items)}
                    onAuxClick={(event) => trackCartWhatsAppClick(event, items)}
                    target="_blank"
                    rel="noreferrer"
                    className="ds-button ds-button-primary mt-ds-md inline-flex w-full items-center justify-center gap-ds-sm py-ds-md text-base font-semibold uppercase tracking-[0.08em]" data-oid="85438d4275"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    Enviar pedido por WhatsApp
                  </a>
                  <button type="button" onClick={clear} className="mt-ds-sm w-full font-label text-xs uppercase tracking-[0.14em] text-muted-foreground hover:text-destructive" data-oid="1a6b361750">Vaciar carrito</button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  )
}
