"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { site } from "@/data/site"

export function SiteHeader() {
  const path = usePathname()
  const onWork = path === "/work" || path === "/writing"

  return (
    <header className="wrap site-header">
      <div className="glass header-bar">
        <Link className="brand" href="/">
          {site.handle}
        </Link>
        <nav aria-label="Main">
          <Link href="/work" aria-current={onWork ? "page" : undefined}>
            Work
          </Link>
          <Link href="/#skills">Skills</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  )
}
