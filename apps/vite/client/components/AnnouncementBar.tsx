const marqueeCss = `
@keyframes tropicana-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.tropicana-marquee { animation: tropicana-marquee 40s linear infinite; }
.tropicana-marquee-wrap:hover .tropicana-marquee { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .tropicana-marquee { animation-duration: 120s; } }
`

export function AnnouncementBar() {
  return (
    <div className="tropicana-marquee-wrap relative overflow-hidden bg-foreground py-ds-sm" data-oid="62b932d26f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <style data-oid="ae1d344290">{marqueeCss}</style>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-foreground to-transparent sm:w-32" data-oid="5256ae1c73" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-foreground to-transparent sm:w-32" data-oid="e9b13f33b2" />
      <div className="tropicana-marquee flex w-max" data-oid="5a00b70a62">
        <ul className="flex shrink-0 items-center" data-oid="521a60fead">
          <li className="whitespace-nowrap px-ds-xl font-label text-xs font-medium uppercase tracking-[0.2em] text-background" data-oid="7e56564aeb">Las joyas más regaladas de esta Navidad 2026</li>
          <li aria-hidden="true" className="font-display text-base text-primary" data-oid="23a9cd4565">✦</li>
          <li className="whitespace-nowrap px-ds-xl font-label text-xs font-medium uppercase tracking-[0.2em] text-background" data-oid="362e7e2099">Envíos a domicilio y entregas en metro</li>
          <li aria-hidden="true" className="font-display text-base text-primary" data-oid="5ccaf6b9cc">✦</li>
          <li className="whitespace-nowrap px-ds-xl font-label text-xs font-medium uppercase tracking-[0.2em] text-background" data-oid="97ca73212f">Compra protegida · Cambios dentro de 7 días</li>
          <li aria-hidden="true" className="font-display text-base text-primary" data-oid="89d88345d9">✦</li>
        </ul>
        <ul aria-hidden="true" className="flex shrink-0 items-center" data-oid="f69d59a7e5">
          <li className="whitespace-nowrap px-ds-xl font-label text-xs font-medium uppercase tracking-[0.2em] text-background" data-oid="e38844ab72">Las joyas más regaladas de esta Navidad 2026</li>
          <li className="font-display text-base text-primary" data-oid="b174e5998e">✦</li>
          <li className="whitespace-nowrap px-ds-xl font-label text-xs font-medium uppercase tracking-[0.2em] text-background" data-oid="8254de7d1a">Envíos a domicilio y entregas en metro</li>
          <li className="font-display text-base text-primary" data-oid="b99840b0c2">✦</li>
          <li className="whitespace-nowrap px-ds-xl font-label text-xs font-medium uppercase tracking-[0.2em] text-background" data-oid="dc8f6973a0">Compra protegida · Cambios dentro de 7 días</li>
          <li className="font-display text-base text-primary" data-oid="fba4f5f627">✦</li>
        </ul>
        <ul aria-hidden="true" className="flex shrink-0 items-center" data-oid="a266161389">
          <li className="whitespace-nowrap px-ds-xl font-label text-xs font-medium uppercase tracking-[0.2em] text-background" data-oid="5a4d145dd5">Las joyas más regaladas de esta Navidad 2026</li>
          <li className="font-display text-base text-primary" data-oid="ecb24f269b">✦</li>
          <li className="whitespace-nowrap px-ds-xl font-label text-xs font-medium uppercase tracking-[0.2em] text-background" data-oid="fcf3dd073c">Envíos a domicilio y entregas en metro</li>
          <li className="font-display text-base text-primary" data-oid="9dd526b188">✦</li>
          <li className="whitespace-nowrap px-ds-xl font-label text-xs font-medium uppercase tracking-[0.2em] text-background" data-oid="96723329aa">Compra protegida · Cambios dentro de 7 días</li>
          <li className="font-display text-base text-primary" data-oid="351317428d">✦</li>
        </ul>
        <ul aria-hidden="true" className="flex shrink-0 items-center" data-oid="59d4109347">
          <li className="whitespace-nowrap px-ds-xl font-label text-xs font-medium uppercase tracking-[0.2em] text-background" data-oid="ef1e664ba0">Las joyas más regaladas de esta Navidad 2026</li>
          <li className="font-display text-base text-primary" data-oid="71ce5326ae">✦</li>
          <li className="whitespace-nowrap px-ds-xl font-label text-xs font-medium uppercase tracking-[0.2em] text-background" data-oid="eab2321648">Envíos a domicilio y entregas en metro</li>
          <li className="font-display text-base text-primary" data-oid="f7ba5f10f8">✦</li>
          <li className="whitespace-nowrap px-ds-xl font-label text-xs font-medium uppercase tracking-[0.2em] text-background" data-oid="04a772a8c0">Compra protegida · Cambios dentro de 7 días</li>
          <li className="font-display text-base text-primary" data-oid="091f95e410">✦</li>
        </ul>
      </div>
    </div>
  )
}
