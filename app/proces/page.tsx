import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import { PageHero, Eyebrow } from "@/components/shared"
import { PreparationChecklist } from "@/components/preparation-checklist"
import { ProcessSection } from "@/components/process-section"
import { processGraph } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { processDeliverables, siteConfig, timeframes } from "@/lib/site"

const title = "Proces izrade"
const description =
  "Kako radimo u Mia handmade: konsultacija, mere i dizajn, krojenje i šivenje, probe i korekcije, završna obrada. Znate svaki korak unapred."

export const metadata: Metadata = pageMetadata({
  path: "/proces",
  title,
  description,
})

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={processGraph({ title, description })} />
      <PageHero
        eyebrow="Proces"
        title={
          <>
            Od prve ideje
            <br />
            do poslednjeg šava.
          </>
        }
        intro="Dobar komad nije sreća — to je red rada. Zato svaki projekat prolazi istih pet koraka, uz jasne dogovore o roku, probama i ceni."
      />

      <section
        id="tok"
        className="scroll-mt-[calc(var(--header-h)+1.5rem)] bg-chalk pb-16 pt-10 sm:pb-24 sm:pt-12"
      >
        <div className="wrap">
          <div className="mb-8 flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-baseline sm:justify-between">
            <Eyebrow>Tok izrade</Eyebrow>
            <p className="label text-muted">Od konsultacije do preuzimanja</p>
          </div>
          <ProcessSection />
        </div>
      </section>

      <section
        id="rokovi"
        className="scroll-mt-[calc(var(--header-h)+1.5rem)] section border-y border-line bg-stone"
      >
        <div className="wrap">
          <div className="max-w-2xl">
            <Eyebrow>Okvirni rokovi</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.75rem)] leading-[1] tracking-[-0.025em] [font-weight:540]">
              Koliko traje izrada?
            </h2>
            <p className="mt-5 text-[1rem] leading-relaxed text-muted">
              Rokovi zavise od modela, dostupnosti tkanine i broja proba. Ovo su
              polazne procene — tačan datum potvrđujemo na konsultaciji.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto sm:mt-10">
            <table className="w-full border-collapse text-left align-top">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="w-[34%] pb-3 pr-4 text-left label text-muted">
                    Usluga
                  </th>
                  <th scope="col" className="w-[26%] pb-3 pr-4 text-left label text-muted">
                    Okvirni rok
                  </th>
                  <th scope="col" className="w-[40%] pb-3 text-left label text-muted">
                    Od čega zavisi
                  </th>
                </tr>
              </thead>
              <tbody>
                {timeframes.map((item) => (
                  <tr key={item.label} className="border-b border-line align-top">
                    <td className="py-4 pr-4 font-display text-[1.05rem] leading-tight text-graphite [font-weight:540] sm:text-[1.3rem]">
                      {item.label}
                    </td>
                    <td className="whitespace-nowrap py-4 pr-4 font-mono text-[0.8rem] text-baize sm:text-[0.95rem]">
                      {item.time}
                    </td>
                    <td className="py-4 text-[0.9rem] leading-relaxed text-muted sm:text-[0.95rem]">
                      {item.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Za čvrst datum događaja probe planiramo unazad od tog termina.
          </p>
        </div>
      </section>

      <section
        id="priprema"
        className="scroll-mt-[calc(var(--header-h)+1.5rem)] section bg-chalk"
      >
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>Priprema</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.75rem)] leading-[1] tracking-[-0.025em] [font-weight:540]">
              Šta doneti na prvi termin?
            </h2>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-muted">
              Ne morate ništa da spremate savršeno. Dovoljno je da donesete ono
              što već imate — ostalo rešavamo zajedno na konsultaciji.
            </p>
            <div className="mt-7">
              <PreparationChecklist items={processDeliverables} />
            </div>
          </div>

          <div className="lg:col-span-5">
            <dl className="border-t border-line">
              <div className="border-b border-line py-4">
                <dt className="label text-muted">Termini</dt>
                <dd className="mt-1 text-[0.98rem] text-graphite">{siteConfig.hours}</dd>
              </div>
              <div className="border-b border-line py-4">
                <dt className="label text-muted">Lokacija</dt>
                <dd className="mt-1 text-[0.98rem] text-graphite">{siteConfig.postalAddress}</dd>
              </div>
              <div className="border-b border-line py-4">
                <dt className="label text-muted">Pitanja</dt>
                <dd className="mt-1">
                  <Link href="/faq" className="text-link text-graphite">
                    Česta pitanja
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  )
}
