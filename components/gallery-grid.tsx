"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { galleryCategories, galleryItems, type GalleryCategory } from "@/lib/site"

const sizeClasses = {
  portrait: "col-span-2 row-span-2 sm:col-span-1",
  landscape: "col-span-2 row-span-1",
  square: "col-span-2 row-span-1 sm:col-span-1",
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

  const selectedIndex = selected ? filtered.findIndex((item) => item.id === selected.id) : -1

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
      const active = document.activeElement as HTMLElement | null
      const inside = active ? dialogRef.current?.contains(active) : false
      if (event.shiftKey && (!inside || active === first)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (!inside || active === last)) {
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
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtriraj radove po kategoriji">
        {galleryCategories.map((category) => {
          const isActive = active === category.id
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setActive(category.id)
                setSelectedId(null)
              }}
              className={`min-h-11 border px-4 font-mono text-[0.65rem] uppercase tracking-[0.12em] transition-colors ${
                isActive
                  ? "border-oxblood bg-oxblood text-bone"
                  : "border-line bg-cream text-muted hover:border-oxblood hover:text-oxblood"
              }`}
            >
              {category.label}
            </button>
          )
        })}
      </div>

      <div className="mt-8 grid auto-rows-[13rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[15rem] lg:grid-cols-4 lg:auto-rows-[15.5rem]">
        {filtered.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={(event) => {
              openerRef.current = event.currentTarget
              setSelectedId(item.id)
            }}
            className={`group relative block overflow-hidden bg-sand text-left ${sizeClasses[item.size]}`}
            aria-label={`Otvori uvećanu fotografiju: ${item.title}`}
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              loading={index < 4 ? "eager" : undefined}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-coal/78 via-coal/10 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-bone sm:p-5">
              <span>
                <span className="block font-mono text-[0.6rem] uppercase tracking-[0.14em] text-bone/65">
                  {galleryCategories.find((c) => c.id === item.category)?.label}
                </span>
                <span className="mt-1.5 block font-display text-[1.15rem] leading-tight tracking-[-0.01em] sm:text-[1.3rem]">
                  {item.title}
                </span>
              </span>
              <span className="font-mono text-[0.6rem] tracking-[0.12em] text-bone/55">
                {String(index + 1).padStart(2, "0")}
              </span>
            </span>
          </button>
        ))}
      </div>

      {selected ? (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[75] flex flex-col bg-coal/95 text-bone backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={(event) => {
            if (event.target === event.currentTarget) close()
          }}
        >
          <div className="flex items-center justify-between gap-4 border-b border-bone/12 px-5 py-4 sm:px-8">
            <div>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-brass">
                {galleryCategories.find((c) => c.id === selected.category)?.label}
              </p>
              <p className="mt-1 font-display text-lg leading-tight sm:text-xl">
                {selected.title}
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-bone/25 text-bone transition-colors hover:bg-bone hover:text-ink"
              aria-label="Zatvori uvećanu fotografiju"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex-1" onClick={close}>
            <Image
              src={selected.image}
              alt={selected.alt}
              fill
              sizes="100vw"
              className="object-contain p-4 sm:p-8"
              onClick={(event) => event.stopPropagation()}
            />
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-bone/12 px-5 py-4 sm:px-8">
            <button
              type="button"
              onClick={() => step(-1)}
              className="inline-flex min-h-11 items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-bone/75 transition-colors hover:text-bone"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Prethodna
            </button>
            <p className="font-mono text-[0.62rem] tracking-[0.14em] text-bone/55">
              {String(selectedIndex + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => step(1)}
              className="inline-flex min-h-11 items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-bone/75 transition-colors hover:text-bone"
            >
              Sledeća
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
