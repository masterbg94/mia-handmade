import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/site"

const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "OAI-AdsBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Claude-Agent",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Google-Agent",
  "Applebot",
  "Applebot-Extended",
  "meta-externalagent",
  "meta-webindexer",
  "meta-externalfetcher",
  "Amazonbot",
  "Amzn-SearchBot",
  "Amzn-User",
  "CCBot",
  "DuckAssistBot",
  "MistralAI-User",
  "MistralAI-Training",
  "cohere-ai",
  "Bytespider",
] as const

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...aiCrawlers.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  }
}
