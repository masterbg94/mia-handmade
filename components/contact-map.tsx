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
    <div className="relative aspect-[4/3] overflow-hidden border border-line bg-sand sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[28rem]">
      {available ? (
        <iframe
          title="Lokacija ateljea Mia handmade na Google mapama"
          src={siteConfig.googleMapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoaded(true)}
          aria-hidden={!loaded}
          className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 lg:pointer-events-auto ${
            loaded ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />
      ) : null}
      {!loaded ? (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
          <MapPin
            className="h-5 w-5 text-oxblood"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="font-display text-2xl italic leading-tight text-ink/80">
            Ugrinovci, po dogovoru.
          </span>
          <span className="label text-ink/75">Google mapa</span>
        </div>
      ) : null}
    </div>
  )
}
