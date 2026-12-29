"use client"

import { useState } from "react"
import Image from "next/image"
import { materials } from "@/lib/site"

export function FabricSwatches({ className = "" }: { className?: string }) {
  const [active, setActive] = useState(0)
  const material = materials[active]

  return (
    <div className={`grid gap-6 lg:grid-cols-12 lg:items-stretch ${className}`}>
      <div className="relative min-h-[18rem] overflow-hidden bg-sand sm:min-h-[22rem] lg:col-span-7 lg:min-h-[32rem]">
        {materials.map((item, index) => (
          <Image
            key={item.name}
            src={item.image}
            alt={index === active ? item.alt : ""}
            aria-hidden={index !== active}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className={`object-cover transition-all duration-700 ease-out ${
              index === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-coal/55 via-transparent to-transparent" />
        <div
          className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-bone"
          aria-live="polite"
        >
          <div>
            <p className="label uppercase tracking-[0.15em] text-bone/70">
              Materijal
            </p>
            <p className="mt-2 font-display text-[2.2rem] leading-none tracking-[-0.02em]">
              {material.name}
            </p>
          </div>
          <span
            className="hidden h-10 w-10 shrink-0 rounded-full border border-bone/50 sm:block"
            style={{ backgroundColor: material.color }}
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between border border-line bg-cream p-5 sm:p-8 lg:col-span-5">
        <div>
          <p className="eyebrow text-oxblood">Izbor materijala</p>
          <h3 className="mt-4 font-display text-[clamp(1.8rem,2.8vw,2.6rem)] leading-[1.03] tracking-[-0.02em]">
            Tkanina menja sve.
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Boja, težina i pad materijala određuju kako komad stoji i kako se oseća.
            Zato tkaninu birate na konsultaciji, uz uzorke i naš savet.
          </p>

          <div
            className="mt-6 grid grid-cols-2 border-b border-line sm:mt-7 sm:flex sm:flex-col"
            role="group"
            aria-label="Izaberite materijal"
          >
            {materials.map((item, index) => {
              const isActive = index === active
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="active-material-description"
                  onClick={() => setActive(index)}
                  className={`flex min-h-[3.25rem] items-center gap-3 border-t border-line py-3 pr-3 text-left transition-colors sm:min-h-[3.4rem] sm:pr-0 ${
                    isActive ? "text-oxblood" : "text-ink/65 hover:text-ink"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-ink/15"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span className="font-display text-[1.15rem] leading-none sm:text-[1.35rem]">
                      {item.name}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <p
          id="active-material-description"
          className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-muted"
          aria-live="polite"
        >
          {material.description}
        </p>
      </div>
    </div>
  )
}
