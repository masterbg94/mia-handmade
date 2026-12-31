"use client"

import { useMemo, useState } from "react"
import { FaqAccordion } from "@/components/faq-accordion"
import { whatsappHref } from "@/lib/site"
import type { Faq } from "@/lib/site"

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/č|ć/g, "c")
    .replace(/š/g, "s")
    .replace(/ž/g, "z")
    .replace(/đ/g, "d")
}

export function FaqSearch({ faqs }: { faqs: Faq[] }) {
  const [query, setQuery] = useState("")
  const normalizedQuery = normalize(query.trim())

  const filtered = useMemo(() => {
    if (!normalizedQuery) return faqs
    return faqs.filter((item) =>
      normalize(`${item.question} ${item.answer}`).includes(normalizedQuery),
    )
  }, [faqs, normalizedQuery])

  const hasQuery = normalizedQuery.length > 0

  return (
    <div>
      <div className="max-w-md">
        <label htmlFor="faq-search" className="label text-muted">
          Pretraži pitanja
        </label>
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="npr. rok, tkanina, cena"
          className="input mt-2"
        />
        <span className="sr-only" aria-live="polite">
          {hasQuery ? `Pronađeno pitanja: ${filtered.length}` : ""}
        </span>
      </div>

      {filtered.length > 0 ? (
        <FaqAccordion
          key={normalizedQuery || "all"}
          items={filtered}
          openFirst={!hasQuery}
          openAll={hasQuery}
          className="mt-6"
        />
      ) : (
        <div className="mt-6 border-t border-line py-8">
          <p className="max-w-lg text-[1rem] leading-relaxed text-muted">
            To pitanje nije na listi — pitajte nas direktno.
          </p>
          <a
            href={whatsappHref(`Zdravo! Imam pitanje: ${query.trim()}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-4"
          >
            Piši na WhatsApp
          </a>
        </div>
      )}
    </div>
  )
}
