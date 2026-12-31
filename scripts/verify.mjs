#!/usr/bin/env node
// Verification gate for Mia handmade: typecheck -> lint -> build -> serve -> check rendered routes.
// Usage: npm run verify [-- --no-build] [-- --port 4123]
import { spawn, spawnSync } from "node:child_process"
import { createServer } from "node:net"
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import { join, relative, sep } from "node:path"
import { fileURLToPath } from "node:url"
import { once } from "node:events"

const root = fileURLToPath(new URL("..", import.meta.url))
const hasGitHistory = existsSync(join(root, ".git"))
const argv = process.argv.slice(2)
const skipBuild = argv.includes("--no-build")
const portIndex = argv.indexOf("--port")
const requestedPort = portIndex >= 0 ? Number(argv[portIndex + 1]) : undefined

const PAGE_FILES = ["page.tsx", "page.ts", "page.jsx", "page.js"]
const REQUIRED_LD_TYPES = ["LocalBusiness", "WebSite"]
const BANNED_LD_FIELDS = [
  "priceRange",
  "aggregateRating",
  "review",
  "openingHours",
  "openingHoursSpecification",
]
const BANNED_LD_TYPES = ["SearchAction", "BreadcrumbList"]
const REQUIRED_PAGE_LD_TYPES = {
  "/": ["WebPage"],
  "/usluge": ["CollectionPage", "Service"],
  "/galerija": ["CollectionPage", "ImageGallery"],
  "/proces": ["WebPage", "HowTo", "HowToStep"],
  "/o-nama": ["AboutPage"],
  "/faq": ["FAQPage"],
  "/kontakt": ["ContactPage"],
}
const EXPECTED_SITEMAP = {
  "/": { priority: 1, changeFrequency: "weekly" },
  "/usluge": { priority: 0.9, changeFrequency: "monthly" },
  "/galerija": { priority: 0.8, changeFrequency: "weekly" },
  "/proces": { priority: 0.7, changeFrequency: "monthly" },
  "/o-nama": { priority: 0.6, changeFrequency: "monthly" },
  "/faq": { priority: 0.6, changeFrequency: "monthly" },
  "/kontakt": { priority: 0.8, changeFrequency: "monthly" },
}
const AI_CRAWLERS = [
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
]
const SERVICE_SLUGS = [
  "vencanice-i-svecane-haljine",
  "prepravke-i-sirenje",
  "muska-odeca-po-meri",
  "kostimi-i-uniforme",
]
const SERVICE_TITLES = [
  "Venčanice i svečane haljine",
  "Prepravke i širenje",
  "Muška odeća po meri",
  "Kostimi i uniforme",
]
const SITE_NAME = "Mia handmade"

class VerifyError extends Error {}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function readSiteUrl() {
  const source = readFileSync(join(root, "lib", "site.ts"), "utf8")
  const match = source.match(/\burl:\s*["'](https?:\/\/[^"']+)["']/)
  if (!match) {
    throw new VerifyError("could not read siteConfig.url from lib/site.ts")
  }
  return match[1].replace(/\/+$/, "")
}

function discoverRoutes() {
  const routes = []
  const dynamic = []
  const appDir = join(root, "app")

  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(full)
        continue
      }
      if (!PAGE_FILES.includes(entry.name)) continue
      const rel = relative(appDir, dir)
      const segments = rel
        .split(sep)
        .filter(Boolean)
        .filter((segment) => !(segment.startsWith("(") && segment.endsWith(")")))
      if (segments.some((segment) => segment.startsWith("["))) {
        dynamic.push("/" + segments.join("/"))
        continue
      }
      routes.push(segments.length ? "/" + segments.join("/") : "/")
    }
  }

  walk(appDir)
  routes.sort((a, b) => {
    if (a === "/") return -1
    if (b === "/") return 1
    return a.localeCompare(b)
  })
  return { routes, dynamic }
}

function runStep(title, cmd, cmdArgs) {
  console.log(`\n▸ ${title}`)
  const started = Date.now()
  const result = spawnSync(cmd, cmdArgs, {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, FORCE_COLOR: process.env.FORCE_COLOR ?? "1" },
  })
  if (result.error) {
    throw new VerifyError(`${title}: failed to start command — ${result.error.message}`)
  }
  const seconds = ((Date.now() - started) / 1000).toFixed(1)
  if (result.status !== 0) {
    throw new VerifyError(`${title}: exited with code ${result.status} (${seconds}s)`)
  }
  console.log(`  ✓ ${title} (${seconds}s)`)
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = createServer()
    server.once("error", reject)
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address()
      server.close(() => resolve(port))
    })
  })
}

async function startServer(port) {
  const child = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(port), "-H", "127.0.0.1"],
    {
      cwd: root,
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, NODE_ENV: "production" },
    },
  )

  let output = ""
  const capture = (chunk) => {
    output += chunk.toString()
    if (output.length > 8000) output = output.slice(-8000)
  }
  child.stdout.on("data", capture)
  child.stderr.on("data", capture)

  let exitCode = null
  child.on("exit", (code, signal) => {
    exitCode = code ?? signal ?? "unknown"
  })

  const base = `http://127.0.0.1:${port}`
  const deadline = Date.now() + 45_000
  while (Date.now() < deadline) {
    if (exitCode !== null) {
      throw new VerifyError(`next start exited early (${exitCode}). Is port ${port} already in use?\n${output.trim()}`)
    }
    try {
      const response = await fetch(`${base}/robots.txt`, { signal: AbortSignal.timeout(2000) })
      if (response.ok) return { child, base }
    } catch {
      // server not listening yet
    }
    await delay(250)
  }

  child.kill("SIGTERM")
  throw new VerifyError(`next start did not become ready within 45s on port ${port}\n${output.trim()}`)
}

