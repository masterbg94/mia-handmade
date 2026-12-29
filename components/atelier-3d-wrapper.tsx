"use client"

import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import { Rotate3d } from "lucide-react"
import { atelierHotspots } from "@/lib/site"

function Poster({ note }: { note?: string }) {
  return (
    <div className="absolute inset-0">
      <Image
        src="/images/about-cutting.jpg"
        alt="Rad u ateljeu Mia handmade"
        fill
        sizes="(max-width: 1024px) 100vw, 58vw"
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1c1916] via-[#1c1916]/20 to-transparent" />
      {note ? (
        <p className="absolute bottom-5 left-5 right-20 max-w-xs font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.13em] text-bone/70 sm:right-5">
          {note}
        </p>
      ) : null}
    </div>
  )
}

const AtelierScene = dynamic(
  () => import("@/components/atelier-3d-scene").then((mod) => mod.AtelierScene),
  {
    ssr: false,
    loading: () => <Poster note="Učitavanje 3D scene…" />,
  },
)

export function Atelier3DWrapper({ className = "" }: { className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const [canRender, setCanRender] = useState(false)
  const [inView, setInView] = useState(false)
  const [active, setActive] = useState<string>(atelierHotspots[0].id)

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sizeQuery = window.matchMedia("(min-width: 768px)")

    const detect = () => {
      if (motionQuery.matches || !sizeQuery.matches) {
        setCanRender(false)
        return
      }
      try {
        const canvas = document.createElement("canvas")
        const gl =
          canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl")
        setCanRender(Boolean(gl))
      } catch {
        setCanRender(false)
      }
    }

    detect()
    motionQuery.addEventListener("change", detect)
    sizeQuery.addEventListener("change", detect)
    return () => {
      motionQuery.removeEventListener("change", detect)
      sizeQuery.removeEventListener("change", detect)
    }
  }, [])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false)
      },
      { rootMargin: "180px 0px" },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const activeHotspot =
    atelierHotspots.find((item) => item.id === active) ?? atelierHotspots[0]
  const showScene = canRender && inView

  return (
    <div className={`grid border border-bone/12 lg:grid-cols-12 ${className}`}>
      <div
        ref={stageRef}
        className="relative min-h-[29rem] overflow-hidden bg-[#211c18] lg:col-span-7 lg:min-h-[38rem]"
      >
        {showScene ? (
          <>
            <AtelierScene active={active} onSelect={setActive} />
            <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 border border-bone/20 bg-coal/55 px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-bone/80 backdrop-blur-sm">
              <Rotate3d className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              Povucite da rotirate
            </div>
          </>
        ) : (
          <Poster
            note={
              canRender
                ? "3D prikaz se priprema…"
                : "3D prikaz je dostupan na većem ekranu ili uz uključene animacije."
            }
          />
        )}
      </div>

      <div className="flex flex-col justify-between border-t border-bone/12 bg-[#211c18] p-6 text-bone sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
        <div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.15em] text-brass">
            Detalji iz ateljea
          </p>
          <h3
            className="mt-4 font-display text-[clamp(1.9rem,3vw,2.8rem)] leading-[1.02] tracking-[-0.02em]"
            aria-live="polite"
          >
            {activeHotspot.title}
          </h3>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-bone/70">
            {activeHotspot.text}
          </p>
        </div>

        <div className="mt-8">
          <div className="flex flex-col" role="group" aria-label="Tačke priče u 3D prikazu">
            {atelierHotspots.map((item, index) => {
              const isActive = item.id === activeHotspot.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(item.id)}
                  className={`flex min-h-[3.25rem] items-center justify-between border-t border-bone/12 text-left transition-colors last:border-b ${
                    isActive ? "text-bone" : "text-bone/55 hover:text-bone"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-brass" : "bg-bone/25"}`}
                      aria-hidden="true"
                    />
                    <span className="font-display text-[1.3rem] leading-none">
                      {item.label}
                    </span>
                  </span>
                  <span className="font-mono text-[0.6rem] tracking-[0.12em] text-bone/55">
                    0{index + 1}
                  </span>
                </button>
              )
            })}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-bone/60">
            Model je stilizovani prikaz krojačke lutke i toka tkanine — ne predstavlja
            konkretan komad iz ponude.
          </p>
        </div>
      </div>
    </div>
  )
}
