import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { assetPath } from "../lib/assetPath"

export function SubpageHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur" data-oid="9d81b9242c" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-ds-md px-ds-md py-ds-sm sm:px-ds-xl sm:py-ds-md" data-oid="c6f6785599" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
        <Link to="/" className="block" data-oid="ae2fa4b964" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <img src={assetPath("mercury-attachments/logo-brown.png")} alt="Tropicana" className="h-8 w-auto sm:h-10" data-oid="5efc5ac375" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
        </Link>
        <Link to="/" className="inline-flex items-center gap-ds-sm font-label text-label uppercase text-foreground hover:text-primary" data-oid="02d3e3fa3d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <ArrowLeft className="h-4 w-4 shrink-0" data-oid="af2b208a7a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
          Volver a la tienda
        </Link>
      </div>
    </header>
  )
}
