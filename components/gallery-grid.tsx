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
  const [zoom, setZoom] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const zoomRef = useRef(false)

  useEffect(() => {
    zoomRef.current = zoom
  }, [zoom])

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
    const restoreFocus = () => {
      window.requestAnimationFrame(() => {
        const opener = openerRef.current
        if (opener && opener.isConnected) opener.focus()
        openerRef.current = null
      })
    }
    const doc = document as ViewTransitionDocument
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (doc.startViewTransition && !reduced) {
      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          setSelectedId(null)
          setZoom(false)
        })
      })
      transition.finished.then(restoreFocus, restoreFocus)
    } else {
      setSelectedId(null)
      setZoom(false)
      restoreFocus()
    }
  }, [])

  const step = useCallback(
    (direction: 1 | -1) => {
      if (selectedIndex < 0) return
      const nextIndex = (selectedIndex + direction + filtered.length) % filtered.length
      setZoom(false)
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
        if (zoomRef.current) {
          setZoom(false)
        } else {
          close()
        }
        return
      }
      if (event.key === "ArrowRight" && !zoomRef.current) {
        step(1)
        return
      }
      if (event.key === "ArrowLeft" && !zoomRef.current) {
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
                  setZoom(false)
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
          const showName = selectedId !== item.id
          return (
            <figure key={item.id} className="mb-6 break-inside-avoid">
              <button
                type="button"
                onClick={(event) => {
                  openerRef.current = event.currentTarget
                  withViewTransition(() => {
                    setSelectedId(item.id)
                    setZoom(false)
                  })
                }}
                className="group block w-full text-left"
                aria-label={`Otvori uvećanu fotografiju: ${item.title}`}
              >
                <div
                  className={`relative overflow-hidden bg-stone ${aspectClasses[item.size]}`}
                  style={showName ? morphStyle(`gallery-photo-${item.id}`) : undefined}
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
          className="fixed inset-0 z-[75] flex flex-col bg-graphite text-chalk"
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

          {zoom ? (
            <div
              className="relative flex-1 overflow-auto"
              style={morphStyle(`gallery-photo-${selected.id}`)}
            >
              <div className="relative h-[200%] w-[200%]">
                <Image
                  src={selected.image}
                  alt={selected.alt}
                  fill
                  sizes="200vw"
                  className="object-contain p-4 sm:p-8"
                  draggable={false}
                />
              </div>
            </div>
          ) : (
            <div className="relative flex-1" onClick={close}>
              <div
                className="absolute inset-0 p-4 sm:p-8"
                style={morphStyle(`gallery-photo-${selected.id}`)}
              >
                <Image
                  src={selected.image}
                  alt={selected.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  onClick={(event) => event.stopPropagation()}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-4 border-t border-chalk/15 px-5 py-3 sm:px-8">
            <button
              type="button"
              onClick={() => step(-1)}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-chalk transition-colors hover:text-brass"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              Prethodna
            </button>
            <button
              type="button"
              aria-pressed={zoom}
              onClick={() => setZoom((value) => !value)}
              className={`inline-flex min-h-11 items-center border px-4 text-sm font-semibold transition-colors ${
                zoom
                  ? "border-chalk bg-chalk text-graphite"
                  : "border-chalk/35 text-chalk hover:border-chalk"
              }`}
            >
              {zoom ? "Prikaži celu sliku" : "Detalj 2×"}
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-chalk transition-colors hover:text-brass"
            >
              Sledeća
              <ChevronRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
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
