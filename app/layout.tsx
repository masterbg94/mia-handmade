import type { Metadata, Viewport } from "next"
import {
  Bricolage_Grotesque,
  Hanken_Grotesk,
  Spline_Sans_Mono,
} from "next/font/google"
import "./globals.css"
import { JsonLd } from "@/components/json-ld"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { siteGraph } from "@/lib/schema"
import { siteConfig } from "@/lib/site"

const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  variable: "--font-bricolage",
  display: "swap",
})

const hanken = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-hanken",
  display: "swap",
})

const splineMono = Spline_Sans_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-spline",
  display: "swap",
})

const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim()

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
  title: {
    default: "Mia handmade — Atelje za šivenje i krojenje po meri",
    template: "%s | Mia handmade",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  keywords: [
    "šivački salon",
    "krojački atelje",
    "šivenje po meri",
    "krojenje po meri",
    "venčanice po meri",
    "prepravke garderobe",
    "muška odeća po meri",
    "kostimi po meri",
    "Mia handmade",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Mia handmade — Atelje za šivenje i krojenje po meri",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mia handmade — Atelje za šivenje i krojenje po meri",
    description: siteConfig.description,
  },
}

export const viewport: Viewport = {
  themeColor: "#f5f4ef",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sr-Latn-RS"
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} ${hanken.variable} ${splineMono.variable}`}
    >
      <body className="min-h-screen bg-chalk font-sans text-graphite antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-graphite focus:px-4 focus:py-3 focus:text-chalk"
        >
          Preskoči na sadržaj
        </a>
        <SiteHeader />
        <main id="main" className="min-h-screen">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppFloat />
        <JsonLd data={siteGraph} />
      </body>
    </html>
  )
}
