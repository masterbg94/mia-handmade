#!/usr/bin/env node
// Verification control for Mia handmade.
// Serves the built site on a free port and drives it in headless Chrome over CDP.
// No dependencies beyond Node 22+ and a local Chrome/Chromium binary.
//
//   node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs <command>
//
// Commands:
//   launch [--port N] [--no-build]      build, start `next start`, wait until usable
//   doctor                              read-only health check of the launched instance
//   stop                                stop the instance and the browser you launched
//   browser open [--path /] [--width W] [--height H]
//   browser goto --path /faq
//   browser resize --width 390 --height 844
//   browser click --text "Zakaži termin" | --selector 'a[href="/kontakt"]' | --role button --name "Otvori meni"
//   browser fill --selector '#faq-search' --value 'rok'
//   browser press --key Escape
//   browser wait-for --selector 'dialog[aria-label]' [--timeout 5000]
//   browser eval --js "document.querySelectorAll('figure').length"
//   browser snapshot --path .verify/evidence/faq/aria.txt
//   browser screenshot --path .verify/evidence/faq/search.png [--full-page]
//   browser close
import { spawn, spawnSync } from "node:child_process"
import { createServer } from "node:net"
import {
  closeSync,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs"
import { dirname, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { once } from "node:events"

const repoRoot = resolve(fileURLToPath(new URL("../../../..", import.meta.url)))
const runDir = join(repoRoot, ".verify", "run")
const stateFile = join(runDir, "state.json")
const appLog = join(runDir, "app.log")
const chromeLog = join(runDir, "chrome.log")
const nextBin = join(repoRoot, "node_modules", "next", "dist", "bin", "next")

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

class ControlError extends Error {}

function parseArgs(argv) {
  const positional = []
  const flags = {}
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]
    if (token.startsWith("--")) {
      const key = token.slice(2)
      const next = argv[i + 1]
      if (next === undefined || next.startsWith("--")) flags[key] = true
      else {
        flags[key] = next
        i += 1
      }
    } else positional.push(token)
  }
  return { positional, flags }
}

function readState() {
  if (!existsSync(stateFile)) return {}
  try {
    return JSON.parse(readFileSync(stateFile, "utf8"))
  } catch {
    return {}
  }
}

function writeState(state) {
  mkdirSync(runDir, { recursive: true })
  writeFileSync(stateFile, JSON.stringify(state, null, 2))
}

function isAlive(pid) {
  if (!pid) return false
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}

function cmdline(pid) {
  try {
    return readFileSync(`/proc/${pid}/cmdline`, "utf8").replace(/\0/g, " ").trim()
  } catch {
    return ""
  }
}

function getFreePort() {
  return new Promise((resolvePort, reject) => {
    const server = createServer()
    server.once("error", reject)
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address()
      server.close(() => resolvePort(port))
    })
  })
}

function readBuildId() {
  const file = join(repoRoot, ".next", "BUILD_ID")
  return existsSync(file) ? readFileSync(file, "utf8").trim() : null
}

function newestSourceMtime() {
  let newest = 0
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".") || entry.name === "node_modules") continue
      const full = join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (/\.(ts|tsx|css|mjs|js|json)$/.test(entry.name)) {
        newest = Math.max(newest, statSync(full).mtimeMs)
      }
    }
  }
  for (const dir of ["app", "components", "lib"]) {
    const full = join(repoRoot, dir)
    if (existsSync(full)) walk(full)
  }
  for (const file of ["next.config.ts", "package.json"]) {
    const full = join(repoRoot, file)
    if (existsSync(full)) newest = Math.max(newest, statSync(full).mtimeMs)
  }
  return newest
}

async function httpStatus(url, timeoutMs = 5000) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) })
    await response.arrayBuffer()
    return { ok: response.ok, status: response.status, headers: response.headers }
  } catch {
    return { ok: false, status: 0, headers: new Headers() }
  }
}

