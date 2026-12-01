import { Gem, Sparkles } from "lucide-react"
import { BuyControl } from "./BuyControl"
import { assetPath } from "../lib/assetPath"
import { trackWhatsAppClick, whatsappLink } from "../lib/whatsapp"

export function CollectionSection() {
  return (
    <section id="coleccion" className="scroll-mt-32 relative overflow-hidden bg-card py-ds-xl sm:py-ds-2xl lg:py-ds-3xl" data-oid="7084881356" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-primary/15 blur-3xl" data-oid="8a445d7ffb" />
      <div className="relative mx-auto max-w-7xl px-ds-md sm:px-ds-xl" data-oid="734fe62555">
        <div className="flex flex-col items-center text-center" data-oid="484a334c82">
          <h2 className="font-label text-base font-semibold uppercase tracking-[0.18em] text-secondary sm:text-lg" data-oid="273e60bf29">Catálogo navideño 2026</h2>
        </div>

        {/* ───────── COLECCIÓN COLLARES ───────── */}
        <div id="collares" className="mt-ds-2xl scroll-mt-24" data-oid="a84619accf">
          <div className="flex flex-col gap-ds-md border-b border-border pb-ds-lg lg:flex-row lg:items-end lg:justify-between" data-oid="b995d758d4">
            <div className="flex items-end gap-ds-lg" data-oid="2873495c14">
              <div data-oid="4b07084046">
                <p className="font-label text-label uppercase text-secondary" data-oid="ede9ee8938">Fe · Amor · Protección</p>
                <h3 className="mt-ds-xs font-display text-4xl font-semibold uppercase text-foreground sm:text-5xl" data-oid="77d8635b66">Colección Collares</h3>
              </div>
            </div>
          </div>

          <div className="mt-ds-xl grid grid-cols-2 gap-ds-md sm:gap-ds-lg lg:grid-cols-4" data-oid="5f76a35124">
            <article className="group flex flex-col" data-oid="652b50ee38">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted" data-oid="36c31b751f">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/virgen-collar.png")} alt="Collar Virgen de Luz" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="73e4e43963" />
                <span className="absolute left-ds-sm top-ds-sm rounded-sm bg-secondary px-ds-sm py-ds-xs font-label text-label uppercase text-secondary-foreground" data-oid="a760feecf1">Más vendido</span>
              </div>
              <h4 className="mt-ds-md font-heading text-xl font-semibold text-foreground sm:text-3xl" data-oid="12d02db9c7">Virgen de Luz</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="a006cd6ae4">Medalla oval con circones sobre cadena de esferas doradas.</p>
              <div className="mt-ds-md flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="c7b7e9ce22">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="4473c57a04">$13.990</p>
                <BuyControl id="virgen-de-luz" name="Collar Virgen de Luz" price={13990} />
              </div>
            </article>

            <article className="group flex flex-col" data-oid="d63954dae3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted" data-oid="fd8c0646a3">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/ojo-turco-corazon.png")} alt="Collar Corazón Ojo Turco" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="05e655b14e" />
              </div>
              <h4 className="mt-ds-md font-heading text-xl font-semibold text-foreground sm:text-3xl" data-oid="16a485e343">Corazón Ojo Turco</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="8c5dec2f1e">Corazón estriado con ojo azul que aleja las malas energías.</p>
              <div className="mt-ds-md flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="b6047f61db">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="f42772ec4b">$13.990</p>
                <BuyControl id="corazon-ojo-turco" name="Collar Corazón Ojo Turco" price={13990} />
              </div>
            </article>

            <article className="group flex flex-col" data-oid="705193262d">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted" data-oid="ad5e3dc9af">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/corazon-rojo-satin.png")} alt="Collar Corazón Rojo" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="9deb99b50a" />
              </div>
              <h4 className="mt-ds-md font-heading text-xl font-semibold text-foreground sm:text-3xl" data-oid="044fbec7a5">Corazón Rojo</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="1092b92817">Esmalte rojo intenso en cadena fina. Romántico y muy navideño.</p>
              <div className="mt-ds-md flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="a1e61608bc">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="d88f5e0688">$13.990</p>
                <BuyControl id="corazon-rojo" name="Collar Corazón Rojo" price={13990} />
              </div>
            </article>

            <article className="group flex flex-col" data-oid="10bd5899b6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted" data-oid="41615c2e9a">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/collar-1111.png")} alt="Collar dorado 11:11 con dijes" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="994c0731c1" />
              </div>
              <h4 className="mt-ds-md font-heading text-xl font-semibold text-foreground sm:text-3xl" data-oid="f94ec7d28c">Collar 11:11</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="b278ccf26d">Cadena paperclip con corazón, medalla 11:11 y cuerno de la suerte.</p>
              <div className="mt-ds-md flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="cfe0a28d0d">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="ee65140344">$14.990</p>
                <BuyControl id="collar-1111" name="Collar 11:11" price={14990} />
              </div>
            </article>
          </div>
        </div>

        {/* ───────── COLECCIÓN PULSERAS ───────── */}
        <div id="pulseras" className="mt-ds-3xl scroll-mt-24" data-oid="e682f5e7c7">
          <div className="flex flex-col gap-ds-md border-b border-border pb-ds-lg lg:flex-row lg:items-end lg:justify-between" data-oid="859a5250cb">
            <div data-oid="5911ec3020">
              <p className="font-label text-label uppercase text-secondary" data-oid="e9f432ae47">Para todos los días</p>
              <h3 className="mt-ds-xs font-display text-4xl font-semibold uppercase text-foreground sm:text-5xl" data-oid="ca8d76667f">Colección Pulseras</h3>
            </div>
            <p className="max-w-md font-body text-sm font-light text-muted-foreground" data-oid="79bc838491">Esferas doradas que brillan solas o en capas. El regalo seguro para mamá, hermana o amiga.</p>
          </div>

          <div className="mt-ds-xl grid grid-cols-2 gap-ds-md sm:gap-ds-lg lg:grid-cols-4" data-oid="6b648a6ed7">

            <article className="group flex flex-col" data-oid="cff10d8f07">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted" data-oid="9d6d496e1b">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/pulsera-corazon.png")} alt="Pulsera dorada con corazón" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="b52a9c5daf" />
              </div>
              <h4 className="mt-ds-md font-heading text-xl font-semibold text-foreground sm:text-3xl" data-oid="414ef87cda">Pulsera Corazón Dorado</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="88a4ec8a4a">Esferas doradas elásticas con un corazón brillante al centro.</p>
              <div className="mt-ds-md flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="68a3368cf7">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="a6eac2fc32">$10.990</p>
                <BuyControl id="pulsera-corazon-dorado" name="Pulsera Corazón Dorado" price={10990} />
              </div>
            </article>

            <article className="group flex flex-col" data-oid="0125802f3f">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted" data-oid="84e3c2b613">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/pulsera-esferas.png")} alt="Pulsera dorada de esferas con cierre ajustable" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="7b8b1332f0" />
              </div>
              <h4 className="mt-ds-md font-heading text-xl font-semibold text-foreground sm:text-3xl" data-oid="f50761feb8">Pulsera Esferas Doradas</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="a86383f97b">Esferas pulidas con cierre mosquetón y cadena ajustable.</p>
              <div className="mt-ds-md flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="c292dcd2bb">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="116dab69e9">$10.990</p>
                <BuyControl id="pulsera-esferas-doradas" name="Pulsera Esferas Doradas" price={10990} />
              </div>
            </article>
            <article className="group flex flex-col" data-oid="3e344214a0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted" data-oid="1c3eef7813">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/pulsera-dijes-suenos.png")} alt="Pulsera dorada de esferas con dijes de auto, llave, casa, dinero, avión, corazón y placa Dios" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="8bc16adbed" />
                <span className="absolute left-ds-sm top-ds-sm rounded-sm bg-secondary px-ds-sm py-ds-xs font-label text-label uppercase text-secondary-foreground" data-oid="2838bfd2b9">Nuevo</span>
              </div>
              <h4 className="mt-ds-md font-heading text-xl font-semibold text-foreground sm:text-3xl" data-oid="a9ee25f615">Pulsera Sueños Cumplidos</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="465afdd3b8">Esferas doradas con dijes de casa, auto, llave, viaje, dinero, amor y Dios. Cierre deslizable ajustable.</p>
              <div className="mt-ds-md flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="62c0c40f07">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="21741a2e36">$13.990</p>
                <BuyControl id="pulsera-suenos-cumplidos" name="Pulsera Sueños Cumplidos" price={13990} />
              </div>
            </article>

            <article className="group flex flex-col" data-oid="df21840412">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted" data-oid="d5d26fc0af">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/pulsera-perlas-doradas.png")} alt="Pulsera de esferas doradas con cuatro perlas grandes y cierre ajustable" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="d72e587d13" />
                <span className="absolute left-ds-sm top-ds-sm rounded-sm bg-secondary px-ds-sm py-ds-xs font-label text-label uppercase text-secondary-foreground" data-oid="5b6a375d1c">Nuevo</span>
              </div>
              <h4 className="mt-ds-md font-heading text-xl font-semibold text-foreground sm:text-3xl" data-oid="b74cf8a4d4">Pulsera Perlas de Oro</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="a99115bf7b">Esferas doradas finas con cuatro perlas pulidas grandes. Cierre mosquetón con cadena ajustable.</p>
              <div className="mt-ds-md flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="50a1bb59e9">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="416329b43e">$12.990</p>
                <BuyControl id="pulsera-perlas-de-oro" name="Pulsera Perlas de Oro" price={12990} />
              </div>
            </article>
          </div>
        </div>

        {/* ───────── COLECCIÓN AROS ───────── */}
        <div id="aros" className="mt-ds-3xl scroll-mt-24" data-oid="16d320d857">
          <div className="flex flex-col gap-ds-md border-b border-border pb-ds-lg lg:flex-row lg:items-end lg:justify-between" data-oid="b7f1fe2460">
            <div className="flex items-end gap-ds-lg" data-oid="f3cb120965">
              <div data-oid="6e9ba03219">
                <p className="font-label text-label uppercase text-secondary" data-oid="7e0698997c">Brillo para Nochebuena</p>
                <h3 className="mt-ds-xs font-display text-4xl font-semibold uppercase text-foreground sm:text-5xl" data-oid="e58d6ec0c7">Colección Aros</h3>
              </div>
            </div>
          </div>

          <div className="mt-ds-xl grid gap-ds-lg sm:grid-cols-2 lg:grid-cols-3" data-oid="c2852ff229">
            <article className="group flex flex-col" data-oid="5b71423535">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-muted" data-oid="ede1bfd7b1">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/aros-trebol.png")} alt="Aros argolla dorados con trébol verde y circones" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="bf2c6186c9" />
                <span className="absolute left-ds-sm top-ds-sm rounded-sm bg-success px-ds-sm py-ds-xs font-label text-label uppercase text-success-foreground" data-oid="822fac46fb">Buena suerte</span>
              </div>
              <h4 className="mt-ds-md font-heading text-3xl font-semibold text-foreground" data-oid="373591ec84">Aros Trébol Esmeralda</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="055b31da92">Argollas doradas con doble fila de circones y trébol verde al centro.</p>
              <div className="mt-ds-md flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-md" data-oid="b3109b94a5">
                <p className="font-heading text-3xl font-semibold text-foreground" data-oid="de3da6fd9d">$9.990</p>
                <BuyControl id="aros-trebol-esmeralda" name="Aros Trébol Esmeralda" price={9990} />
              </div>
            </article>

            <article className="group flex flex-col" data-oid="d085a6a833">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-muted" data-oid="519f8ef838">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/aros-flor-dorada.png")} alt="Aros dorados abotonados en forma de flor" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="03e43dbaed" />
                <span className="absolute left-ds-sm top-ds-sm rounded-sm bg-secondary px-ds-sm py-ds-xs font-label text-label uppercase text-secondary-foreground" data-oid="c3eac8401d">Nuevo</span>
              </div>
              <h4 className="mt-ds-md font-heading text-3xl font-semibold text-foreground" data-oid="ca21cb4f7e">Aros Flor Dorada</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="59f3d77bc4">Botón dorado estriado en forma de flor. Clásico, elegante y combinable.</p>
              <div className="mt-ds-md flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-md" data-oid="99c8465953">
                <p className="font-heading text-3xl font-semibold text-foreground" data-oid="38be2197d3">$10.000</p>
                <BuyControl id="aros-flor-dorada" name="Aros Flor Dorada" price={10000} />
              </div>
            </article>

            <article className="group flex flex-col" data-oid="392d1c8226">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-muted" data-oid="b73ce931d6">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/aros-corazon-argolla.png")} alt="Argollas doradas con dije de corazón y gota" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="0c2c92b095" />
                <span className="absolute left-ds-sm top-ds-sm rounded-sm bg-secondary px-ds-sm py-ds-xs font-label text-label uppercase text-secondary-foreground" data-oid="e9d7d1e9c0">Nuevo</span>
              </div>
              <h4 className="mt-ds-md font-heading text-3xl font-semibold text-foreground" data-oid="961d9c5d30">Argollas Corazón y Gota</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="c9e337bf96">Mini argollas doradas con dije de corazón con circón y gota pulida.</p>
              <div className="mt-ds-md flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-md" data-oid="7a31ac3f05">
                <p className="font-heading text-3xl font-semibold text-foreground" data-oid="6a6d173fda">$10.000</p>
                <BuyControl id="argollas-corazon-gota" name="Argollas Corazón y Gota" price={10000} />
              </div>
            </article>
          </div>
        </div>

        {/* ───────── COLECCIÓN EAR CUFFS ───────── */}
        <div id="earcuffs" className="mt-ds-3xl scroll-mt-24" data-oid="125c2397e2">
          <div className="flex flex-col gap-ds-md border-b border-border pb-ds-lg lg:flex-row lg:items-end lg:justify-between" data-oid="de2bad10be">
            <div className="flex items-end gap-ds-lg" data-oid="41e89c3caa">
              <div data-oid="a30a3c0a59">
                <p className="font-label text-label uppercase text-secondary" data-oid="188dad8c9c">Sin perforación · Ajustables</p>
                <h3 className="mt-ds-xs font-display text-4xl font-semibold uppercase text-foreground sm:text-5xl" data-oid="9ffd6faa42">Colección Ear Cuffs</h3>
              </div>
            </div>
          </div>

          <div className="mt-ds-xl grid grid-cols-2 gap-ds-md sm:gap-ds-lg lg:grid-cols-4" data-oid="335596f292">
            <article className="group flex flex-col" data-oid="cf038085d8">
              <div className="aspect-square overflow-hidden rounded-lg bg-muted" data-oid="cd385366ec">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/earcuff-ola.png")} alt="Ear cuff dorado ondulado" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="ab2b022fa9" />
              </div>
              <h4 className="mt-ds-md flex-1 font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="ffca0747a4">Ear cuff Ola</h4>
              <div className="mt-ds-sm flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="54090804b2">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="788ef7aa05">$6.000</p>
                <BuyControl id="earcuff-ola" name="Ear cuff Ola" price={6000} />
              </div>
            </article>

            <article className="group flex flex-col" data-oid="a940348ce6">
              <div className="aspect-square overflow-hidden rounded-lg bg-muted" data-oid="90b1935eaf">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/earcuff-infinito.png")} alt="Ear cuff dorado entrelazado" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="bc22ef28c4" />
              </div>
              <h4 className="mt-ds-md flex-1 font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="2183210e85">Ear cuff Infinito</h4>
              <div className="mt-ds-sm flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="9a7a6c4c2a">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="3ba12b6e7f">$6.000</p>
                <BuyControl id="earcuff-infinito" name="Ear cuff Infinito" price={6000} />
              </div>
            </article>

            <article className="group flex flex-col" data-oid="f857439188">
              <div className="aspect-square overflow-hidden rounded-lg bg-muted" data-oid="1602636b29">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/earcuff-burbujas.png")} alt="Ear cuff dorado de eslabones ovalados" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="865a767b36" />
              </div>
              <h4 className="mt-ds-md flex-1 font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="d3ff5bb93b">Ear cuff Burbujas</h4>
              <div className="mt-ds-sm flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="d5fe9e780c">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="3ba3ad6753">$6.000</p>
                <BuyControl id="earcuff-burbujas" name="Ear cuff Burbujas" price={6000} />
              </div>
            </article>

            <article className="group flex flex-col" data-oid="4f0a99128b">
              <div className="aspect-square overflow-hidden rounded-lg bg-muted" data-oid="9bfc76175e">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/earcuff-corazones.png")} alt="Ear cuff dorado de corazones" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="2e8e367d70" />
              </div>
              <h4 className="mt-ds-md flex-1 font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="e07bcd21ef">Ear cuff Corazones</h4>
              <div className="mt-ds-sm flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="b62d50f0e9">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="2b8e56f5df">$6.000</p>
                <BuyControl id="earcuff-corazones" name="Ear cuff Corazones" price={6000} />
              </div>
            </article>
          </div>
        </div>

        {/* ───────── COLECCIÓN ANILLOS ───────── */}
        <div id="anillos" className="mt-ds-3xl scroll-mt-24" data-oid="51d480816d">
          <div className="flex flex-col gap-ds-md border-b border-border pb-ds-lg lg:flex-row lg:items-end lg:justify-between" data-oid="5a5502d9dd">
            <div className="flex items-end gap-ds-lg" data-oid="9edb8121ee">
              <div data-oid="d14d4b5680">
                <p className="font-label text-label uppercase text-secondary" data-oid="4b1f72edda">Abiertos · Talla única</p>
                <h3 className="mt-ds-xs font-display text-4xl font-semibold uppercase text-foreground sm:text-5xl" data-oid="0693596b2c">Colección Anillos</h3>
              </div>
            </div>
          </div>

          <div className="mt-ds-xl grid grid-cols-2 gap-ds-md sm:gap-ds-lg lg:grid-cols-4" data-oid="572a9ad428">
            <article className="group flex flex-col" data-oid="78eb363289">
              <div className="aspect-square overflow-hidden rounded-lg bg-muted" data-oid="84e90dea84">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/anillo-abrazo.png")} alt="Anillo dorado abierto en forma de abrazo" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="aefd662269" />
              </div>
              <h4 className="mt-ds-md font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="6d55d4ce2d">Anillo Abrazo</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="512094780a">Dos brazos dorados que se cruzan como un abrazo. Abierto y ajustable.</p>
              <div className="mt-ds-sm flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="459dada477">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="e474edae9f">$7.000</p>
                <BuyControl id="anillo-abrazo" name="Anillo Abrazo" price={7000} />
              </div>
            </article>

            <article className="group flex flex-col" data-oid="fdc7de7ced">
              <div className="aspect-square overflow-hidden rounded-lg bg-muted" data-oid="44d06005d9">
                <img loading="lazy" decoding="async" src={assetPath("mercury-attachments/anillo-clavo.png")} alt="Anillo dorado clavo con circones" className="h-full w-full object-cover brightness-[1.02] contrast-[1.06] saturate-[0.92] sepia-[0.14] transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.hidden = true }} data-oid="b1e74a9141" />
              </div>
              <h4 className="mt-ds-md font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="78aa94314f">Anillo Clavo Brillante</h4>
              <p className="mt-ds-xs flex-1 font-body text-sm font-light text-muted-foreground" data-oid="e5eac15755">Clavo dorado con línea de circones. Moderno, abierto y ajustable.</p>
              <div className="mt-ds-sm flex flex-col items-stretch gap-ds-sm border-t border-border pt-ds-sm" data-oid="684de7a9b7">
                <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl" data-oid="5a63b1f29d">$7.000</p>
                <BuyControl id="anillo-clavo-brillante" name="Anillo Clavo Brillante" price={7000} />
              </div>
            </article>

            <div className="relative col-span-2 flex flex-col justify-center overflow-hidden rounded-lg bg-foreground p-ds-lg sm:p-ds-xl" data-oid="070a4561c7">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/35 blur-3xl" data-oid="2fc8fe8c4d" />
              <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-secondary/30 blur-3xl" data-oid="780d951cf0" />
              <p className="relative inline-flex items-center gap-ds-sm font-label text-label font-semibold uppercase text-primary" data-oid="c034e7d6d2">
                <Sparkles className="h-4 w-4" data-oid="ce84c336a3" />
                Idea de regalo
              </p>
              <h4 className="relative mt-ds-sm font-display text-3xl font-semibold uppercase leading-none text-background sm:text-5xl" data-oid="7a1ad31ffa">Arma tu set dorado</h4>
              <p className="relative mt-ds-sm font-body text-base font-normal text-background sm:text-lg" data-oid="d044e264f9">Elige 1 anillo + 1 ear cuff o unos aros, y te lo entregamos envuelto y listo para regalar.</p>
              <ol className="relative mt-ds-lg flex flex-wrap items-center gap-ds-sm" data-oid="003ed3de87">
                <li className="rounded-full border border-primary/60 bg-background/10 px-ds-md py-ds-xs font-label text-label uppercase text-background" data-oid="be766d4bbb">1. Anillo</li>
                <li className="font-display text-3xl font-semibold text-primary" data-oid="299bbea94e">+</li>
                <li className="rounded-full border border-primary/60 bg-background/10 px-ds-md py-ds-xs font-label text-label uppercase text-background" data-oid="b4c0d3adce">2. Aros o ear cuff</li>
                <li className="flex items-center gap-ds-sm" data-oid="93e29bc7bd">
                  <span aria-hidden="true" className="font-display text-3xl font-semibold text-primary" data-oid="5a3059dd92">=</span>
                  <span className="rounded-full bg-primary px-ds-md py-ds-xs font-label text-label font-semibold uppercase text-primary-foreground" data-oid="8966c25c3a">Regalo de Navidad ideal</span>
                </li>
              </ol>
              <div className="relative mt-ds-lg flex items-baseline gap-ds-sm border-t border-background/20 pt-ds-md" data-oid="cf3cb26777">
                <span className="font-label text-label uppercase text-background/80" data-oid="03332963c4">Desde</span>
                <p className="font-display text-5xl font-semibold leading-none text-primary" data-oid="08ea274ddd">$13.000</p>
              </div>
              <a href={whatsappLink("¡Hola Tropicana! Quiero armar un set de regalo (anillo + aros o ear cuff).")} onClick={trackWhatsAppClick} onAuxClick={trackWhatsAppClick} target="_blank" rel="noreferrer" className="ds-button relative mt-ds-xl inline-flex w-full items-center justify-center gap-ds-sm bg-secondary px-ds-md py-ds-md text-sm font-semibold uppercase tracking-[0.06em] sm:w-fit sm:px-ds-xl sm:text-base text-secondary-foreground shadow-lg shadow-secondary/40 hover:bg-secondary/90" data-oid="548272dbbe">
                <Gem className="h-5 w-5 shrink-0" data-oid="6ccdd3a64a" />
                Armar mi set por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
