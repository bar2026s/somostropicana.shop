import { Gem, RefreshCcw, Ruler, Sparkles } from "lucide-react"

export function ProductInfoSection() {
  return (
    <section id="detalles" className="relative overflow-hidden bg-accent py-ds-2xl lg:py-ds-3xl" data-oid="fefd1bf32d" data-oid-component-root="true">
      <div className="relative mx-auto grid max-w-7xl gap-ds-xl px-ds-md sm:px-ds-xl lg:grid-cols-12 lg:gap-ds-2xl" data-oid="b4ce558a88">
        <div className="lg:col-span-4" data-oid="916c3f3d64">
          <p className="font-label text-label uppercase text-secondary" data-oid="d109bf0141">Antes de pedir</p>
          <h2 className="mt-ds-sm font-heading text-4xl font-semibold text-foreground sm:text-5xl" data-oid="e5419531c4">Detalles, tallas y cuidados</h2>
          <p className="mt-ds-md font-body font-light text-muted-foreground" data-oid="2be68aa361">Todo lo que necesitas saber de tu joya antes de escribirnos.</p>
          <div className="mt-ds-lg flex items-start gap-ds-md rounded-lg border border-success/40 bg-background p-ds-md" data-oid="72fd3e58be">
            <RefreshCcw className="mt-1 h-5 w-5 shrink-0 text-success" data-oid="bf36a3dee6" />
            <div data-oid="f798f59a20">
              <h3 className="font-label text-label font-semibold uppercase text-success" data-oid="d2d077ac1a">Política de cambios</h3>
              <p className="mt-ds-xs font-body text-sm font-normal text-foreground" data-oid="319101d7be">Cambios voluntarios dentro de 7 días desde la entrega, con la joya sin uso y en buen estado (aros no admiten cambio). <a href="#garantia" className="font-semibold text-success underline underline-offset-2 hover:text-foreground" data-oid="81f6c9143e">Ver Compra protegida</a></p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-primary/30 rounded-lg border border-primary/40 bg-background px-ds-md sm:px-ds-lg lg:col-span-8" data-oid="f73d7951e8">
          <details className="group py-ds-md" open data-oid="15b0529d43">
            <summary className="flex cursor-pointer list-none items-center gap-ds-md" data-oid="1a27f7acf6">
              <Gem className="h-5 w-5 shrink-0 text-primary" data-oid="521099e00d" />
              <h3 className="flex-1 font-heading text-2xl font-semibold text-foreground" data-oid="36640c6be7">Material</h3>
              <span className="font-display text-2xl text-primary group-open:rotate-45 transition-transform" data-oid="60af724196">+</span>
            </summary>
            <p className="mt-ds-sm pl-9 font-body font-light text-muted-foreground" data-oid="c06321a695">[Material por confirmar: acero quirúrgico / chapado en oro 18k / baño de oro]. Hipoalergénico: [sí/no]. Resistente al agua: [sí/no].</p>
          </details>

          <details className="group py-ds-md" data-oid="6b0d0ef253">
            <summary className="flex cursor-pointer list-none items-center gap-ds-md" data-oid="75404c605a">
              <Ruler className="h-5 w-5 shrink-0 text-primary" data-oid="7fcedbb87b" />
              <h3 className="flex-1 font-heading text-2xl font-semibold text-foreground" data-oid="67f04bb8b1">Medidas</h3>
              <span className="font-display text-2xl text-primary group-open:rotate-45 transition-transform" data-oid="4e291a713c">+</span>
            </summary>
            <ul className="mt-ds-sm space-y-ds-xs pl-9 font-body font-light text-muted-foreground" data-oid="187b597ef4">
              <li data-oid="dca2954d0f">Collares: largo de cadena XX cm + extensor XX cm.</li>
              <li data-oid="6d179e6bb7">Pulseras: largo XX cm, ajustables / elásticas.</li>
              <li data-oid="9b5fa552d4">Aros y ear cuffs: alto XX mm.</li>
            </ul>
          </details>

          <details className="group py-ds-md" data-oid="8249d52c5f">
            <summary className="flex cursor-pointer list-none items-center gap-ds-md" data-oid="acddcfef1f">
              <Ruler className="h-5 w-5 shrink-0 text-primary" data-oid="2ec0eae974" />
              <h3 className="flex-1 font-heading text-2xl font-semibold text-foreground" data-oid="25f235adfc">Guía de tallas de anillos</h3>
              <span className="font-display text-2xl text-primary group-open:rotate-45 transition-transform" data-oid="604a70af89">+</span>
            </summary>
            <p className="mt-ds-sm pl-9 font-body font-light text-muted-foreground" data-oid="3bf4f14b70">Nuestros anillos son abiertos y ajustables (talla única, aprox. talla XX a XX). Si tienes dudas, mide el contorno de tu dedo con un hilo y envíanos la medida por WhatsApp.</p>
          </details>

          <details className="group py-ds-md" data-oid="cac5dee128">
            <summary className="flex cursor-pointer list-none items-center gap-ds-md" data-oid="f218a09895">
              <Sparkles className="h-5 w-5 shrink-0 text-primary" data-oid="eba87b8924" />
              <h3 className="flex-1 font-heading text-2xl font-semibold text-foreground" data-oid="dac2094149">Cuidados</h3>
              <span className="font-display text-2xl text-primary group-open:rotate-45 transition-transform" data-oid="3e9c6a5510">+</span>
            </summary>
            <ul className="mt-ds-sm space-y-ds-xs pl-9 font-body font-light text-muted-foreground" data-oid="a966723b08">
              <li data-oid="b9be00d6d4">Evita perfumes, cremas y cloro directamente sobre la joya.</li>
              <li data-oid="92ae6c6500">Guárdala seca y por separado para que no se raye.</li>
              <li data-oid="1422529414">Límpiala con un paño suave después de usarla.</li>
            </ul>
          </details>
        </div>
      </div>
    </section>
  )
}