async function stopServer(child) {
  if (!child || child.exitCode !== null) return
  child.kill("SIGTERM")
  await Promise.race([once(child, "exit"), delay(5000)])
  if (child.exitCode === null) {
    child.kill("SIGKILL")
    await Promise.race([once(child, "exit"), delay(2000)])
  }
}

const decodeEntities = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))

function parseTags(html, tagName) {
  const tags = []
  const tagRe = new RegExp(`<${tagName}\\b[^>]*>`, "gi")
  let tagMatch
  while ((tagMatch = tagRe.exec(html))) {
    const attrs = {}
    const attrRe = /([a-zA-Z_:][\w:.-]*)="([^"]*)"/g
    let attrMatch
    while ((attrMatch = attrRe.exec(tagMatch[0]))) {
      attrs[attrMatch[1]] = decodeEntities(attrMatch[2])
    }
    tags.push(attrs)
  }
  return tags
}

const normalizeUrl = (value) => value.replace(/\/+$/, "") || "/"

function sourceImagePath(src) {
  if (typeof src !== "string" || !src) return null
  if (src.startsWith("/_next/image?")) {
    try {
      return new URLSearchParams(src.slice(src.indexOf("?") + 1)).get("url")
    } catch {
      return null
    }
  }
  return src.startsWith("/") ? src : null
}

function publicAssetProblem(assetPath, label) {
  if (typeof assetPath !== "string" || !assetPath.startsWith("/")) {
    return `${label} is not a local path: ${assetPath || "missing"}`
  }
  let decoded
  try {
    decoded = decodeURIComponent(assetPath)
  } catch {
    return `${label} has an invalid URL encoding: ${assetPath}`
  }
  const file = join(root, "public", decoded.replace(/^\/+/, ""))
  if (!existsSync(file)) return `${label} file missing in public/: ${decoded}`
  try {
    if (statSync(file).size <= 0) return `${label} file is empty: ${decoded}`
  } catch {
    return `${label} file cannot be read: ${decoded}`
  }
  return null
}

function resolveUrl(href, siteUrl) {
  try {
    return new URL(href, `${siteUrl}/`).href
  } catch {
    return href
  }
}

function stripNonContent(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
}

function visibleTextOf(html) {
  return decodeEntities(stripNonContent(html).replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim()
}

function collectTypes(node, types) {
  if (Array.isArray(node)) {
    for (const item of node) collectTypes(item, types)
    return
  }
  if (!node || typeof node !== "object") return
  if (typeof node["@type"] === "string") types.add(node["@type"])
  for (const value of Object.values(node)) collectTypes(value, types)
}

function collectTopLevelNodes(parsed) {
  if (!parsed || typeof parsed !== "object") return []
  if (Array.isArray(parsed["@graph"])) {
    return parsed["@graph"].filter(
      (node) => node && typeof node === "object" && typeof node["@type"] === "string",
    )
  }
  return typeof parsed["@type"] === "string" ? [parsed] : []
}

function collectBannedFields(node, banned) {
  if (Array.isArray(node)) {
    for (const item of node) collectBannedFields(item, banned)
    return
  }
  if (!node || typeof node !== "object") return
  for (const [key, value] of Object.entries(node)) {
    if (BANNED_LD_FIELDS.includes(key)) banned.add(key)
    collectBannedFields(value, banned)
  }
}

function parseSitemapEntries(xml) {
  const entries = []
  const urlRe = /<url\b[^>]*>([\s\S]*?)<\/url>/gi
  let urlMatch
  while ((urlMatch = urlRe.exec(xml))) {
    const block = urlMatch[1]
    const loc = block.match(/<loc>([\s\S]*?)<\/loc>/i)
    const lastmod = block.match(/<lastmod>([\s\S]*?)<\/lastmod>/i)
    const priority = block.match(/<priority>([\s\S]*?)<\/priority>/i)
    const changefreq = block.match(/<changefreq>([\s\S]*?)<\/changefreq>/i)
    if (!loc) continue
    entries.push({
      loc: decodeEntities(loc[1].trim()),
      lastmod: lastmod ? decodeEntities(lastmod[1].trim()) : null,
      priority: priority ? decodeEntities(priority[1].trim()) : null,
      changefreq: changefreq ? decodeEntities(changefreq[1].trim()) : null,
    })
  }
  return entries
}

function parseRobotsGroups(text) {
  const groups = []
  let current = null
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim()
    if (!line) continue
    const colon = line.indexOf(":")
    if (colon < 0) continue
    const field = line.slice(0, colon).trim().toLowerCase()
    const value = line.slice(colon + 1).trim()
    if (field === "user-agent") {
      if (!current || current.hasDirectives) {
        current = { userAgents: [], allow: [], disallow: [], hasDirectives: false }
        groups.push(current)
      }
      current.userAgents.push(value.toLowerCase())
      continue
    }
    if (field === "allow" || field === "disallow") {
      if (!current) continue
      current.hasDirectives = true
      if (field === "allow") current.allow.push(value)
      else current.disallow.push(value)
    }
  }
  return groups
}

