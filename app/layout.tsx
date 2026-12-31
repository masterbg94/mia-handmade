import type { Metadata, Viewport } from "next"
import {
  Bricolage_Grotesque,
  Hanken_Grotesk,
  Spline_Sans_Mono,
} from "next/font/google"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { services, siteConfig } from "@/lib/site"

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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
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
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
}

export const viewport: Viewport = {
  themeColor: "#f5f4ef",
  width: "device-width",
  initialScale: 1,
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${siteConfig.url}/#business`,
      name: siteConfig.name,
      description: siteConfig.description,
      url: siteConfig.url,
      telephone: siteConfig.phoneIntl,
      email: siteConfig.email,
      image: `${siteConfig.url}/images/instagram/vencanica-kolonada.jpg`,
      sameAs: [siteConfig.instagramUrl],
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address,
        postalCode: "11277",
        addressLocality: siteConfig.city,
        addressCountry: "RS",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: siteConfig.latitude,
        longitude: siteConfig.longitude,
      },
      areaServed: "RS",
      makesOffer: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.short,
          url: `${siteConfig.url}/usluge#${service.slug}`,
        },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      inLanguage: "sr-Latn-RS",
      publisher: { "@id": `${siteConfig.url}/#business` },
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  )
}
