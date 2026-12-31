"use client"

import { useMemo, useState, useSyncExternalStore } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { siteConfig, whatsappHref } from "@/lib/site"

const STORAGE_KEY = "mia-prep"
const EMPTY = "[]"
let memoryValue: string | null = null

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener("mia-prep-change", callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener("mia-prep-change", callback)
  }
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY
  } catch {
    return memoryValue ?? EMPTY
  }
}

function getServerSnapshot() {
  return EMPTY
}

function writeSnapshot(value: string) {
  memoryValue = value
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Storage can be blocked; the memory fallback keeps the checklist usable.
  }
  window.dispatchEvent(new Event("mia-prep-change"))
}

export function PreparationChecklist({ items }: { items: string[] }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const [copied, setCopied] = useState(false)

  const checked = useMemo(() => {
    try {
      const parsed: unknown = JSON.parse(snapshot)
      if (!Array.isArray(parsed)) return new Set<number>()
      return new Set(
        parsed.filter(
          (value): value is number =>
            typeof value === "number" &&
            Number.isInteger(value) &&
            value >= 0 &&
            value < items.length,
        ),
      )
    } catch {
      return new Set<number>()
    }
  }, [snapshot, items.length])

  const checkedItems = items.filter((_, index) => checked.has(index))
  const message =
    checkedItems.length > 0
      ? `Zdravo! Želim da zakažem termin. Već imam spremno: ${checkedItems.join(", ")}. Ostalo želim da dogovorim sa vama.`
      : siteConfig.defaultWhatsAppMessage

  const toggle = (index: number) => {
    const next = new Set(checked)
    if (next.has(index)) next.delete(index)
    else next.add(index)
    writeSnapshot(JSON.stringify(Array.from(next)))
  }

  const copyList = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div>
      <ul className="border-t border-line">
        {items.map((item, index) => {
          const id = `prep-${index}`
          return (
            <li key={item} className="border-b border-line">
              <label
                htmlFor={id}
                className="flex min-h-11 cursor-pointer items-start gap-3 py-3 text-[0.98rem] leading-relaxed text-graphite"
              >
                <input
                  id={id}
                  type="checkbox"
                  checked={checked.has(index)}
                  onChange={() => toggle(index)}
                  className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-baize"
                />
                <span>{item}</span>
              </label>
            </li>
          )
        })}
      </ul>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <a
          href={whatsappHref(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          Pošalji spisak na WhatsApp
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </a>
        <button type="button" onClick={copyList} className="btn btn-outline">
          {copied ? (
            <Check className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          )}
          {copied ? "Kopirano" : "Kopiraj spisak"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "Spisak je kopiran." : ""}
        </span>
      </div>
    </div>
  )
}