function auditPage(path, html, siteUrl) {
  const problems = []
  const metas = parseTags(html, "meta")
  const links = parseTags(html, "link")

  const findMeta = (key) =>
    metas.find((meta) => meta.property === key || meta.name === key)?.content ?? null

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i)
  const title = titleMatch ? decodeEntities(titleMatch[1]).trim() : ""
  if (!title) problems.push("missing <title>")
  const baseTitle = title.replace(/\s*\|\s*Mia handmade$/, "")
  if (baseTitle.length > 60) problems.push(`title too long (${baseTitle.length} > 60): "${baseTitle}"`)

  const description = findMeta("description") ?? ""
  if (!description) problems.push("missing <meta name=\"description\">")
  else if (description.length < 120 || description.length > 160) {
    problems.push(`description length ${description.length} outside 120–160`)
  }

  const canonicals = links.filter((link) => link.rel === "canonical")
  const expectedCanonical = normalizeUrl(`${siteUrl}${path === "/" ? "" : path}`)
  if (canonicals.length !== 1) {
    problems.push(`expected exactly 1 canonical, found ${canonicals.length}`)
  } else if (normalizeUrl(canonicals[0].href ?? "") !== expectedCanonical) {
    problems.push(`canonical is ${canonicals[0].href}, expected ${expectedCanonical}`)
  }

  const expectedMarkdownPath = path === "/" ? "/index.md" : `${path}.md`
  const expectedMarkdownUrl = `${siteUrl}${expectedMarkdownPath}`
  const markdownAlternates = links.filter(
    (link) =>
      (link.rel ?? "").split(/\s+/).includes("alternate") &&
      (link.type ?? "") === "text/markdown",
  )
  if (markdownAlternates.length !== 1) {
    problems.push(`expected exactly 1 markdown alternate link, found ${markdownAlternates.length}`)
  } else {
    const href = markdownAlternates[0].href ?? ""
    const resolved = normalizeUrl(resolveUrl(href, siteUrl))
    if (resolved !== normalizeUrl(expectedMarkdownUrl)) {
      problems.push(`markdown alternate href is ${href}, expected ${expectedMarkdownUrl}`)
    }
  }

  const ogUrl = findMeta("og:url") ?? ""
  if (normalizeUrl(ogUrl) !== expectedCanonical) {
    problems.push(`og:url is ${ogUrl || "missing"}, expected ${expectedCanonical}`)
  }
  const ogTitle = findMeta("og:title") ?? ""
  if (ogTitle !== title) problems.push(`og:title is "${ogTitle}", expected "${title}"`)
  const ogDescription = findMeta("og:description") ?? ""
  if (ogDescription !== description) problems.push("og:description does not match meta description")
  const twitterTitle = findMeta("twitter:title") ?? ""
  if (twitterTitle !== title) problems.push(`twitter:title is "${twitterTitle}", expected "${title}"`)
  const twitterDescription = findMeta("twitter:description") ?? ""
  if (twitterDescription !== description) {
    problems.push("twitter:description does not match meta description")
  }
  const twitterCard = findMeta("twitter:card") ?? ""
  if (twitterCard !== "summary_large_image") {
    problems.push(`twitter:card is "${twitterCard || "missing"}", expected "summary_large_image"`)
  }
  for (const key of ["og:image", "twitter:image"]) {
    const value = findMeta(key) ?? ""
    if (!value) problems.push(`missing meta ${key}`)
    else if (!value.startsWith(`${siteUrl}/`)) {
      problems.push(`${key} is not an absolute URL under ${siteUrl}: ${value}`)
    }
  }
  const ogType = findMeta("og:type") ?? ""
  if (ogType !== "website") problems.push(`og:type is "${ogType || "missing"}", expected "website"`)
  const ogLocale = findMeta("og:locale") ?? ""
  if (ogLocale !== "sr_RS") problems.push(`og:locale is "${ogLocale || "missing"}", expected "sr_RS"`)
  const ogSiteName = findMeta("og:site_name") ?? ""
  if (ogSiteName !== SITE_NAME) {
    problems.push(`og:site_name is "${ogSiteName || "missing"}", expected "${SITE_NAME}"`)
  }
  const ogImageAlt = findMeta("og:image:alt") ?? ""
  if (!ogImageAlt) problems.push("missing meta og:image:alt")
  const twitterImageAlt = findMeta("twitter:image:alt") ?? ""
  if (!twitterImageAlt) problems.push("missing meta twitter:image:alt")
  const ogImageWidth = findMeta("og:image:width") ?? ""
  const ogImageHeight = findMeta("og:image:height") ?? ""
  if (ogImageWidth !== "1200" || ogImageHeight !== "630") {
    problems.push(`og:image dimensions are ${ogImageWidth || "?"}x${ogImageHeight || "?"}, expected 1200x630`)
  }

  const robotsMetas = metas.filter((meta) => meta.name === "robots")
  if (robotsMetas.length !== 1) {
    problems.push(`expected exactly 1 robots meta, found ${robotsMetas.length}`)
  } else {
    const tokens = (robotsMetas[0].content ?? "")
      .toLowerCase()
      .split(/[,\s]+/)
      .filter(Boolean)
    if (!tokens.includes("index") || !tokens.includes("follow")) {
      problems.push(`robots meta is "${robotsMetas[0].content ?? ""}", expected index, follow`)
    }
    if (tokens.includes("noindex") || tokens.includes("nofollow")) {
      problems.push(`robots meta blocks indexable page: "${robotsMetas[0].content ?? ""}"`)
    }
  }

  const manifests = links.filter(
    (link) => (link.rel ?? "").split(/\s+/).includes("manifest"),
  )
  const expectedManifestUrl = `${siteUrl}/manifest.webmanifest`
  if (manifests.length !== 1) {
    problems.push(`expected exactly 1 manifest link, found ${manifests.length}`)
  } else if (normalizeUrl(resolveUrl(manifests[0].href ?? "", siteUrl)) !== expectedManifestUrl) {
    problems.push(`manifest link is ${manifests[0].href ?? "missing"}, expected ${expectedManifestUrl}`)
  }

  const contentHtml = stripNonContent(html)
  const h1Count = (contentHtml.match(/<h1[\s>]/gi) ?? []).length
  if (h1Count !== 1) problems.push(`expected exactly 1 <h1>, found ${h1Count}`)
  const headingLevels = [...contentHtml.matchAll(/<h([1-6])\b[^>]*>/gi)].map((match) =>
    Number(match[1]),
  )
  if (headingLevels.length === 0) {
    problems.push("no headings found")
  } else {
    if (headingLevels[0] !== 1) {
      problems.push(`first heading is h${headingLevels[0]}, expected h1`)
    }
    for (let index = 1; index < headingLevels.length; index += 1) {
      const previous = headingLevels[index - 1]
      const current = headingLevels[index]
      if (current > previous + 1) {
        problems.push(`heading jump h${previous} -> h${current}`)
      }
    }
  }

  const images = parseTags(contentHtml, "img")
  const renderedImagePaths = new Set()
  const renderedImageAlts = new Set()
  for (const image of images) {
    const alt = (image.alt ?? "").trim()
    if (!alt) {
      problems.push(`img missing alt: ${image.src ?? "unknown src"}`)
    } else {
      renderedImageAlts.add(alt)
    }
    const assetPath = sourceImagePath(image.src)
    if (!assetPath) {
      problems.push(`img src is not a local asset: ${image.src ?? "missing"}`)
      continue
    }
    renderedImagePaths.add(assetPath)
    const assetProblem = publicAssetProblem(assetPath, "img")
    if (assetProblem) problems.push(assetProblem)
  }

  const langMatch = html.match(/<html[^>]*\blang="([^"]+)"/i)
  if (!langMatch || langMatch[1] !== "sr-Latn-RS") {
    problems.push(`html lang is ${langMatch ? `"${langMatch[1]}"` : "missing"}, expected "sr-Latn-RS"`)
  }

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  const types = new Set()
  const topNodes = []
  const banned = new Set()
  if (ldBlocks.length === 0) problems.push("no JSON-LD block")
  for (const [, json] of ldBlocks) {
    try {
      const parsed = JSON.parse(json)
      collectTypes(parsed, types)
      topNodes.push(...collectTopLevelNodes(parsed))
      collectBannedFields(parsed, banned)
    } catch (error) {
      problems.push(`JSON-LD does not parse: ${error.message}`)
    }
  }
  const countTopNodes = (type) =>
    topNodes.filter((node) => node["@type"] === type).length
  const requiredTypes = [...REQUIRED_LD_TYPES, ...(REQUIRED_PAGE_LD_TYPES[path] ?? [])]
  for (const type of requiredTypes) {
    if (!types.has(type)) problems.push(`JSON-LD missing @type ${type}`)
  }
  for (const type of ["LocalBusiness", "WebSite"]) {
    const count = countTopNodes(type)
    if (count !== 1) problems.push(`JSON-LD top-level ${type} count is ${count}, expected 1`)
  }
  const singlePageTypes =
    path === "/usluge"
      ? ["CollectionPage"]
      : path === "/proces"
        ? ["WebPage", "HowTo"]
        : path === "/galerija"
          ? ["CollectionPage", "ImageGallery"]
          : (REQUIRED_PAGE_LD_TYPES[path] ?? [])
  for (const type of singlePageTypes) {
    const count = countTopNodes(type)
    if (count !== 1) problems.push(`JSON-LD top-level ${type} count is ${count}, expected 1`)
  }
  for (const field of banned) {
    problems.push(`JSON-LD contains banned field "${field}"`)
  }
  for (const type of BANNED_LD_TYPES) {
    if (types.has(type)) problems.push(`JSON-LD contains banned @type ${type}`)
  }
  const businessNode = topNodes.find((node) => node["@type"] === "LocalBusiness")
  if (businessNode) {
    const logo = typeof businessNode.logo === "string" ? businessNode.logo : ""
    if (!logo.startsWith(`${siteUrl}/`)) {
      problems.push(`LocalBusiness logo is not under ${siteUrl}: ${logo || "missing"}`)
    } else if (!/\.(png|jpe?g|webp|gif)$/i.test(logo)) {
      problems.push(`LocalBusiness logo must be a raster image: ${logo}`)
    } else {
      const logoProblem = publicAssetProblem(new URL(logo).pathname, "LocalBusiness logo")
      if (logoProblem) problems.push(logoProblem)
    }
    const businessImages = Array.isArray(businessNode.image) ? businessNode.image : []
    if (businessImages.length === 0) problems.push("LocalBusiness image missing")
    for (const imageUrl of businessImages) {
      if (typeof imageUrl !== "string" || !imageUrl.startsWith(`${siteUrl}/`)) {
        problems.push(`LocalBusiness image is not under ${siteUrl}: ${imageUrl || "missing"}`)
        continue
      }
      const imageProblem = publicAssetProblem(new URL(imageUrl).pathname, "LocalBusiness image")
      if (imageProblem) problems.push(imageProblem)
    }
  }
  if (path !== "/faq" && types.has("FAQPage")) {
    problems.push("JSON-LD FAQPage is only allowed on /faq")
  }

  const visibleText = visibleTextOf(html)

  if (path === "/usluge") {
    const serviceNodes = topNodes.filter((node) => node["@type"] === "Service")
    if (serviceNodes.length !== 4) {
      problems.push(`JSON-LD Service count is ${serviceNodes.length}, expected 4`)
    }
    for (const node of serviceNodes) {
      if (typeof node.name !== "string" || !node.name) {
        problems.push("JSON-LD Service node missing name")
      } else if (!visibleText.includes(node.name)) {
        problems.push(`JSON-LD Service name "${node.name}" not found in page HTML`)
      }
      if (typeof node.description === "string" && node.description) {
        if (!visibleText.includes(node.description)) {
          problems.push(`JSON-LD Service description for "${node.name ?? "?"}" not found in page HTML`)
        }
      } else {
        problems.push(`JSON-LD Service "${node.name ?? "?"}" missing description`)
      }
    }
  }

  if (path === "/faq") {
    const faqNode = topNodes.find((node) => node["@type"] === "FAQPage")
    if (faqNode) {
      const mainEntity = Array.isArray(faqNode.mainEntity) ? faqNode.mainEntity : []
      if (mainEntity.length !== 10) {
        problems.push(`FAQPage question count is ${mainEntity.length}, expected 10`)
      }
      for (const item of mainEntity) {
        const name =
          item && typeof item === "object" && typeof item.name === "string" ? item.name : ""
        const answer =
          item &&
          typeof item === "object" &&
          item.acceptedAnswer &&
          typeof item.acceptedAnswer === "object" &&
          typeof item.acceptedAnswer.text === "string"
            ? item.acceptedAnswer.text
            : ""
        if (!name) {
          problems.push("FAQPage question missing name")
        } else if (!visibleText.includes(name)) {
          problems.push(`FAQPage question "${name}" not found in page HTML`)
        }
        if (!answer) {
          problems.push(`FAQPage answer missing for "${name || "?"}"`)
        } else if (!visibleText.includes(answer)) {
          problems.push(`FAQPage answer for "${name || "?"}" not found in page HTML`)
        }
      }
    }
  }

  if (path === "/proces") {
    const howtoNode = topNodes.find((node) => node["@type"] === "HowTo")
    if (howtoNode) {
      const steps = Array.isArray(howtoNode.step) ? howtoNode.step : []
      if (steps.length < 5) {
        problems.push(`HowTo step count is ${steps.length}, expected at least 5`)
      }
      for (const step of steps) {
        const name =
          step && typeof step === "object" && typeof step.name === "string" ? step.name : ""
        const text =
          step && typeof step === "object" && typeof step.text === "string" ? step.text : ""
        if (!name) {
          problems.push("HowTo step missing name")
        } else if (!visibleText.includes(name)) {
          problems.push(`HowTo step "${name}" not found in page HTML`)
        }
        if (!text) {
          problems.push(`HowTo step "${name || "?"}" missing text`)
        } else if (!visibleText.includes(text)) {
          problems.push(`HowTo step text for "${name || "?"}" not found in page HTML`)
        }
      }
    }
  }

  if (path === "/galerija") {
    const galleryNode = topNodes.find((node) => node["@type"] === "ImageGallery")
    if (galleryNode) {
      const images = Array.isArray(galleryNode.image) ? galleryNode.image : []
      if (images.length < 35) {
        problems.push(`ImageGallery image count is ${images.length}, expected at least 35`)
      }
      for (const image of images) {
        const contentUrl =
          image && typeof image === "object" && typeof image.contentUrl === "string"
            ? image.contentUrl
            : ""
        const description =
          image && typeof image === "object" && typeof image.description === "string"
            ? image.description
            : ""
        if (!contentUrl) {
          problems.push("ImageGallery image missing contentUrl")
        } else if (!contentUrl.startsWith(`${siteUrl}/`)) {
          problems.push(`ImageGallery contentUrl not under ${siteUrl}: ${contentUrl}`)
        } else {
          const contentPath = new URL(contentUrl).pathname
          if (!renderedImagePaths.has(contentPath)) {
            problems.push(`ImageGallery image ${contentUrl} not rendered in page <img>`)
          }
        }
        if (!description) {
          problems.push("ImageGallery image missing description")
        } else if (!renderedImageAlts.has(description)) {
          problems.push(`ImageGallery description "${description}" not an <img> alt on the page`)
        }
      }
    }
  }

  return {
    problems,
    title: baseTitle,
    description,
    shareImageUrls: [findMeta("og:image") ?? "", findMeta("twitter:image") ?? ""].filter(Boolean),
  }
}

