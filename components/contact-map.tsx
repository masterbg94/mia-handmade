"use client"

import { useEffect, useState } from "react"
import { MapPin } from "lucide-react"
import { siteConfig } from "@/lib/site"

export function ContactMap() {
  const [available, setAvailable] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let cancelled = false

    fetch(siteConfig.googleMapsEmbedUrl, {
      mode: "no-cors",
      cache: "force-cache",
    })
      .then(() => {
        if (!cancelled) setAvailable(true)
      })
      .catch(() => {})

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-linen sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[30rem]">
      {available ? (
        <iframe
          title="Lokacija ateljea Mia handmade na Google mapama"
          src={siteConfig.googleMapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoaded(true)}
          aria-hidden={!loaded}
          style={{ filter: "saturate(0.85) contrast(1.02)" }}
          className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 lg:pointer-events-auto ${
            loaded ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />
      ) : null}
      {!loaded ? (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linen px-6 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface text-thread shadow-soft">
            <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <span className="font-display text-3xl italic leading-tight text-ink">
            Ugrinovci, po dogovoru.
          </span>
          <span className="pill">Mapa · Ugrinovci</span>
        </div>
      ) : null}
    </div>
  )
}
