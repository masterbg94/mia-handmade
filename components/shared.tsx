import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"

type FaqAccordionProps = {
  items: { question: string; answer: string }[]
  openFirst?: boolean
  className?: string
}

export function FaqAccordion({
  items,
  openFirst = false,
  className = "",
}: FaqAccordionProps) {
  return (
    <div className={`border-t border-line ${className}`}>
      {items.map((item, index) => (
        <details
          key={item.question}
          className="faq-item group border-b border-line"
          open={openFirst && index === 0}
        >
          <summary className="flex items-start justify-between gap-4 py-4 text-left font-display text-[1.3rem] leading-snug tracking-[-0.01em] transition-colors sm:gap-6 sm:py-5 sm:text-[1.5rem]">
            <span>{item.question}</span>
            <span
              className="faq-icon mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink"
              aria-hidden="true"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                <path
                  d="M8 2v12M2 8h12"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </summary>
          <div className="max-w-3xl pb-5 pr-10 text-[0.95rem] leading-relaxed text-muted sm:pb-6">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  )
}

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  intro?: string
  meta?: string[]
  children?: ReactNode
}

export function PageHero({ eyebrow, title, intro, meta, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-bone pb-10 pt-[calc(var(--header-h)+2.5rem)] sm:pb-18 sm:pt-[calc(var(--header-h)+5.5rem)]">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9" data-reveal-group>
            <p className="eyebrow flex items-center gap-3 text-oxblood">
              <span className="inline-block h-px w-8 bg-rosewood" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="mt-5 max-w-5xl font-display text-[clamp(2.7rem,6.3vw,5.9rem)] leading-[0.94] tracking-[-0.035em]">
              {title}
            </h1>
            {intro ? (
              <p className="mt-7 max-w-2xl text-[1.02rem] leading-relaxed text-muted sm:text-[1.08rem]">
                {intro}
              </p>
            ) : null}
            {children}
          </div>

          {meta && meta.length > 0 ? (
            <div className="lg:col-span-3">
              <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 label uppercase tracking-[0.13em] text-muted lg:flex-col">
                {meta.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-24 hidden select-none font-display text-[19rem] leading-none text-oxblood/[0.045] lg:block"
      >
        M
      </div>
    </section>
  )
}

export function CtaBand({
  eyebrow = "Sledeći korak",
  title = "Vaš komad počinje razgovorom.",
  description = "Recite nam šta vam treba i za kada. Predložićemo termin, okvirni rok i sledeći korak — bez obaveze.",
}: {
  eyebrow?: string
  title?: string
  description?: string
}) {
  return (
    <section className="dark-section relative overflow-hidden bg-oxblood text-bone">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-40 h-[34rem] w-[34rem] rounded-full border border-bone/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-10 h-[22rem] w-[22rem] rounded-full border border-dashed border-bone/15"
      />

      <div className="wrap relative grid gap-6 py-12 sm:gap-10 sm:py-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8" data-reveal>
          <p className="eyebrow flex items-center gap-3 text-bone/70">
            <span className="inline-block h-px w-8 bg-bone/50" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,5.4vw,5rem)] leading-[0.96] tracking-[-0.03em]">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-bone/75 sm:mt-6">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
          <Link href="/kontakt" className="btn btn-light w-full">
            Zakažite termin
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </Link>
          <a
            href="https://wa.me/381641220286?text=Zdravo!%20Zanima%20me%20termin%20u%20Mia%20handmade%20ateljeu."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost-light w-full"
          >
            Pišite na WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