async function main() {
  const siteUrl = readSiteUrl()
  const { routes, dynamic } = discoverRoutes()
  if (routes.length === 0) throw new VerifyError("no static routes found under app/")
  if (dynamic.length) console.log(`! dynamic routes are not verified by this script: ${dynamic.join(", ")}`)

  if (!existsSync(join(root, ".next", "types", "routes.d.ts"))) {
    runStep("Next typegen", process.execPath, ["node_modules/next/dist/bin/next", "typegen"])
  }
  runStep("TypeScript (tsc --noEmit)", process.execPath, ["node_modules/typescript/bin/tsc", "--noEmit"])
  runStep("ESLint", process.execPath, ["node_modules/eslint/bin/eslint.js"])
  if (skipBuild) {
    console.log("\n▸ Build skipped (--no-build) — using existing .next")
  } else {
    runStep("Next build", process.execPath, ["node_modules/next/dist/bin/next", "build"])
  }

  const port = requestedPort ?? (await getFreePort())
  console.log(`\n▸ Start production server on port ${port}`)
  const { child, base } = await startServer(port)

  let failed = false
  try {
    console.log("  ✓ ready")

    console.log("\n▸ Route inventory")
    let sitemapPaths = []
    const sitemapResponse = await fetch(`${base}/sitemap.xml`, { signal: AbortSignal.timeout(15000) })
    const sitemapType = sitemapResponse.headers.get("content-type") ?? ""
    if (sitemapResponse.status !== 200) {
      console.log(`  ✗ /sitemap.xml returned ${sitemapResponse.status}`)
      failed = true
    } else {
      const xml = await sitemapResponse.text()
      if (!sitemapType.includes("xml")) {
        console.log(`  ✗ /sitemap.xml content-type is ${sitemapType}, expected XML`)
        failed = true
      }
      const entries = parseSitemapEntries(xml)
      const locs = entries.map((entry) => entry.loc)
      const badHost = locs.filter((loc) => !loc.startsWith(siteUrl))
      if (badHost.length) {
        console.log(`  ✗ sitemap locs outside ${siteUrl}: ${badHost.join(", ")}`)
        failed = true
      }
      sitemapPaths = locs.map((loc) => normalizeUrl(loc.slice(siteUrl.length)) || "/")
      const missingFromSitemap = routes.filter((route) => !sitemapPaths.includes(route))
      const staleInSitemap = sitemapPaths.filter((path) => !routes.includes(path))
      if (missingFromSitemap.length) {
        console.log(`  ✗ pages missing from sitemap: ${missingFromSitemap.join(", ")}`)
        failed = true
      }
      if (staleInSitemap.length) {
        console.log(`  ✗ sitemap lists routes with no page: ${staleInSitemap.join(", ")}`)
        failed = true
      }
      if (!missingFromSitemap.length && !staleInSitemap.length) {
        console.log(`  ✓ sitemap matches ${routes.length} routes`)
      }

      const entryByPath = new Map(
        entries.map((entry) => [normalizeUrl(entry.loc.slice(siteUrl.length)) || "/", entry]),
      )
      const sitemapDetailProblems = []
      for (const [path, expected] of Object.entries(EXPECTED_SITEMAP)) {
        const entry = entryByPath.get(path)
        if (!entry) {
          sitemapDetailProblems.push(`missing sitemap entry for ${path}`)
          continue
        }
        if (entry.priority === null) {
          sitemapDetailProblems.push(`missing <priority> for ${path}`)
        } else if (Number(entry.priority) !== expected.priority) {
          sitemapDetailProblems.push(
            `priority for ${path} is ${entry.priority}, expected ${expected.priority}`,
          )
        }
        if ((entry.changefreq ?? "").toLowerCase() !== expected.changeFrequency) {
          sitemapDetailProblems.push(
            `changefreq for ${path} is ${entry.changefreq ?? "missing"}, expected ${expected.changeFrequency}`,
          )
        }
        if (!entry.lastmod) {
          if (hasGitHistory) sitemapDetailProblems.push(`missing <lastmod> for ${path}`)
        } else {
          const lastmodTime = Date.parse(entry.lastmod)
          if (Number.isNaN(lastmodTime)) {
            sitemapDetailProblems.push(`lastmod for ${path} is not a valid date: ${entry.lastmod}`)
          } else if (lastmodTime > Date.now() + 24 * 60 * 60 * 1000) {
            sitemapDetailProblems.push(`lastmod for ${path} is in the future: ${entry.lastmod}`)
          }
        }
      }
      if (sitemapDetailProblems.length) {
        failed = true
        for (const problem of sitemapDetailProblems) console.log(`  ✗ ${problem}`)
      } else {
        console.log("  ✓ sitemap priorities, changefreq, lastmod match")
      }
    }

    console.log("\n▸ Rendered pages")
    const titles = new Map()
    const descriptions = new Map()
    const shareAssetCache = new Map()
    const checkShareAsset = (url) => {
      if (shareAssetCache.has(url)) return shareAssetCache.get(url)
      const promise = (async () => {
        if (!url.startsWith(`${siteUrl}/`)) {
          return `not under ${siteUrl}`
        }
        const response = await fetch(`${base}${url.slice(siteUrl.length)}`, {
          signal: AbortSignal.timeout(20000),
        })
        const type = response.headers.get("content-type") ?? ""
        if (response.status !== 200) return `status ${response.status}`
        if (!type.startsWith("image/png")) return `content-type ${type}, expected image/png`
        return null
      })()
      shareAssetCache.set(url, promise)
      return promise
    }
    for (const path of routes) {
      const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(20000) })
      if (response.status !== 200) {
        console.log(`  ✗ ${path} returned ${response.status}`)
        failed = true
        continue
      }
      const html = await response.text()
      const audit = auditPage(path, html, siteUrl)

      for (const imageUrl of audit.shareImageUrls) {
        const problem = await checkShareAsset(imageUrl)
        if (problem) audit.problems.push(`share image ${imageUrl}: ${problem}`)
      }

      if (titles.has(audit.title)) audit.problems.push(`duplicate title with ${titles.get(audit.title)}`)
      else titles.set(audit.title, path)
      if (descriptions.has(audit.description)) {
        audit.problems.push(`duplicate description with ${descriptions.get(audit.description)}`)
      } else descriptions.set(audit.description, path)

      if (audit.problems.length) {
        failed = true
        console.log(`  ✗ ${path}`)
        for (const problem of audit.problems) console.log(`      – ${problem}`)
      } else {
        console.log(
          `  ✓ ${path} — title, description, robots, canonical, markdown alternate, manifest, h1/headings, alt, lang, og/twitter, JSON-LD`,
        )
      }
    }

    console.log("\n▸ Files and endpoints")
    const endpointChecks = [
      { path: "/opengraph-image", expectStatus: 200, expectType: "image/png" },
      { path: "/twitter-image", expectStatus: 200, expectType: "image/png" },
      { path: "/icon.svg", expectStatus: 200, expectType: "image/svg+xml" },
      { path: "/icon-192.png", expectStatus: 200, expectType: "image/png" },
      { path: "/icon-512.png", expectStatus: 200, expectType: "image/png" },
      {
        path: "/manifest.webmanifest",
        expectStatus: 200,
        expectType: "application/manifest+json",
      },
    ]

    for (const { path, expectStatus, expectType, include } of endpointChecks) {
      const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(20000) })
      const contentType = response.headers.get("content-type") ?? ""
      const body = expectType.startsWith("text/") ? await response.text() : ""
      const problems = []
      if (response.status !== expectStatus) problems.push(`status ${response.status}, expected ${expectStatus}`)
      if (!contentType.startsWith(expectType)) problems.push(`content-type ${contentType}, expected ${expectType}`)
      for (const needle of include ?? []) {
        if (!body.includes(needle)) problems.push(`missing "${needle}"`)
      }
      if (problems.length) {
        failed = true
        console.log(`  ✗ ${path} — ${problems.join("; ")}`)
      } else {
        console.log(`  ✓ ${path}`)
      }
    }

    {
      const path = "/manifest.webmanifest"
      const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(20000) })
      const problems = []
      try {
        const manifest = await response.json()
        if (manifest.name !== SITE_NAME) problems.push(`name is ${manifest.name}, expected ${SITE_NAME}`)
        if (manifest.start_url !== "/") problems.push(`start_url is ${manifest.start_url}, expected /`)
        if (manifest.lang !== "sr-Latn-RS") problems.push(`lang is ${manifest.lang}, expected sr-Latn-RS`)
        if (!Array.isArray(manifest.icons) || manifest.icons.length === 0) {
          problems.push("missing icons")
        } else {
          for (const expectedIcon of [
            { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
            { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
            { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
          ]) {
            const found = manifest.icons.some(
              (icon) =>
                icon?.src === expectedIcon.src &&
                icon?.sizes === expectedIcon.sizes &&
                icon?.type === expectedIcon.type,
            )
            if (!found) {
              problems.push(
                `icons missing ${expectedIcon.src} (${expectedIcon.sizes}, ${expectedIcon.type})`,
              )
            }
          }
        }
        if (!manifest.description) problems.push("missing description")
      } catch (error) {
        problems.push(`does not parse as JSON: ${error.message}`)
      }
      if (problems.length) {
        failed = true
        console.log(`  ✗ ${path} — ${problems.join("; ")}`)
      } else {
        console.log(`  ✓ ${path} — name, start_url, lang, description, icons`)
      }
    }

    {
      const path = "/robots.txt"
      const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(20000) })
      const contentType = response.headers.get("content-type") ?? ""
      const body = await response.text()
      const problems = []
      if (response.status !== 200) problems.push(`status ${response.status}, expected 200`)
      if (!contentType.startsWith("text/plain")) {
        problems.push(`content-type ${contentType}, expected text/plain`)
      }
      for (const needle of [`Sitemap: ${siteUrl}/sitemap.xml`, `Host: ${siteUrl}`]) {
        if (!body.includes(needle)) problems.push(`missing "${needle}"`)
      }
      const groups = parseRobotsGroups(body)
      const wildcardGroups = groups.filter((group) => group.userAgents.includes("*"))
      if (wildcardGroups.length === 0) {
        problems.push("missing wildcard User-agent: * group")
      } else {
        if (!wildcardGroups.some((group) => group.allow.includes("/"))) {
          problems.push("wildcard group missing Allow: /")
        }
        if (wildcardGroups.some((group) => group.disallow.includes("/"))) {
          problems.push("wildcard group has Disallow: /")
        }
      }
      for (const agent of AI_CRAWLERS) {
        const lower = agent.toLowerCase()
        const matching = groups.filter((group) => group.userAgents.includes(lower))
        if (matching.length === 0) {
          problems.push(`missing AI crawler group for ${agent}`)
          continue
        }
        const hasAllow = matching.some((group) => group.allow.includes("/"))
        const hasDisallowRoot = matching.some((group) => group.disallow.includes("/"))
        if (!hasAllow) problems.push(`${agent} group missing Allow: /`)
        if (hasDisallowRoot) problems.push(`${agent} group has Disallow: /`)
      }
      if (problems.length) {
        failed = true
        console.log(`  ✗ ${path}`)
        for (const problem of problems) console.log(`      – ${problem}`)
      } else {
        console.log(`  ✓ ${path} — Sitemap, Host, wildcard + ${AI_CRAWLERS.length} AI agent groups`)
      }
    }

    console.log("\n▸ Markdown endpoints")
    const pageMarkdownEndpoints = routes.map((path) => ({
      path: path === "/" ? "/index.md" : `${path}.md`,
      canonicalPath: path,
    }))
    for (const { path, canonicalPath } of pageMarkdownEndpoints) {
      const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(20000) })
      const contentType = response.headers.get("content-type") ?? ""
      const body = await response.text()
      const problems = []
      if (response.status !== 200) problems.push(`status ${response.status}, expected 200`)
      if (!contentType.startsWith("text/markdown")) {
        problems.push(`content-type ${contentType}, expected text/markdown`)
      }
      const robotsTag = (response.headers.get("x-robots-tag") ?? "").toLowerCase()
      if (!robotsTag.includes("noindex")) {
        problems.push(`x-robots-tag is "${robotsTag || "missing"}", expected noindex`)
      }
      if (!body.trim()) problems.push("body is empty")
      if (!body.startsWith("# ")) problems.push("body does not start with \"# \"")
      const expectedHtml = `${siteUrl}${canonicalPath === "/" ? "" : canonicalPath}`
      if (!body.includes(`HTML: ${expectedHtml}`)) {
        problems.push(`missing "HTML: ${expectedHtml}"`)
      }
      if (body.length < 200) problems.push(`body too short (${body.length} < 200)`)
      if (problems.length) {
        failed = true
        console.log(`  ✗ ${path} — ${problems.join("; ")}`)
      } else {
        console.log(`  ✓ ${path}`)
      }
    }

    {
      const path = "/llms.txt"
      const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(20000) })
      const contentType = response.headers.get("content-type") ?? ""
      const body = await response.text()
      const problems = []
      if (response.status !== 200) problems.push(`status ${response.status}, expected 200`)
      if (!contentType.startsWith("text/markdown")) {
        problems.push(`content-type ${contentType}, expected text/markdown`)
      }
      if (!(response.headers.get("x-robots-tag") ?? "").toLowerCase().includes("noindex")) {
        problems.push("x-robots-tag missing noindex")
      }
      if (!body.trim()) problems.push("body is empty")
      if (!body.includes("# Mia handmade")) problems.push('missing "# Mia handmade"')
      if (!body.includes(`Base URL: ${siteUrl}/`)) problems.push(`missing "Base URL: ${siteUrl}/"`)
      for (const path of routes) {
        const mdPath = path === "/" ? "/index.md" : `${path}.md`
        const expected = `${siteUrl}${mdPath}`
        if (!body.includes(expected)) problems.push(`missing markdown URL ${expected}`)
      }
      if (!body.startsWith(`# ${SITE_NAME}\n`)) problems.push(`body does not start with "# ${SITE_NAME}"`)
      if (!/^> .+/m.test(body)) problems.push("missing blockquote summary")
      if (!body.includes(`${siteUrl}/llms-full.txt`)) {
        problems.push(`missing link to ${siteUrl}/llms-full.txt`)
      }
      for (const slug of SERVICE_SLUGS) {
        const expected = `${siteUrl}/usluge#${slug}`
        if (!body.includes(expected)) problems.push(`missing service URL ${expected}`)
      }
      if (problems.length) {
        failed = true
        console.log(`  ✗ ${path}`)
        for (const problem of problems) console.log(`      – ${problem}`)
      } else {
        console.log(`  ✓ ${path}`)
      }
    }

    {
      const path = "/llms-full.txt"
      const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(20000) })
      const contentType = response.headers.get("content-type") ?? ""
      const body = await response.text()
      const problems = []
      if (response.status !== 200) problems.push(`status ${response.status}, expected 200`)
      if (!contentType.startsWith("text/markdown")) {
        problems.push(`content-type ${contentType}, expected text/markdown`)
      }
      if (!(response.headers.get("x-robots-tag") ?? "").toLowerCase().includes("noindex")) {
        problems.push("x-robots-tag missing noindex")
      }
      if (!body.trim()) problems.push("body is empty")
      for (const title of SERVICE_TITLES) {
        if (!body.includes(title)) problems.push(`missing service title "${title}"`)
      }
      if (!body.includes("Kako da zakažem termin?")) {
        problems.push('missing "Kako da zakažem termin?"')
      }
      if (body.length <= 2000) problems.push(`body too short (${body.length} <= 2000)`)
      if (problems.length) {
        failed = true
        console.log(`  ✗ ${path}`)
        for (const problem of problems) console.log(`      – ${problem}`)
      } else {
        console.log(`  ✓ ${path}`)
      }
    }

    const notFound = await fetch(`${base}/__verify-missing-route__`, { signal: AbortSignal.timeout(20000) })
    if (notFound.status !== 404) {
      console.log(`  ✗ unknown route returned ${notFound.status}, expected 404`)
      failed = true
    } else {
      const body = await notFound.text()
      const notFoundProblems = []
      const robotsMetas = parseTags(body, "meta").filter((meta) => meta.name === "robots")
      if (robotsMetas.length !== 1) {
        notFoundProblems.push(`expected exactly 1 robots meta, found ${robotsMetas.length}`)
      } else {
        const content = (robotsMetas[0].content ?? "").toLowerCase()
        if (!content.includes("noindex")) notFoundProblems.push(`robots meta is "${content}", expected noindex`)
        if (content.includes("index") && !content.includes("noindex")) {
          notFoundProblems.push("robots meta allows indexing")
        }
        if (content.includes("follow")) notFoundProblems.push("robots meta contains follow")
      }
      const canonicalLinks = parseTags(body, "link").filter((link) =>
        (link.rel ?? "").split(/\s+/).includes("canonical"),
      )
      if (canonicalLinks.length > 0) notFoundProblems.push("404 page has a canonical link")
      if (notFoundProblems.length) {
        failed = true
        console.log("  ✗ unknown route returns 404 but:")
        for (const problem of notFoundProblems) console.log(`      – ${problem}`)
      } else {
        console.log("  ✓ unknown route returns 404 with noindex and no canonical")
      }
    }
  } finally {
    await stopServer(child)
  }

  console.log("")
  if (failed) {
    console.log("✗ Verification failed")
    process.exitCode = 1
  } else {
    console.log("✓ Verification passed")
  }
}

main().catch(async (error) => {
  if (error instanceof VerifyError) {
    console.error(`\n✗ ${error.message}`)
  } else {
    console.error(error)
  }
  process.exitCode = 1
})
