import type { ReactNode } from "react"

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p className={`eyebrow inline-flex items-center gap-2.5 ${className}`}>
      <span aria-hidden="true" className="h-px w-4 bg-current" />
      {children}
    </p>
  )
}

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  intro?: string
  children?: ReactNode
}

export function PageHero({ eyebrow, title, intro, children }: PageHeroProps) {
  return (
    <section className="border-b border-line bg-chalk pb-10 pt-[calc(var(--header-h)+3rem)] sm:pb-12 sm:pt-[calc(var(--header-h)+3.5rem)]">
      <div className="wrap">
        <div className="max-w-4xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.8vw,5.5rem)] leading-[0.96] tracking-[-0.035em] [font-weight:560]">
            {title}
          </h1>
          {intro ? (
            <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted">
              {intro}
            </p>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  )
}
