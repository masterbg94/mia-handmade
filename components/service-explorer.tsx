"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Plus } from "lucide-react"
import { ServiceSketch } from "@/components/service-sketch"
import { services, type Service } from "@/lib/site"

function ServiceMedia({
  service,
  decorative = false,
}: {
  service: Service
  decorative?: boolean
}) {
  if (service.image) {
    return (
      <Image
        src={service.image}
        alt={decorative ? "" : service.imageAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 52vw"
        className="object-cover"
      />
    )
  }
  if (service.sketch) {
    return (
      <ServiceSketch
        variant={service.sketch}
        alt={decorative ? "" : service.imageAlt}
      />
    )
  }
  return null
}

export function ServiceExplorer() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [previousIndex, setPreviousIndex] = useState<number | null>(null)
  const [transitionKey, setTransitionKey] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(0)

  useEffect(() => {
    if (previousIndex === null) return
    const timer = window.setTimeout(() => setPreviousIndex(null), 540)
    return () => window.clearTimeout(timer)
  }, [previousIndex, transitionKey])

  const select = (index: number) => {
    if (index === activeIndex) return
    setPreviousIndex(activeIndex)
    setActiveIndex(index)
    setTransitionKey((value) => value + 1)
  }

  const activeService = services[activeIndex]
  const previousService = previousIndex !== null ? services[previousIndex] : null

  return (
    <div>
      <div className="hidden lg:grid lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="border-t border-line" role="group" aria-label="Usluge">
            {services.map((service, index) => {
              const active = index === activeIndex
              return (
                <article
                  key={service.slug}
                  onMouseEnter={() => select(index)}
                  onFocusCapture={() => select(index)}
                  className={`border-b border-l-2 border-b-line pl-4 transition-colors ${
                    active ? "border-l-baize" : "border-l-transparent"
                  }`}
                >
                  <div className="py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                      <h3
                        className={`font-display text-[1.85rem] leading-[1.05] tracking-[-0.02em] [font-weight:540] transition-colors ${
                          active ? "text-baize" : "text-graphite"
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="flex items-center gap-2 text-sm">
                        <span className="label text-muted">Rok</span>
                        <span className="font-mono text-[0.85rem] text-baize">
                          {service.timeframe}
                        </span>
                      </p>
                    </div>
                    <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-muted">
                      {service.short}
                    </p>
                    <Link
                      href={`/usluge#${service.slug}`}
                      className="text-link mt-3 text-graphite"
                    >
                      Detalji usluge
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone" aria-hidden="true">
              {previousService ? (
                <div key={`prev-${previousIndex}`} className="absolute inset-0">
                  <ServiceMedia service={previousService} decorative />
                </div>
              ) : null}
              <div
                key={`${activeService.slug}-${transitionKey}`}
                className={`absolute inset-0 ${previousIndex !== null ? "service-wipe-layer" : ""}`}
              >
                <ServiceMedia service={activeService} decorative />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line lg:hidden">
        {services.map((service, index) => {
          const open = mobileOpen === index
          return (
            <div key={service.slug} className="border-b border-line">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`service-panel-${service.slug}`}
                onClick={() => setMobileOpen(open ? -1 : index)}
                className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span className="font-display text-[1.55rem] leading-tight text-graphite [font-weight:540]">
                  {service.title}
                </span>
                <span className="flex shrink-0 items-center gap-3">
                  <span className="font-mono text-xs text-baize">{service.timeframe}</span>
                  <Plus
                    className={`h-4 w-4 text-graphite transition-transform duration-200 ${
                      open ? "rotate-45" : ""
                    }`}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </span>
              </button>
              <div
                id={`service-panel-${service.slug}`}
                hidden={!open}
                className="pb-6"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                  <ServiceMedia service={service} />
                </div>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
                  {service.short}
                </p>
                <Link
                  href={`/usluge#${service.slug}`}
                  className="text-link mt-4 text-graphite"
                >
                  Detalji usluge
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
