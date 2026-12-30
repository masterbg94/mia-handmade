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
          <summary className="flex min-h-[3.75rem] items-start justify-between gap-4 py-5 text-left font-display text-[1.4rem] leading-snug tracking-[-0.01em] transition-colors sm:gap-6 sm:py-6 sm:text-[1.65rem]">
            <span className="pr-2">{item.question}</span>
            <span
              className="faq-icon mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-surface text-ink transition-colors group-open:border-thread group-open:bg-thread group-open:text-[#fff8ee] group-hover:border-thread"
              aria-hidden="true"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                <path
                  d="M8 2v12M2 8h12"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </summary>
          <div className="max-w-3xl pb-6 pr-10 text-[0.98rem] leading-relaxed text-muted">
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
    <section className="relative overflow-hidden border-b border-line bg-paper pb-12 pt-[calc(var(--header-h)+3rem)] sm:pb-16 sm:pt-[calc(var(--header-h)+4.5rem)]">
      <div
        aria-hidden="true"
        className="paper-dots pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9" data-reveal-group>
            <p className="pill">
              <span className="pill-dot" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,6.4vw,6rem)] leading-[0.93] tracking-[-0.02em]">
              {title}
            </h1>
            {intro ? (
              <p className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-muted sm:text-[1.08rem]">
                {intro}
              </p>
            ) : null}
            {children}
          </div>

          {meta && meta.length > 0 ? (
            <div className="lg:col-span-3">
              <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
                {meta.map((item) => (
                  <span key={item} className="pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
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
    <section className="on-thread bg-paper pb-14 pt-4 sm:pb-20 sm:pt-6">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-thread px-6 py-12 text-[#fff8ee] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-40 h-[34rem] w-[34rem] rounded-full border border-[#fff8ee]/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 top-10 h-[22rem] w-[22rem] rounded-full border border-dashed border-[#fff8ee]/20"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8" data-reveal>
              <p className="pill pill-dark">
                <span className="pill-dot" aria-hidden="true" />
                {eyebrow}
              </p>
              <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,5.4vw,5rem)] leading-[0.95] tracking-[-0.02em]">
                {title}
              </h2>
              <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-[#fff8ee]">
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
        </div>
      </div>
    </section>
  )
}
