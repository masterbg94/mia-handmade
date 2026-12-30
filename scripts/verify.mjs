#!/usr/bin/env node
// Verification gate for Mia handmade: typecheck -> lint -> build -> serve -> check rendered routes.
// Usage: npm run verify [-- --no-build] [-- --port 4123]
import { spawn, spawnSync } from "node:child_process"
import { createServer } from "node:net"
import { readFileSync, readdirSync } from "node:fs"
import { join, relative, sep } from "node:path"
import { fileURLToPath } from "node:url"
import { once } from "node:events"

const root = fileURLToPath(new URL("..", import.meta.url))
const argv = process.argv.slice(2)
const skipBuild = argv.includes("--no-build")
const portIndex = argv.indexOf("--port")
const requestedPort = portIndex >= 0 ? Number(argv[portIndex + 1]) : undefined

const PAGE_FILES = ["page.tsx", "page.ts", "page.jsx", "page.js"]
const REQUIRED_LD_TYPES = ["LocalBusiness", "WebSite"]
const EXPECTED_OG_TYPES = ["og:title", "og:description", "og:image"]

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

function collectTypes(node, types) {
  if (Array.isArray(node)) {
    for (const item of node) collectTypes(item, types)
    return
  }
  if (!node || typeof node !== "object") return
  if (typeof node["@type"] === "string") types.add(node["@type"])
  for (const value of Object.values(node)) collectTypes(value, types)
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

  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length
  if (h1Count !== 1) problems.push(`expected exactly 1 <h1>, found ${h1Count}`)

  const langMatch = html.match(/<html[^>]*\blang="([^"]+)"/i)
  if (!langMatch || langMatch[1] !== "sr-Latn-RS") {
    problems.push(`html lang is ${langMatch ? `"${langMatch[1]}"` : "missing"}, expected "sr-Latn-RS"`)
  }

  for (const key of EXPECTED_OG_TYPES) {
    if (!findMeta(key)) problems.push(`missing meta ${key}`)
  }
  if (!findMeta("twitter:card")) problems.push("missing meta twitter:card")

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  const types = new Set()
  if (ldBlocks.length === 0) problems.push("no JSON-LD block")
  for (const [, json] of ldBlocks) {
    try {
      collectTypes(JSON.parse(json), types)
    } catch (error) {
      problems.push(`JSON-LD does not parse: ${error.message}`)
    }
  }
  for (const type of REQUIRED_LD_TYPES) {
    if (!types.has(type)) problems.push(`JSON-LD missing @type ${type}`)
  }
  if (path === "/faq" && !types.has("FAQPage")) problems.push("JSON-LD missing @type FAQPage on /faq")

  return { problems, title: baseTitle, description }
}

async function main() {
  const siteUrl = readSiteUrl()
  const { routes, dynamic } = discoverRoutes()
  if (routes.length === 0) throw new VerifyError("no static routes found under app/")
  if (dynamic.length) console.log(`! dynamic routes are not verified by this script: ${dynamic.join(", ")}`)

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
    if (sitemapResponse.status !== 200) {
      console.log(`  ✗ /sitemap.xml returned ${sitemapResponse.status}`)
      failed = true
    } else {
      const xml = await sitemapResponse.text()
      const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => decodeEntities(match[1]))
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
    }

    console.log("\n▸ Rendered pages")
    const titles = new Map()
    const descriptions = new Map()
    for (const path of routes) {
      const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(20000) })
      if (response.status !== 200) {
        console.log(`  ✗ ${path} returned ${response.status}`)
        failed = true
        continue
      }
      const html = await response.text()
      const audit = auditPage(path, html, siteUrl)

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
        console.log(`  ✓ ${path} — title, description, canonical, h1, lang, og, JSON-LD`)
      }
    }

    console.log("\n▸ Files and endpoints")
    const endpointChecks = [
      {
        path: "/robots.txt",
        expectStatus: 200,
        expectType: "text/plain",
        include: [`Sitemap: ${siteUrl}/sitemap.xml`, `Host: ${siteUrl}`],
      },
      { path: "/opengraph-image", expectStatus: 200, expectType: "image/png" },
      { path: "/twitter-image", expectStatus: 200, expectType: "image/png" },
      { path: "/icon.svg", expectStatus: 200, expectType: "image/svg+xml" },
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

    const notFound = await fetch(`${base}/__verify-missing-route__`, { signal: AbortSignal.timeout(20000) })
    if (notFound.status !== 404) {
      console.log(`  ✗ unknown route returned ${notFound.status}, expected 404`)
      failed = true
    } else {
      console.log("  ✓ unknown route returns 404")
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
