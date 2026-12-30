"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { flushSync } from "react-dom"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { galleryCategories, galleryItems, type GalleryCategory } from "@/lib/site"
import type { CSSProperties } from "react"

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> }
}

const aspectClasses = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
}

const filterCategories = galleryCategories.filter(
  (category) =>
    category.id === "sve" ||
    galleryItems.filter((item) => item.category === category.id).length >= 3,
)

function withViewTransition(update: () => void) {
  if (typeof document === "undefined") {
    update()
    return
  }
  const doc = document as ViewTransitionDocument
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (!doc.startViewTransition || reduced) {
    update()
    return
  }
  doc.startViewTransition(() => {
    flushSync(update)
  })
}

function morphStyle(name: string): CSSProperties {
  return { viewTransitionName: name } as CSSProperties
}

export function GalleryGrid() {
  const [active, setActive] = useState<GalleryCategory>("sve")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const filtered = useMemo(
    () =>
      active === "sve"
        ? galleryItems
        : galleryItems.filter((item) => item.category === active),
    [active],
  )

  const selected = selectedId
    ? filtered.find((item) => item.id === selectedId) ?? null
    : null

  const selectedIndex = selected
    ? filtered.findIndex((item) => item.id === selected.id)
    : -1

  const close = useCallback(() => {
    setSelectedId(null)
    window.requestAnimationFrame(() => {
      const opener = openerRef.current
      if (opener && opener.isConnected) opener.focus()
      openerRef.current = null
    })
  }, [])

  const step = useCallback(
    (direction: 1 | -1) => {
      if (selectedIndex < 0) return
      const nextIndex = (selectedIndex + direction + filtered.length) % filtered.length
      setSelectedId(filtered[nextIndex].id)
    },
    [filtered, selectedIndex],
  )

  useEffect(() => {
    if (!selectedId) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close()
        return
      }
      if (event.key === "ArrowRight") {
        step(1)
        return
      }
      if (event.key === "ArrowLeft") {
        step(-1)
        return
      }
      if (event.key !== "Tab") return
      const buttons = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>("button:not([disabled])") ?? [],
      )
      if (buttons.length === 0) return
      const first = buttons[0]
      const last = buttons[buttons.length - 1]
      const activeElement = document.activeElement as HTMLElement | null
      const inside = activeElement ? dialogRef.current?.contains(activeElement) : false
      if (event.shiftKey && (!inside || activeElement === first)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (!inside || activeElement === last)) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [selectedId, close, step])

  return (
    <>
      <div
        className="flex flex-wrap items-center gap-x-6 border-b border-line"
        role="group"
        aria-label="Filtriraj radove po kategoriji"
      >
        {filterCategories.map((category) => {
          const isActive = active === category.id
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                withViewTransition(() => {
                  setActive(category.id)
                  setSelectedId(null)
                })
              }}
              className={`relative -mb-px min-h-11 pb-3 text-sm font-semibold transition-colors ${
                isActive ? "text-graphite" : "text-muted hover:text-graphite"
              }`}
            >
              {category.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-baize transition-transform duration-200 ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          )
        })}
      </div>

      <div className="mt-6 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {filtered.map((item, index) => {
          const categoryLabel = galleryCategories.find(
            (category) => category.id === item.category,
          )?.label
          return (
            <figure key={item.id} className="mb-6 break-inside-avoid">
              <button
                type="button"
                onClick={(event) => {
                  openerRef.current = event.currentTarget
                  setSelectedId(item.id)
                }}
                className="group block w-full text-left"
                aria-label={`Otvori uvećanu fotografiju: ${item.title}`}
              >
                <div
                  className={`relative overflow-hidden bg-stone ${aspectClasses[item.size]}`}
                  style={morphStyle(`gallery-photo-${item.id}`)}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    loading={index < 3 ? "eager" : undefined}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <span className="mt-3 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                  {categoryLabel}
                </span>
                <span className="mt-1 block font-display text-[1.25rem] leading-tight text-graphite transition-colors group-hover:text-baize [font-weight:540]">
                  {item.title}
                </span>
              </button>
            </figure>
          )
        })}
      </div>

      {selected ? (
        <div
          ref={dialogRef}
          className="gallery-lightbox fixed inset-0 z-[75] flex flex-col bg-graphite text-chalk"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div className="flex items-center justify-between gap-4 border-b border-chalk/15 px-5 py-4 sm:px-8">
            <div>
              <p className="label uppercase tracking-[0.12em] text-brass">
                {galleryCategories.find((category) => category.id === selected.category)?.label}
              </p>
              <p className="mt-1 font-display text-lg leading-tight [font-weight:540] sm:text-xl">
                {selected.title}
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-chalk/30 text-chalk transition-colors hover:bg-chalk hover:text-graphite"
              aria-label="Zatvori uvećanu fotografiju"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex-1 overflow-hidden">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Prethodna fotografija"
              className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-chalk/30 bg-graphite text-chalk transition-colors hover:bg-chalk hover:text-graphite sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>

            <div className="absolute inset-0 p-4 sm:p-8" onClick={close}>
              <div
                key={selected.id}
                className="gallery-lightbox-media relative h-full w-full"
                onClick={(event) => event.stopPropagation()}
              >
                <Image
                  src={selected.image}
                  alt={selected.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  draggable={false}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Sledeća fotografija"
              className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-chalk/30 bg-graphite text-chalk transition-colors hover:bg-chalk hover:text-graphite sm:right-6"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>

            <p className="sr-only" aria-live="polite">
              Slika {selectedIndex + 1} od {filtered.length}
            </p>
          </div>
        </div>
      ) : null}
    </>
  )
}
