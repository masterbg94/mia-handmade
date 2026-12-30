import type { Metadata, Viewport } from "next"
import { Instrument_Sans, Instrument_Serif } from "next/font/google"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SmoothScroll } from "@/components/smooth-scroll"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { services, siteConfig } from "@/lib/site"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
})

const instrumentSans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-instrument-sans",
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
  themeColor: "#f7f2e9",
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
      image: `${siteConfig.url}/images/work-bride-window.jpg`,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.postalAddress,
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
      className={`${instrumentSerif.variable} ${instrumentSans.variable}`}
    >
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-ink focus:px-4 focus:py-3 focus:text-bone"
        >
          Preskoči na sadržaj
        </a>
        <SmoothScroll />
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
