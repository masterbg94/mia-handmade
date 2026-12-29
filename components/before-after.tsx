"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { MoveHorizontal } from "lucide-react"
import type { BeforeAfterPair } from "@/lib/site"

export function BeforeAfter({ pair }: { pair: BeforeAfterPair }) {
  const [position, setPosition] = useState(52)
  const dragging = useRef(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const value = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, value)))
  }

  return (
    <article className="group border border-line bg-cream p-4 sm:p-5">
      <div
        ref={containerRef}
        className="relative aspect-[4/3] w-full select-none overflow-hidden bg-sand sm:aspect-[16/11]"
        style={{ touchAction: "pan-y" }}
        onPointerDown={(event) => {
          dragging.current = true
          event.currentTarget.setPointerCapture(event.pointerId)
          updateFromClientX(event.clientX)
        }}
        onPointerMove={(event) => {
          if (dragging.current) updateFromClientX(event.clientX)
        }}
        onPointerUp={(event) => {
          dragging.current = false
          event.currentTarget.releasePointerCapture(event.pointerId)
        }}
        onPointerCancel={() => {
          dragging.current = false
        }}
      >
        <Image
          src={pair.after}
          alt={pair.altAfter}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="pointer-events-none object-cover"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={pair.before}
            alt={pair.altBefore}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <span className="absolute left-3 top-3 bg-coal/72 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-bone">
          Pre
        </span>
        <span className="absolute right-3 top-3 bg-coal/72 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-bone">
          Posle
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-bone shadow-[0_0_0_1px_rgba(26,23,20,0.18)]"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 inline-flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-bone/70 bg-oxblood text-bone shadow-lg">
            <MoveHorizontal className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-oxblood">
            {pair.category}
          </p>
          <h3 className="mt-1.5 font-display text-[1.6rem] leading-none tracking-[-0.02em]">
            {pair.title}
          </h3>
        </div>
        <label className="w-full sm:w-44">
          <span className="sr-only">
            Pomerite klizač za poređenje fotografija pre i posle: {pair.title}
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(position)}
            onChange={(event) => setPosition(Number(event.target.value))}
            className="h-1.5 w-full cursor-ew-resize accent-[#6e1e2a]"
          />
        </label>
      </div>
    </article>
  )
}
