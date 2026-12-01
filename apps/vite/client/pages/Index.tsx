import { SiteHeader } from "../components/SiteHeader"
import { HeroSection } from "../components/HeroSection"
import { CollectionSection } from "../components/CollectionSection"
import { PreorderBanner } from "../components/PreorderBanner"
import { GiftSection } from "../components/GiftSection"
import { OrderSection } from "../components/OrderSection"
import { FaqSection } from "../components/FaqSection"
import { CtaSection } from "../components/CtaSection"
import { SiteFooter } from "../components/SiteFooter"

export default function Index() {
  return (
    <main className="min-h-screen bg-background font-body text-foreground" data-oid="2b8a8dd2a5" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <SiteHeader />
      <HeroSection />
      <CollectionSection />
      <PreorderBanner />
      <GiftSection />
      <OrderSection />
      <FaqSection />
      <CtaSection />
      <SiteFooter />
    </main>
  )
}
