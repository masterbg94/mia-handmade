import {
  faqs,
  galleryItems,
  processSteps,
  services,
  siteConfig,
  type Service,
} from "@/lib/site"
import { absoluteUrl, fullPageTitle, type SitePath } from "@/lib/seo"

export type JsonLdNode = Record<string, unknown>
export type JsonLdGraph = {
  "@context": "https://schema.org"
  "@graph": JsonLdNode[]
}

export type PageGraphInput = {
  title: string
  description: string
}

const businessId = `${siteConfig.url}/#business`
const websiteId = `${siteConfig.url}/#website`
const language = "sr-Latn-RS"

const servicesUrl = absoluteUrl("/usluge")
const serviceListId = `${servicesUrl}#services`
const galleryUrl = absoluteUrl("/galerija")
const galleryId = `${galleryUrl}#gallery`
const processUrl = absoluteUrl("/proces")
const howtoId = `${processUrl}#howto`

function serviceId(service: Service): string {
  return `${servicesUrl}#${service.slug}`
}

function pageId(path: SitePath): string {
  return `${absoluteUrl(path)}#webpage`
}

function pageNode(
  type: "WebPage" | "CollectionPage" | "AboutPage" | "FAQPage" | "ContactPage",
  path: SitePath,
  { title, description }: PageGraphInput,
  mainEntity: JsonLdNode | JsonLdNode[] | { "@id": string },
): JsonLdNode {
  return {
    "@type": type,
    "@id": pageId(path),
    url: absoluteUrl(path),
    name: fullPageTitle(title),
    description,
    inLanguage: language,
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
    mainEntity,
  }
}

export const siteGraph: JsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": businessId,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      slogan: siteConfig.tagline,
      description: siteConfig.description,
      url: siteConfig.url,
      telephone: siteConfig.phoneIntl,
      email: siteConfig.email,
      logo: absoluteUrl("/icon-512.png"),
      image: galleryItems
        .slice(0, 3)
        .map((item) => absoluteUrl(item.image)),
      sameAs: [siteConfig.instagramUrl],
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address,
        postalCode: siteConfig.postalCode,
        addressLocality: siteConfig.city,
        addressCountry: siteConfig.countryCode,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: siteConfig.latitude,
        longitude: siteConfig.longitude,
      },
      areaServed: "RS",
      hasMap: siteConfig.googleMapsUrl,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.phoneIntl,
        email: siteConfig.email,
        contactType: "customer service",
        availableLanguage: "sr",
        areaServed: "RS",
      },
      makesOffer: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.short,
          url: serviceId(service),
        },
      })),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: language,
      publisher: { "@id": businessId },
    },
  ],
}

function serviceNode(service: Service): JsonLdNode {
  return {
    "@type": "Service",
    "@id": serviceId(service),
    name: service.title,
    description: service.description,
    serviceType: service.title,
    provider: { "@id": businessId },
    url: serviceId(service),
    areaServed: "RS",
    ...(service.image ? { image: absoluteUrl(service.image) } : {}),
  }
}

export function homeGraph(input: PageGraphInput): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [
      pageNode("WebPage", "/", input, { "@id": businessId }),
    ],
  }
}

export function servicesGraph(input: PageGraphInput): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [
      pageNode("CollectionPage", "/usluge", input, { "@id": serviceListId }),
      {
        "@type": "ItemList",
        "@id": serviceListId,
        numberOfItems: services.length,
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": serviceId(service) },
        })),
      },
      ...services.map(serviceNode),
    ],
  }
}

export function galleryGraph(input: PageGraphInput): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [
      pageNode("CollectionPage", "/galerija", input, { "@id": galleryId }),
      {
        "@type": "ImageGallery",
        "@id": galleryId,
        name: fullPageTitle(input.title),
        description: input.description,
        url: galleryUrl,
        about: { "@id": businessId },
        image: galleryItems.map((item) => ({
          "@type": "ImageObject",
          contentUrl: absoluteUrl(item.image),
          name: item.title,
          description: item.alt,
        })),
      },
    ],
  }
}

export function processGraph(input: PageGraphInput): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [
      pageNode("WebPage", "/proces", input, { "@id": howtoId }),
      {
        "@type": "HowTo",
        "@id": howtoId,
        name: "Proces izrade",
        description: processSteps.map((step) => step.title).join(" → "),
        step: processSteps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.description,
          image: {
            "@type": "ImageObject",
            contentUrl: absoluteUrl(step.image),
            caption: step.imageAlt,
          },
        })),
      },
    ],
  }
}

export function aboutGraph(input: PageGraphInput): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [pageNode("AboutPage", "/o-nama", input, { "@id": businessId })],
  }
}

export function faqGraph(input: PageGraphInput): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [
      pageNode(
        "FAQPage",
        "/faq",
        input,
        faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      ),
    ],
  }
}

export function contactGraph(input: PageGraphInput): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [
      pageNode("ContactPage", "/kontakt", input, { "@id": businessId }),
    ],
  }
}
