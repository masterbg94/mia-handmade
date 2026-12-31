import type { Metadata } from "next"
import { siteConfig, siteLinks } from "@/lib/site"

export type SitePath = (typeof siteLinks)[number]["href"]

export const shareImageSize = { width: 1200, height: 630 }
export const shareImageAlt = `${siteConfig.name} — ${siteConfig.tagline}`

export function absoluteUrl(path: string): string {
  if (path === "/") return siteConfig.url
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`
}

export function markdownPath(path: SitePath): string {
  return path === "/" ? "/index.md" : `${path}.md`
}

export function fullPageTitle(title: string): string {
  return `${title} | ${siteConfig.name}`
}

export type PageMetaInput = {
  path: SitePath
  title: string
  description: string
}

export function pageMetadata({
  path,
  title,
  description,
}: PageMetaInput): Metadata {
  const shareImage = {
    type: "image/png",
    width: shareImageSize.width,
    height: shareImageSize.height,
    alt: shareImageAlt,
  }

  return {
    title: { absolute: fullPageTitle(title) },
    description,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: path,
      types: {
        "text/markdown": markdownPath(path),
      },
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: absoluteUrl(path),
      siteName: siteConfig.name,
      title: fullPageTitle(title),
      description,
      images: [{ url: "/opengraph-image", ...shareImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullPageTitle(title),
      description,
      images: [{ url: "/twitter-image", ...shareImage }],
    },
  }
}
