import { useEffect, useState } from "react"
import { Check, Minus, Plus, ShoppingBag } from "lucide-react"
import { useCart } from "../lib/cart"

type BuyControlProps = {
  id: string
  name: string
  price: number
  tone?: "light" | "dark"
}

export function BuyControl({ id, name, price, tone = "light" }: BuyControlProps) {
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => setAdded(false), 1600)
    return () => window.clearTimeout(t)
  }, [added])

  return (
    <div data-tone={tone} className="flex w-full flex-col items-stretch gap-ds-xs sm:flex-row" data-oid="e9649e3305" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      <div className="flex items-center justify-between rounded-sm border border-border bg-background" data-oid="f72c170c97" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
        <button
          type="button"
          aria-label={`Quitar una unidad de ${name}`}
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          disabled={qty <= 1}
          className="flex h-9 w-9 items-center justify-center text-foreground transition-colors hover:text-primary disabled:opacity-40" data-oid="0999bbabac" data-oid-callsite-deletable="true" data-oid-callsite-editable="true"
        >
          <Minus className="h-4 w-4" data-oid="4d1c0de5da" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
        </button>
        <output aria-label="Cantidad" className="min-w-6 text-center font-label text-sm font-semibold text-foreground" data-oid="523f1b5072" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{qty}</output>
        <button
          type="button"
          aria-label={`Agregar una unidad de ${name}`}
          onClick={() => setQty((q) => Math.min(20, q + 1))}
          className="flex h-9 w-9 items-center justify-center text-foreground transition-colors hover:text-primary" data-oid="f6d7eb9fb2" data-oid-callsite-deletable="true" data-oid-callsite-editable="true"
        >
          <Plus className="h-4 w-4" data-oid="841125a7e9" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
        </button>
      </div>
      <button
        type="button"
        data-added={added}
        data-tone={tone}
        onClick={() => {
          add({ id, name, price }, qty)
          setQty(1)
          setAdded(true)
        }}
        className="inline-flex flex-1 items-center justify-center gap-ds-xs rounded-sm border border-primary bg-primary/10 px-ds-sm py-ds-sm font-label text-xs font-semibold uppercase tracking-[0.1em] text-foreground transition-colors hover:bg-primary data-[tone=dark]:bg-primary data-[tone=dark]:text-primary-foreground data-[tone=dark]:hover:bg-primary/90 data-[added=true]:border-success data-[added=true]:bg-success data-[added=true]:text-success-foreground" data-oid="cf4be9f3ab" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:93e6a7b0925f|element:span"
      >
        {added ? <Check className="h-4 w-4 shrink-0" data-oid="8019611810" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" /> : <ShoppingBag className="h-4 w-4 shrink-0" data-oid="03bffd0d36" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />}
        <span data-oid="1da842cf28" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{added ? "Agregado" : "Comprar"}</span>
      </button>
    </div>
  )
}
