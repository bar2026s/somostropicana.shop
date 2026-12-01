import { ArrowDown, Sparkles } from "lucide-react"
import { assetPath } from "../lib/assetPath"

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-background" data-oid="814a73479e" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute -left-40 top-10 h-[360px] w-[360px] sm:h-[520px] sm:w-[520px] rounded-full bg-primary/20 blur-2xl sm:blur-3xl" data-oid="e95c071585" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[420px] w-[420px] hidden rounded-full bg-secondary/15 blur-3xl sm:block" data-oid="2b7c2683be" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-ds-xl px-ds-md py-ds-2xl sm:px-ds-xl lg:grid-cols-12 lg:gap-ds-2xl lg:py-ds-3xl" data-oid="b4bc0ea694">
        <div className="lg:col-span-6" data-oid="f0f7a00076">
          <p className="inline-flex items-center gap-ds-sm rounded-full bg-secondary px-ds-lg py-ds-sm font-label text-sm font-semibold uppercase tracking-[0.16em] text-secondary-foreground shadow-lg shadow-secondary/30 ring-2 ring-primary" data-oid="5b67993222">
            <Sparkles className="h-4 w-4 text-primary" data-oid="bfca0976ed" />
            Colección Navidad 2026
          </p>
          <h1 className="mt-ds-lg font-display text-5xl font-semibold leading-[0.95] sm:text-7xl xl:text-[84px] tracking-[0.01em] text-foreground" data-oid="304f334f52">
            ¿Aún no sabes qué regalar? Empieza por una joya con <em className="text-primary" data-oid="4028c87412">significado</em>
          </h1>
          <div className="mt-ds-lg flex items-center gap-ds-md" data-oid="8ad7db6dca">
            <span aria-hidden="true" className="h-px w-10 shrink-0 bg-primary sm:w-16" data-oid="fd80c4d25b" />
            <p className="font-display text-2xl italic text-foreground sm:text-3xl" data-oid="d199a1f3ed">Donde tu estilo encuentra significado</p>
          </div>
          <div className="mt-ds-xl grid grid-cols-1 gap-ds-sm sm:flex sm:flex-wrap sm:items-center sm:gap-ds-md" data-oid="df54adb299">
            <a href="#coleccion" className="ds-button ds-button-primary inline-flex items-center justify-center gap-ds-sm" data-oid="ce3a778a4c">
              Ver la colección
              <ArrowDown className="h-4 w-4" data-oid="66554fc47f" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto h-[500px] w-full max-w-[420px] sm:h-[680px] sm:max-w-none lg:col-span-6" data-oid="cee42016fc">
          <div className="absolute right-0 top-0 h-[430px] w-[78%] overflow-hidden rounded-[200px_200px_16px_16px] sm:h-[600px] sm:w-[400px] border-4 border-card bg-muted shadow-2xl" data-oid="47209f9bec">
            <img
              decoding="async"
              src={assetPath("mercury-attachments/virgen-modelo.png")}
              alt="Modelo luciendo el collar Virgen de Luz"
              className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14]"
              onError={(event) => { event.currentTarget.hidden = true }} data-oid="b9725df9c5"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-[220px] -rotate-3 rounded-lg border border-border bg-card p-ds-md sm:left-4 sm:w-[260px] sm:p-ds-lg shadow-xl" data-oid="0b6d695917">
            <p className="font-label text-label uppercase text-secondary" data-oid="5fff1c58e6">Más regalado</p>
            <h2 className="mt-ds-xs font-heading text-2xl font-semibold sm:text-3xl text-foreground" data-oid="8f857d1862">Virgen de Luz</h2>
            <p className="mt-ds-xs font-body text-sm font-light text-muted-foreground" data-oid="84a128cbe8">Medalla oval con circones y cadena de esferas doradas.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