async function launchApp({ port, build }) {
  if (build) {
    console.log("▸ next build")
    const buildResult = spawnSync(process.execPath, [nextBin, "build"], {
      cwd: repoRoot,
      stdio: "inherit",
    })
    if (buildResult.status !== 0) throw new ControlError("next build failed — fix the build before driving the app")
  }
  const buildId = readBuildId()
  if (!buildId) throw new ControlError(".next/BUILD_ID is missing — run without --no-build to build first")

  mkdirSync(runDir, { recursive: true })
  const logFd = openSync(appLog, "w")
  const child = spawn(
    process.execPath,
    [nextBin, "start", "-p", String(port), "-H", "127.0.0.1"],
    {
      cwd: repoRoot,
      stdio: ["ignore", logFd, logFd],
      detached: true,
      env: { ...process.env, NODE_ENV: "production" },
    },
  )
  closeSync(logFd)
  child.unref()

  let exited = false
  child.on("exit", () => {
    exited = true
  })

  const base = `http://127.0.0.1:${port}`
  const deadline = Date.now() + 45_000
  while (Date.now() < deadline) {
    if (exited) {
      throw new ControlError(`next start exited before becoming ready. Log: ${relative(repoRoot, appLog)}`)
    }
    const probe = await httpStatus(`${base}/robots.txt`)
    if (probe.ok) {
      console.log(`✓ app ready on ${base} (build ${buildId})`)
      return { pid: child.pid, port, base, buildId }
    }
    await delay(250)
  }
  child.kill("SIGTERM")
  throw new ControlError(`next start did not answer within 45s. Log: ${relative(repoRoot, appLog)}`)
}

async function stopApp(state) {
  const app = state.app
  if (!app) return
  if (isAlive(app.pid) && cmdline(app.pid).includes("next")) {
    process.kill(app.pid, "SIGTERM")
    const deadline = Date.now() + 5000
    while (Date.now() < deadline && isAlive(app.pid)) await delay(100)
    if (isAlive(app.pid)) process.kill(app.pid, "SIGKILL")
  }
  await httpStatus(`${app.base}/robots.txt`, 500)
}

function chromeBinary() {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean)
  for (const candidate of candidates) if (existsSync(candidate)) return candidate
  throw new ControlError("no Chrome/Chromium binary found — set CHROME_PATH")
}

async function chromeTarget(port) {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(2000) })
    const targets = await response.json()
    return targets.find((target) => target.type === "page" && target.webSocketDebuggerUrl) ?? null
  } catch {
    return null
  }
}

