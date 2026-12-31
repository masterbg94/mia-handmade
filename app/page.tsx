import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Phone } from "lucide-react"
import { ChalkTrail } from "@/components/chalk-trail"
import { FaqAccordion } from "@/components/faq-accordion"
import { HomeProcess } from "@/components/home-process"
import { JsonLd } from "@/components/json-ld"
import { ServiceExplorer } from "@/components/service-explorer"
import { Eyebrow } from "@/components/shared"
import { homeGraph } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import {
  faqTeaser,
  galleryCategories,
  galleryItems,
  siteConfig,
} from "@/lib/site"

const categoryLabels = Object.fromEntries(
  galleryCategories.map((category) => [category.id, category.label]),
)

const featuredIds = [
  "vencanica-kolonada",
  "svecana-crna",
  "vencanica-sirena",
  "muski-smoking",
  "svecana-zuta",
]

const featuredWorks = featuredIds
  .map((id) => galleryItems.find((item) => item.id === id))
  .filter((item): item is (typeof galleryItems)[number] => Boolean(item))

const featuredCols = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
]

const title = "Atelje za šivenje i krojenje po meri"
const description = siteConfig.description

export const metadata: Metadata = pageMetadata({ path: "/", title, description })

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeGraph({ title, description })} />
      <section className="relative overflow-hidden bg-chalk">
        <ChalkTrail />
        <div className="wrap relative z-10 grid items-center gap-6 pb-12 pt-[calc(var(--header-h)+1.5rem)] sm:gap-10 sm:pb-16 sm:pt-[calc(var(--header-h)+2.5rem)] lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-[calc(var(--header-h)+3.5rem)]">
          <div className="lg:col-span-6">
            <Eyebrow>Atelje za šivenje i krojenje — Ugrinovci</Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,10.8vw,3.1rem)] leading-[0.96] tracking-[-0.035em] sm:text-[clamp(2.75rem,7vw,4.5rem)] lg:text-[clamp(3.5rem,6.2vw,6.25rem)]">
              <span className="block [font-weight:560]">Odeća koja</span>
              <span className="block [font-weight:430]">pristaje vama.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-[1.55] text-muted sm:mt-5 sm:text-[1.0625rem]">
              Venčanice, muška odeća po meri, prepravke i kostimi. Svaki komad
              nastaje kroz razgovor, mere i probe.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-3">
              <Link href="/kontakt" className="btn btn-primary !px-4 sm:!px-6">
                Zakažite termin
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <a href={siteConfig.phoneHref} className="btn btn-outline !px-4 sm:!px-6">
                <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                {siteConfig.phoneDisplay}
              </a>
            </div>
            <p className="mt-4 text-sm text-muted sm:mt-5">Termini po dogovoru</p>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative pl-6 sm:pl-8">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 top-0 h-full w-4 overflow-visible sm:w-5"
                viewBox="0 0 24 600"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="M18 4 C4 120 16 240 8 360 C3 450 14 520 8 596"
                  stroke="var(--color-baize)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={0}
                  vectorEffect="non-scaling-stroke"
                  className="chalk-draw"
                />
              </svg>
              <span
                aria-hidden="true"
                className="chalk-measure absolute left-0 top-10 z-10 hidden bg-chalk px-1.5 py-3 font-mono text-xs tracking-[0.06em] text-baize [writing-mode:vertical-rl] sm:inline-block"
              >
                šav 1 cm
              </span>
              <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                <Image
                  src="/images/instagram/vencanica-kolonada.jpg"
                  alt="Mlada u ručno šivenoj venčanici ispod kolonade"
                  fill
                  preload
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 95vw, 48vw"
                  className="object-cover object-[50%_30%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-chalk pb-20 pt-14 sm:pb-24 sm:pt-16">
        <div className="wrap">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Usluge</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.75rem)] leading-[1] tracking-[-0.025em] [font-weight:540]">
                Četiri načina da komad postane vaš.
              </h2>
            </div>
            <Link href="/usluge" className="text-link shrink-0 self-start sm:self-auto">
              Sve usluge
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 sm:mt-10">
            <ServiceExplorer />
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-stone">
        <div className="wrap">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Izdvojeni radovi</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.75rem)] leading-[1] tracking-[-0.025em] [font-weight:540]">
                Detalji koji ostaju na pogledu.
              </h2>
            </div>
            <Link href="/galerija" className="text-link shrink-0 self-start sm:self-auto">
              Otvorite galeriju
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-12 md:gap-y-10">
            {featuredWorks.map((work, index) => (
              <Link
                key={work.id}
                href="/galerija"
                className={`group block no-underline ${featuredCols[index] ?? "md:col-span-4"}`}
                aria-label={`${work.title} — otvorite galeriju`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-chalk">
                  <Image
                    src={work.image}
                    alt={work.alt}
                    fill
                    sizes={
                      index < 2
                        ? "(max-width: 768px) 100vw, 58vw"
                        : "(max-width: 768px) 100vw, 36vw"
                    }
                    className="object-cover"
                  />
                </div>
                <span className="mt-3 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                  {categoryLabels[work.category]}
                </span>
                <span className="mt-1 flex items-center gap-1.5 font-display text-[1.25rem] leading-tight text-graphite transition-colors group-hover:text-baize [font-weight:540]">
                  {work.title}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeProcess />

      <section className="section bg-chalk">
        <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Česta pitanja</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.75rem)] leading-[1] tracking-[-0.025em] [font-weight:540]">
              Pitanja koja ljudi najčešće postave.
            </h2>
            <p className="mt-5 max-w-md text-[1rem] leading-relaxed text-muted">
              Kratki odgovori o terminima, rokovima, tkaninama i merama. Ako vaše
              pitanje nije ovde, pišite nam — odgovaramo lično.
            </p>
            <Link href="/faq" className="text-link mt-6">
              Sva pitanja
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion items={faqTeaser} openFirst />
          </div>
        </div>
      </section>
    </>
  )
}
