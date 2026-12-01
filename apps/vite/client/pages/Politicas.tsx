import { useEffect } from "react"
import { SubpageHeader } from "../components/SubpageHeader"
import { GuaranteeSection } from "../components/GuaranteeSection"
import { SiteFooter } from "../components/SiteFooter"

export default function Politicas() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="min-h-screen bg-background font-body text-foreground" data-oid="3bfbb2652b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <SubpageHeader />
      <GuaranteeSection />
      <SiteFooter />
    </main>
  )
}