async function launchBrowser(state, { width = 1440, height = 900 } = {}) {
  if (state.browser && isAlive(state.browser.pid)) {
    return state.browser
  }
  const port = await getFreePort()
  const profile = join(runDir, "chrome-profile")
  mkdirSync(profile, { recursive: true })
  const logFd = openSync(chromeLog, "w")
  const child = spawn(
    chromeBinary(),
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--hide-scrollbars",
      `--window-size=${width},${height}`,
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${profile}`,
      "about:blank",
    ],
    { cwd: repoRoot, stdio: ["ignore", logFd, logFd], detached: true },
  )
  closeSync(logFd)
  child.unref()

  const deadline = Date.now() + 15_000
  while (Date.now() < deadline) {
    const target = await chromeTarget(port)
    if (target) {
      const browser = { pid: child.pid, port, width, height, profile }
      state.browser = browser
      writeState(state)
      return browser
    }
    await delay(200)
  }
  child.kill("SIGKILL")
  throw new ControlError("Chrome did not expose a debugging target within 15s")
}

async function stopBrowser(state) {
  const browser = state.browser
  if (!browser) return
  if (isAlive(browser.pid)) {
    process.kill(browser.pid, "SIGTERM")
    const deadline = Date.now() + 3000
    while (Date.now() < deadline && isAlive(browser.pid)) await delay(100)
    if (isAlive(browser.pid)) process.kill(browser.pid, "SIGKILL")
  }
  delete state.browser
}

async function connectPage(browser, viewport) {
  const target = await chromeTarget(browser.port)
  if (!target) throw new ControlError("no Chrome page target — run `browser close` then `browser open`")
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolveOpen, reject) => {
    ws.onopen = resolveOpen
    ws.onerror = () => reject(new ControlError("could not connect to Chrome DevTools"))
  })
  let seq = 0
  const pending = new Map()
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data)
    if (message.id && pending.has(message.id)) {
      const { resolveMessage, rejectMessage } = pending.get(message.id)
      pending.delete(message.id)
      if (message.error) rejectMessage(new ControlError(`${message.error.message}`))
      else resolveMessage(message.result)
    }
  }
  const send = (method, params = {}) =>
    new Promise((resolveMessage, rejectMessage) => {
      seq += 1
      pending.set(seq, { resolveMessage, rejectMessage })
      ws.send(JSON.stringify({ id: seq, method, params }))
    })
  if (viewport) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.width < 1024,
    })
  }
  return { send, close: () => ws.close() }
}

async function evaluate(page, expression) {
  const result = await page.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  })
  if (result.exceptionDetails) {
    const description = result.exceptionDetails.exception?.description ?? result.exceptionDetails.text
    throw new ControlError(`page script failed: ${description}`)
  }
  return result.result?.value
}

async function runInPage(page, fn, ...args) {
  const serialized = JSON.stringify(args)
  const source = `(${fn.toString()})(...${serialized})`
  return evaluate(page, source)
}

// Focus lives only for the lifetime of one CDP session (the emulated viewport is
// reset on disconnect), so read it in the same session as the action that moved it.
async function describeFocus(page) {
  return runInPage(page, () => {
    const element = document.activeElement
    if (!element || element === document.body) return "body"
    const label =
      element.getAttribute("aria-label") ??
      (element.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 60)
    return `${element.tagName.toLowerCase()}${label ? ` "${label}"` : ""}`
  })
}

async function requireBrowser(state) {
  if (!state.browser || !isAlive(state.browser.pid)) {
    throw new ControlError("browser is not running — run `browser open` first")
  }
  return state.browser
}

async function requireApp(state) {
  if (!state.app) throw new ControlError("app is not running — run `launch` first")
  if (!isAlive(state.app.pid)) throw new ControlError("app process is gone — run `doctor`, then `launch`")
  const probe = await httpStatus(`${state.app.base}/robots.txt`)
  if (!probe.ok) throw new ControlError(`app is not answering at ${state.app.base} — run \`doctor\``)
  return state.app
}

