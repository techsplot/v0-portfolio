import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import type { ReactNode } from "react"
import { SiteHeader } from "@/components/site-header"
import { site } from "@/data/site"
import "./globals.css"

const onest = localFont({
  src: "./fonts/onest-latin.woff2",
  weight: "100 900",
  display: "swap",
})

const title = `${site.name}, software engineer and technical writer`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { title, description: site.description, type: "website", siteName: site.name },
  twitter: { card: "summary", title, description: site.description },
}

export const viewport: Viewport = { themeColor: "#0b0c12", colorScheme: "dark" }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={onest.className}>
      <body>
        <a className="skip" href="#main">
          Skip to main content
        </a>
        <div className="page">
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
