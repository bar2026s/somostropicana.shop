import { useEffect } from "react"
import { SubpageHeader } from "../components/SubpageHeader"
import { FaqSection } from "../components/FaqSection"
import { SiteFooter } from "../components/SiteFooter"

export default function Preguntas() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="min-h-screen bg-background font-body text-foreground" data-oid="d9fbdb32eb" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <SubpageHeader />
      <FaqSection full />
      <SiteFooter />
    </main>
  )
}