const commands = {
  async launch({ flags }) {
    const state = readState()
    if (state.app && isAlive(state.app.pid)) {
      await stopApp(state)
      delete state.app
      writeState(state)
    }
    const port = flags.port ? Number(flags.port) : await getFreePort()
    const app = await launchApp({ port, build: !flags["no-build"] })
    state.app = app
    writeState(state)
  },

  async doctor() {
    const state = readState()
    const problems = []
    const app = state.app
    if (!app) {
      console.log("✗ no launched instance in .verify/run/state.json — run `launch`")
      process.exitCode = 1
      return
    }
    if (!isAlive(app.pid)) problems.push(`app pid ${app.pid} is not running`)
    else if (!cmdline(app.pid).includes("next")) problems.push(`pid ${app.pid} is not a next process`)

    const root = await httpStatus(`${app.base}/`)
    if (root.status !== 200) problems.push(`GET / returned ${root.status}`)
    const robots = await httpStatus(`${app.base}/robots.txt`)
    if (robots.status !== 200) problems.push(`GET /robots.txt returned ${robots.status}`)

    const currentBuildId = readBuildId()
    if (!currentBuildId) problems.push(".next/BUILD_ID is missing")
    else if (currentBuildId !== app.buildId) {
      problems.push(`served build ${app.buildId} is stale (current ${currentBuildId}) — relaunch`)
    } else {
      const builtAt = statSync(join(repoRoot, ".next", "BUILD_ID")).mtimeMs
      if (newestSourceMtime() > builtAt) {
        problems.push("source files changed after the build — relaunch to rebuild")
      }
    }

    const browserNote = state.browser && isAlive(state.browser.pid)
      ? `browser pid ${state.browser.pid} on port ${state.browser.port}`
      : "browser not running"
    console.log(`url: ${app.base}`)
    console.log(`build: ${app.buildId}`)
    console.log(`browser: ${browserNote}`)
    if (problems.length) {
      for (const problem of problems) console.log(`✗ ${problem}`)
      process.exitCode = 1
    } else {
      console.log("✓ instance healthy")
    }
  },

  async stop() {
    const state = readState()
    await stopBrowser(state)
    await stopApp(state)
    delete state.app
    writeState(state)
    console.log("✓ stopped app and browser (evidence under .verify/evidence is untouched)")
  },

  async browser({ positional, flags }) {
    const sub = positional[0]
    const state = readState()

    if (sub === "close") {
      await stopBrowser(state)
      writeState(state)
      console.log("✓ browser closed")
      return
    }

    if (sub === "open") {
      const app = await requireApp(state)
      const browser = await launchBrowser(state, {
        width: flags.width ? Number(flags.width) : 1440,
        height: flags.height ? Number(flags.height) : 900,
      })
      state.viewport = { width: browser.width, height: browser.height }
      writeState(state)
      const page = await connectPage(browser, state.viewport)
      try {
        await page.send("Page.enable")
        await page.send("Runtime.enable")
        const path = typeof flags.path === "string" ? flags.path : "/"
        await page.send("Page.navigate", { url: `${app.base}${path}` })
        await waitForReady(page)
        console.log(`✓ opened ${app.base}${path} (${browser.width}×${browser.height})`)
      } finally {
        page.close()
      }
      return
    }

    const browser = await requireBrowser(state)
    const app = await requireApp(state)
    const page = await connectPage(browser, state.viewport)
    try {
      await page.send("Page.enable")
      await page.send("Runtime.enable")

      if (sub === "goto") {
        const path = String(flags.path ?? "/")
        await page.send("Page.navigate", { url: `${app.base}${path}` })
        await waitForReady(page)
        console.log(`✓ ${app.base}${path}`)
        return
      }

      if (sub === "resize") {
        const width = Number(flags.width ?? 390)
        const height = Number(flags.height ?? 844)
        state.viewport = { width, height }
        writeState(state)
        await page.send("Emulation.setDeviceMetricsOverride", {
          width,
          height,
          deviceScaleFactor: 1,
          mobile: width < 1024,
        })
        await delay(200)
        console.log(`✓ viewport ${width}×${height}`)
        return
      }

      if (sub === "click") {
        const result = await runInPage(
          page,
          (selector, text, role, name) => {
            const visible = (element) =>
              element instanceof HTMLElement &&
              element.offsetParent !== null &&
              !element.closest("[aria-hidden=true]")
            const accessibleName = (element) => {
              const ariaLabel = element.getAttribute("aria-label")
              if (ariaLabel) return ariaLabel.trim()
              const labelledBy = element.getAttribute("aria-labelledby")
              if (labelledBy) {
                const label = document.getElementById(labelledBy)
                if (label) return (label.textContent ?? "").trim()
              }
              return (element.textContent ?? "").replace(/\s+/g, " ").trim()
            }
            let candidates
            if (selector) candidates = Array.from(document.querySelectorAll(selector))
            else if (role) {
              const roleSelector = {
                button: "button, [role=button]",
                link: "a, [role=link]",
                tab: "[role=tab], button",
                dialog: "[role=dialog]",
              }[role]
              if (!roleSelector) return { error: `unsupported role: ${role}` }
              candidates = Array.from(document.querySelectorAll(roleSelector))
              if (name) candidates = candidates.filter((element) => accessibleName(element) === name)
            } else if (text) {
              candidates = Array.from(
                document.querySelectorAll("button, a, summary, [role=button], [role=link]"),
              ).filter((element) => (element.textContent ?? "").replace(/\s+/g, " ").includes(text))
            } else {
              return { error: "click needs --selector, --role/--name, or --text" }
            }
            const pick = candidates.find(visible)
            if (!pick) {
              if (candidates.length > 0) {
                return { error: `matched ${candidates.length} element(s) but none are visible (selector=${selector ?? ""} text=${text ?? ""} role=${role ?? ""} name=${name ?? ""})` }
              }
              return { error: `no element matched (selector=${selector ?? ""} text=${text ?? ""} role=${role ?? ""} name=${name ?? ""})` }
            }
            pick.focus?.()
            pick.click()
            return { clicked: pick.tagName.toLowerCase(), name: accessibleName(pick) }
          },
          flags.selector ?? null,
          flags.text ?? null,
          flags.role ?? null,
          flags.name ?? null,
        )
        if (result.error) throw new ControlError(result.error)
        await delay(150)
        console.log(`✓ clicked ${result.clicked} "${result.name}" — focus: ${await describeFocus(page)}`)
        return
      }

      if (sub === "fill") {
        const selector = flags.selector
        const value = String(flags.value ?? "")
        if (!selector) throw new ControlError("fill needs --selector")
        const result = await runInPage(
          page,
          (sel, nextValue) => {
            const element = document.querySelector(sel)
            if (!element) return { error: `no element matches ${sel}` }
            if (element instanceof HTMLSelectElement) {
              const option = Array.from(element.options).find(
                (candidate) => candidate.value === nextValue || candidate.text === nextValue,
              )
              if (!option) return { error: `no option "${nextValue}" in ${sel}` }
              element.value = option.value
            } else {
              const prototype = element instanceof HTMLTextAreaElement
                ? HTMLTextAreaElement.prototype
                : HTMLInputElement.prototype
              const setter = Object.getOwnPropertyDescriptor(prototype, "value").set
              element.focus()
              setter.call(element, nextValue)
            }
            element.dispatchEvent(new Event("input", { bubbles: true }))
            element.dispatchEvent(new Event("change", { bubbles: true }))
            return { filled: element.id || element.name || element.tagName.toLowerCase() }
          },
          selector,
          value,
        )
        if (result.error) throw new ControlError(result.error)
        await delay(100)
        console.log(`✓ filled ${result.filled} with "${value}"`)
        return
      }

      if (sub === "press") {
        const key = String(flags.key ?? "")
        if (!key) throw new ControlError("press needs --key")
        const map = {
          Escape: { code: "Escape", windowsVirtualKeyCode: 27, key: "Escape" },
          Enter: { code: "Enter", windowsVirtualKeyCode: 13, key: "Enter", text: "\r" },
          Tab: { code: "Tab", windowsVirtualKeyCode: 9, key: "Tab" },
          ArrowLeft: { code: "ArrowLeft", windowsVirtualKeyCode: 37, key: "ArrowLeft" },
          ArrowRight: { code: "ArrowRight", windowsVirtualKeyCode: 39, key: "ArrowRight" },
          ArrowDown: { code: "ArrowDown", windowsVirtualKeyCode: 40, key: "ArrowDown" },
          ArrowUp: { code: "ArrowUp", windowsVirtualKeyCode: 38, key: "ArrowUp" },
        }
        const spec = map[key]
        if (!spec) throw new ControlError(`unsupported key: ${key} (use ${Object.keys(map).join(", ")})`)
        await page.send("Input.dispatchKeyEvent", { type: "keyDown", ...spec })
        await page.send("Input.dispatchKeyEvent", { type: "keyUp", ...spec, text: undefined })
        await delay(150)
        console.log(`✓ pressed ${key} — focus: ${await describeFocus(page)}`)
        return
      }

      if (sub === "wait-for") {
        const selector = flags.selector
        if (!selector) throw new ControlError("wait-for needs --selector")
        const timeout = Number(flags.timeout ?? 5000)
        const deadline = Date.now() + timeout
        let found = false
        while (Date.now() < deadline && !found) {
          found = await runInPage(page, (sel) => Boolean(document.querySelector(sel)), selector)
          if (!found) await delay(150)
        }
        if (!found) throw new ControlError(`timed out after ${timeout}ms waiting for ${selector}`)
        console.log(`✓ found ${selector}`)
        return
      }

      if (sub === "eval") {
        const js = flags.js
        if (!js) throw new ControlError("eval needs --js")
        const value = await evaluate(page, String(js))
        console.log(typeof value === "string" ? value : JSON.stringify(value, null, 2))
        return
      }

      if (sub === "snapshot") {
        const outPath = flags.path ? resolve(repoRoot, String(flags.path)) : null
        if (!outPath) throw new ControlError("snapshot needs --path")
        const { nodes } = await page.send("Accessibility.getFullAXTree")
        const lines = []
        for (const node of nodes) {
          if (node.ignored) continue
          const role = node.role?.value
          const name = node.name?.value
          if (!role) continue
          if (["none", "generic", "InlineTextBox", "StaticText"].includes(role) && !name) continue
          const props = (node.properties ?? [])
            .filter((property) => !["focusable", "editable"].includes(property.name))
            .map((property) => `${property.name}=${JSON.stringify(property.value?.value)}`)
          lines.push(`${role}: ${JSON.stringify(name ?? "")}${props.length ? ` [${props.join(" ")}]` : ""}`)
        }
        mkdirSync(dirname(outPath), { recursive: true })
        writeFileSync(outPath, lines.join("\n") + "\n")
        console.log(`✓ aria snapshot → ${relative(repoRoot, outPath)} (${lines.length} nodes)`)
        return
      }

      if (sub === "screenshot") {
        const outPath = flags.path ? resolve(repoRoot, String(flags.path)) : null
        if (!outPath) throw new ControlError("screenshot needs --path")
        let clip
        if (flags["full-page"]) {
          const metrics = await page.send("Page.getLayoutMetrics")
          const size = metrics.cssContentSize ?? metrics.contentSize
          clip = { x: 0, y: 0, width: size.width, height: size.height, scale: 1 }
        }
        const shot = await page.send("Page.captureScreenshot", {
          format: "png",
          captureBeyondViewport: Boolean(clip),
          ...(clip ? { clip } : {}),
        })
        mkdirSync(dirname(outPath), { recursive: true })
        writeFileSync(outPath, Buffer.from(shot.data, "base64"))
        console.log(`✓ screenshot → ${relative(repoRoot, outPath)}`)
        return
      }

      throw new ControlError(`unknown browser subcommand: ${sub ?? ""}`)
    } finally {
      page.close()
    }
  },
}

async function waitForReady(page) {
  const deadline = Date.now() + 20_000
  while (Date.now() < deadline) {
    const state = await evaluate(page, "document.readyState")
    if (state === "complete") {
      await delay(200)
      return
    }
    await delay(150)
  }
  throw new ControlError("page did not finish loading within 20s")
}

const { positional, flags } = parseArgs(process.argv.slice(2))
const [command, ...rest] = positional
const handler = commands[command]
if (!handler) {
  console.error(`usage: control-mia.mjs <launch|doctor|stop|browser> [...]`)
  process.exitCode = 1
} else {
  Promise.resolve(handler({ positional: rest, flags })).catch((error) => {
    if (error instanceof ControlError) console.error(`✗ ${error.message}`)
    else console.error(error)
    process.exitCode = 1
  })
}
