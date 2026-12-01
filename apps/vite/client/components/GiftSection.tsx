import { Gift, Heart, Star } from "lucide-react"
import { assetPath } from "../lib/assetPath"

export function GiftSection() {
  return (
    <section id="regalo" className="scroll-mt-32 relative overflow-hidden bg-accent py-ds-xl sm:py-ds-2xl lg:py-ds-3xl" data-oid="bea9ff2b37" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-primary/20 to-transparent" data-oid="63cc03fa67" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-ds-2xl px-ds-md sm:px-ds-xl lg:grid-cols-12" data-oid="c55fb581b2">
        <div className="relative lg:col-span-5" data-oid="08a8b4e56e">
          <div className="h-[440px] overflow-hidden rounded-[16px_120px_16px_16px] sm:h-[620px] sm:rounded-[16px_200px_16px_16px] bg-muted shadow-2xl" data-oid="af61834c7a">
            <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/mujer-corazon-rojo.png")} alt="Collar Corazón Rojo sobre suéter negro" className="h-full w-full object-cover object-[50%_20%] brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14]" onError={(event) => { event.currentTarget.hidden = true }} data-oid="0244f9481f" />
          </div>
          <blockquote className="absolute -bottom-8 right-ds-sm max-w-[240px] rounded-lg bg-secondary p-ds-md font-display text-xl sm:-right-8 sm:max-w-[280px] sm:p-ds-lg sm:text-2xl italic leading-snug text-secondary-foreground shadow-xl" data-oid="c7119278d2">
            “El regalo que no se guarda en un cajón.”
          </blockquote>
        </div>

        <div className="lg:col-span-6 lg:col-start-7" data-oid="40a1c87ca3">
          <p className="font-label text-label uppercase text-secondary" data-oid="9414918385">Por qué regalar Tropicana</p>
          <h2 className="mt-ds-sm font-heading text-4xl font-semibold sm:text-5xl lg:text-6xl text-foreground" data-oid="74df08b039">Un detalle que dice lo que sientes</h2>
          <ul className="mt-ds-xl space-y-ds-lg" data-oid="905f7ec885">
            <li className="flex gap-ds-md" data-oid="92ff317275">
              <Heart className="mt-1 h-6 w-6 shrink-0 text-secondary" data-oid="b9f579a6a3" />
              <div data-oid="d4e2c6426c">
                <h3 className="font-heading text-2xl font-semibold text-foreground" data-oid="53fc82626f">Joyas con significado</h3>
                <p className="font-body font-light text-muted-foreground" data-oid="b747ae4377">Fe, amor, protección y deseos: cada diseño tiene un mensaje para quien lo recibe.</p>
              </div>
            </li>
            <li className="flex gap-ds-md" data-oid="151108c2d0">
              <Star className="mt-1 h-6 w-6 shrink-0 text-primary" data-oid="a6485cd8ef" />
              <div data-oid="9797ad832a">
                <h3 className="font-heading text-2xl font-semibold text-foreground" data-oid="a5c25d5a40">Acabado dorado brillante</h3>
                <p className="font-body font-light text-muted-foreground" data-oid="b5ed819786">Piezas cálidas y luminosas, ideales para lucir en la cena de Nochebuena.</p>
              </div>
            </li>
            <li className="flex gap-ds-md" data-oid="facd3d3930">
              <Gift className="mt-1 h-6 w-6 shrink-0 text-success" data-oid="3d6e83ade1" />
              <div data-oid="d10af36a23">
                <h3 className="font-heading text-2xl font-semibold text-foreground" data-oid="1882c15ba7">Listas para regalar</h3>
                <p className="font-body font-light text-muted-foreground" data-oid="09b699f36f">Pide con tiempo y recibe tu joya antes del 24 de diciembre.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
