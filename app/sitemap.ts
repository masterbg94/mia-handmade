import { execFileSync } from "node:child_process"
import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/site"

const SHARED_CONTENT_FILE = "lib/site.ts"

function lastModified(files: string[]): Date | undefined {
  const times = files
    .map((file) => {
      try {
        const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", file], {
          encoding: "utf8",
          stdio: ["ignore", "pipe", "ignore"],
        }).trim()
        return iso ? Date.parse(iso) : Number.NaN
      } catch {
        return Number.NaN
      }
    })
    .filter((time) => Number.isFinite(time))

  if (!times.length) return undefined
  return new Date(Math.max(...times))
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/usluge", priority: 0.9, changeFrequency: "monthly" },
    { path: "/galerija", priority: 0.8, changeFrequency: "weekly" },
    { path: "/proces", priority: 0.7, changeFrequency: "monthly" },
    { path: "/o-nama", priority: 0.6, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
    { path: "/kontakt", priority: 0.8, changeFrequency: "monthly" },
  ]

  return routes.map((route) => {
    const pageFile = route.path === "/" ? "app/page.tsx" : `app${route.path}/page.tsx`
    return {
      url: `${siteConfig.url}${route.path === "/" ? "" : route.path}`,
      lastModified: lastModified([pageFile, SHARED_CONTENT_FILE]),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    }
  })
}
