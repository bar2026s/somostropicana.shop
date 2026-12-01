import { useEffect, useState } from "react"
import { Sparkles } from "lucide-react"
import { BuyControl } from "./BuyControl"
import { assetPath } from "../lib/assetPath"

const PREORDER_DEADLINE = new Date(2026, 11, 15, 23, 59, 59).getTime()

function getRemaining() {
  const diff = Math.max(0, PREORDER_DEADLINE - Date.now())
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  }
}

const pad = (n: number) => String(n).padStart(2, "0")

export function PreorderBanner() {
  const [left, setLeft] = useState(getRemaining)

  useEffect(() => {
    const id = window.setInterval(() => setLeft(getRemaining()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section id="preventa" className="scroll-mt-32 relative bg-background py-ds-xl lg:py-ds-2xl" data-oid="e3d9e940ce" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-7xl px-ds-md sm:px-ds-xl" data-oid="d1e725fa12">
        <div className="relative overflow-hidden rounded-lg border border-border bg-foreground lg:grid lg:grid-cols-12" data-oid="58fa7dc1e3">
          <div className="relative flex items-center bg-foreground lg:col-span-7" data-oid="c39a571b6e">
            <img
              loading="lazy"
              decoding="async"
              src={assetPath("mercury-attachments/rosario-preventa-2.jpg")}
              alt="Mujer usando el Rosario Milagroso dorado frente a un árbol de Navidad"
              className="block h-auto w-full brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14]"
              onError={(event) => { event.currentTarget.hidden = true }} data-oid="5b372b07e2"
            />
          </div>

          <div className="relative flex flex-col items-center justify-center overflow-hidden p-ds-lg text-center sm:p-ds-xl lg:col-span-5 lg:items-start lg:p-ds-2xl lg:text-left" data-oid="e6053ae8c2">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" data-oid="4f99b49924" />
            <span className="relative inline-flex w-fit items-center gap-ds-sm rounded-sm bg-secondary px-ds-md py-ds-xs font-label text-xs font-semibold uppercase tracking-[0.16em] text-secondary-foreground shadow-lg shadow-secondary/50 ring-2 ring-primary sm:px-ds-lg sm:py-ds-sm sm:text-base" data-oid="bc8b50877d">
              <Sparkles className="h-4 w-4" data-oid="a91aa6e6b5" />
              Preventa exclusiva
            </span>
            <p className="mt-ds-md font-label text-label uppercase text-primary" data-oid="697a9ff45e">Producto por encargo</p>
            <h2 className="mt-ds-sm font-display text-4xl font-semibold uppercase leading-none text-background sm:text-6xl" data-oid="1983055b1c">Rosario Milagroso</h2>
            <p className="mt-ds-md max-w-md font-body font-light text-background/80" data-oid="3798494036">Cadena dorada de esferas con medalla de la Virgen rodeada de circones y crucifijo. Una pieza de fe para regalar esta Navidad.</p>

            <div className="mt-ds-lg flex flex-col items-center gap-ds-sm sm:flex-row sm:gap-ds-md lg:items-center" data-oid="e4aba0c333">
              <p className="font-display text-5xl font-semibold leading-none text-primary sm:text-6xl" data-oid="0c8d0230a1">$18.990</p>
              <span className="inline-block rounded-sm border border-primary px-ds-sm py-ds-xs font-label text-label font-semibold uppercase leading-none text-primary" data-oid="a1b7610942">Precio preventa</span>
            </div>


            <div className="mt-ds-lg w-full max-w-md" data-oid="5d38de5fcd">
              <p className="font-label text-label uppercase text-background/80" data-oid="d7a4999348">{left.done ? "La preventa ha cerrado" : "La preventa cierra el 15 de diciembre"}</p>
              <div className="mt-ds-sm grid grid-cols-4 gap-ds-sm" role="timer" aria-live="off" data-oid="580319894a">
                <div className="flex flex-col items-center rounded-sm border border-primary/50 bg-background/10 px-ds-xs py-ds-sm" data-oid="dafa07dbde">
                  <span className="font-display text-4xl font-semibold leading-none text-primary sm:text-5xl" data-oid="2344b59e18">{pad(left.days)}</span>
                  <span className="mt-ds-xs font-label text-xs uppercase tracking-[0.14em] text-background/80" data-oid="a150d9af35">Días</span>
                </div>
                <div className="flex flex-col items-center rounded-sm border border-primary/50 bg-background/10 px-ds-xs py-ds-sm" data-oid="84506d03fd">
                  <span className="font-display text-4xl font-semibold leading-none text-primary sm:text-5xl" data-oid="bc4cc2d8b6">{pad(left.hours)}</span>
                  <span className="mt-ds-xs font-label text-xs uppercase tracking-[0.14em] text-background/80" data-oid="fd176aef75">Horas</span>
                </div>
                <div className="flex flex-col items-center rounded-sm border border-primary/50 bg-background/10 px-ds-xs py-ds-sm" data-oid="9982cc011b">
                  <span className="font-display text-4xl font-semibold leading-none text-primary sm:text-5xl" data-oid="af09bad6f6">{pad(left.minutes)}</span>
                  <span className="mt-ds-xs font-label text-xs uppercase tracking-[0.14em] text-background/80" data-oid="39fd16cb46">Min</span>
                </div>
                <div className="flex flex-col items-center rounded-sm border border-primary/50 bg-background/10 px-ds-xs py-ds-sm" data-oid="30272c1c2e">
                  <span className="font-display text-4xl font-semibold leading-none text-primary sm:text-5xl" data-oid="46d1f2ce02">{pad(left.seconds)}</span>
                  <span className="mt-ds-xs font-label text-xs uppercase tracking-[0.14em] text-background/80" data-oid="540630262d">Seg</span>
                </div>
              </div>
            </div>

            <div className="mt-ds-xl w-full max-w-md" data-oid="1b7dfd9858">
              <BuyControl id="rosario-milagroso-preventa" name="Rosario Milagroso (preventa)" price={18990} tone="dark" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
