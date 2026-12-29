import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { CtaBand, PageHero } from "@/components/shared"
import { processDeliverables, processSteps, timeframes } from "@/lib/site"
import { RevealObserver } from "@/components/reveal-observer"

export const metadata: Metadata = {
  title: "Proces izrade",
  description:
    "Kako radimo u Mia handmade: konsultacija, mere i dizajn, krojenje i šivenje, probe i korekcije, završna obrada. Znate svaki korak unapred.",
  alternates: { canonical: "/proces" },
}

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Proces"
        title={
          <>
            Od prve ideje
            <br />
            do <em className="font-light italic text-oxblood">poslednjeg šava.</em>
          </>
        }
        intro="Dobar komad nije sreća — to je red rada. Zato svaki projekat prolazi istih pet koraka, uz jasne dogovore o roku, probama i ceni."
        meta={["5 koraka", "2–3 probe", "Jasan dogovor"]}
      />

      <section className="section bg-bone">
        <div className="wrap">
          <div className="flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="eyebrow text-oxblood">Tok izrade</p>
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted">
              Od konsultacije do preuzimanja
            </p>
          </div>

          <div className="mt-4">
            {processSteps.map((step) => (
              <article
                key={step.number}
                className="grid gap-6 border-b border-line py-10 sm:py-12 lg:grid-cols-12 lg:gap-10"
                data-reveal
              >
                <div className="lg:col-span-3">
                  <span className="font-mono text-[0.7rem] tracking-[0.16em] text-oxblood">
                    Korak {step.number}
                  </span>
                  <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.9rem)] leading-[1] tracking-[-0.025em]">
                    {step.title}
                  </h2>
                </div>

                <div className={`lg:col-span-5 ${step.image ? "" : "lg:col-span-6 lg:col-start-4"}`}>
                  <p className="text-[1rem] leading-relaxed text-muted">{step.description}</p>
                  <p className="mt-4 font-display text-[1.25rem] italic leading-snug text-ink/80">
                    {step.short}
                  </p>
                </div>

                {step.image ? (
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand lg:col-span-4">
                    <Image
                      src={step.image}
                      alt={step.imageAlt ?? step.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 30vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-section bg-coal text-bone">
        <div className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow flex items-center gap-3 text-brass">
              <span className="inline-block h-px w-8 bg-brass" aria-hidden="true" />
              Priprema
            </p>
            <h2 className="section-title mt-5">
              Šta doneti
              <br />
              na prvi termin?
            </h2>
            <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-bone/65">
              Ne morate ništa da spremate savršeno. Dovoljno je da donesete ono što
              već imate — ostalo rešavamo zajedno na konsultaciji.
            </p>
            <div className="mt-8">
              <Image
                src="/images/atelier-tools.jpg"
                alt="Krojački pribor i tkanina na radnom stolu"
                width={640}
                height={420}
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <ol className="border-t border-bone/12">
              {processDeliverables.map((item, index) => (
                <li
                  key={item}
                  className="flex items-start gap-5 border-b border-bone/12 py-5 text-[1rem] leading-relaxed text-bone/82"
                >
                  <span className="mt-0.5 font-mono text-[0.64rem] tracking-[0.14em] text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/kontakt" className="btn btn-light">
                Zakažite prvi termin
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
              <Link href="/faq" className="btn btn-ghost-light">
                Česta pitanja
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-bone">
        <div className="wrap">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow flex items-center gap-3 text-oxblood">
              <span className="inline-block h-px w-8 bg-oxblood" aria-hidden="true" />
              Okvirni rokovi
            </p>
            <h2 className="section-title mt-5">Koliko traje izrada?</h2>
            <p className="mt-6 text-[0.98rem] leading-relaxed text-muted">
              Rokeni zavise od modela, dostupnosti tkanine i broja proba. Ovo su
              polazne procene — tačan datum potvrđujemo na konsultaciji.
            </p>
          </div>

          <div className="mt-12 grid gap-px border-t border-line sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {timeframes.map((item) => (
              <div
                key={item.label}
                className="border-b border-line py-7 sm:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0 lg:pr-6"
              >
                <h3 className="min-h-[2.6rem] font-display text-[1.3rem] leading-tight">
                  {item.label}
                </h3>
                <p className="mt-4 font-mono text-[1.05rem] uppercase tracking-[0.06em] text-oxblood">
                  {item.time}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 border border-line bg-cream p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8" data-reveal>
            <div>
              <p className="font-display text-[1.5rem] leading-tight">
                Imate čvrst datum događaja?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Recite nam na konsultaciji kako bismo planirali probe unazad od datuma.
              </p>
            </div>
            <Link href="/kontakt" className="btn btn-primary mt-5 shrink-0 sm:mt-0">
              Pošaljite upit
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
      <RevealObserver />
    </>
  )
}
