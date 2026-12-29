import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Quote } from "lucide-react"
import { CtaBand, FaqAccordion } from "@/components/shared"
import { ServiceQuiz } from "@/components/service-quiz"
import { FabricSwatches } from "@/components/fabric-swatches"
import { RevealObserver } from "@/components/reveal-observer"
import {
  faqTeaser,
  galleryItems,
  processSteps,
  services,
  siteConfig,
  testimonials,
} from "@/lib/site"

const trustPoints = [
  {
    number: "01",
    title: "Mere po vašoj građi",
    text: "Kroj nastaje prema vašem telu, držanju i načinu na koji se krećete — ne prema tabeli veličina.",
  },
  {
    number: "02",
    title: "Probe dok ne legne",
    text: "Komad se koriguje na probama bez žurbe. Ne predajemo ništa dok svaki detalj nije na mestu.",
  },
  {
    number: "03",
    title: "Ručna završna obrada",
    text: "Detalji koji se ne vide često odlučuju koliko će komad trajati. Njima posvećujemo posebnu pažnju.",
  },
  {
    number: "04",
    title: "Jasan dogovor o roku",
    text: "Pre početka znate šta radimo, kada su probe i okvirno kada vas komad čeka.",
  },
]

const featuredWorks = galleryItems
  .filter((item) =>
    [
      "vencanica-prozor",
      "musko-plavo",
      "vencanica-masna",
      "prepravka-pantalona",
      "vencanica-cipka",
    ].includes(item.id),
  )
  .slice(0, 5)

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-coal text-bone">
        <div className="absolute inset-0">
          <Image
            src="/images/work-bride-window.jpg"
            alt="Mlada u ručno šivenoj venčanici pred prozorom"
            fill
            preload
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="hero-media object-cover object-[50%_38%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coal/95 via-coal/55 to-coal/45" />
          <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-coal/85 via-coal/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-coal/70 via-transparent to-transparent" />
        </div>

        <div className="wrap relative flex flex-1 flex-col justify-end pb-10 pt-[calc(var(--header-h)+3rem)] sm:pb-14">
          <div className="max-w-4xl">
            <p className="eyebrow flex items-center gap-3 text-brass [text-shadow:0_1px_12px_rgba(28,25,22,0.85)]">
              <span className="inline-block h-px w-8 bg-brass" aria-hidden="true" />
              Atelje za šivenje i krojenje po meri
            </p>
            <h1 className="hero-title mt-6 font-display font-normal">
              Odeća koja pristaje vama.
              <span className="mt-2 block font-light italic text-bone/80">
                I samo vama.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-bone/78 sm:text-[1.1rem]">
              Od venčanice i svečane haljine do odela po meri, prepravki i kostima.
              Svaki komad nastaje kroz razgovor, mere i probe — dok ne postane
              zaista vaš.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/kontakt" className="btn btn-light">
                Zakažite termin
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
              <Link href="/usluge" className="btn btn-ghost-light">
                Pogledajte usluge
              </Link>
            </div>
          </div>
        </div>

        <div className="relative border-t border-bone/15">
          <div className="wrap grid gap-3 py-5 text-[0.7rem] text-bone/65 sm:grid-cols-2 sm:items-center sm:pr-48">
            <p className="font-mono uppercase tracking-[0.14em]">
              <span className="text-brass">01</span> — Venčanice i svečano
            </p>
            <p className="font-mono uppercase tracking-[0.14em] sm:text-right">
              <a
                href={siteConfig.phoneHref}
                className="-my-2 inline-flex items-center py-2 no-underline transition-colors hover:text-bone"
              >
                {siteConfig.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div
        className="marquee border-b border-ink/10 bg-ink py-3.5 text-bone"
        aria-hidden="true"
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="marquee-track">
            {[
              "Venčanice i svečane haljine",
              "Prepravke i širenje",
              "Muška odeća po meri",
              "Kostimi i uniforme",
              "Ručni rad",
              "Probe po meri",
            ].map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-11 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-bone/75"
              >
                {item}
                <span className="text-brass">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Trust strip */}
      <section className="border-b border-line bg-cream">
        <div className="wrap grid gap-px py-12 sm:grid-cols-2 sm:py-14 lg:grid-cols-4">
          {trustPoints.map((point) => (
            <div
              key={point.number}
              className="border-t border-line px-0 py-6 sm:border-t-0 sm:border-l sm:px-6 sm:py-1 sm:first:border-l-0 sm:first:pl-0 lg:px-8"
              data-reveal
            >
              <p className="font-mono text-[0.64rem] tracking-[0.16em] text-oxblood">
                {point.number}
              </p>
              <h2 className="mt-3 font-display text-[1.45rem] leading-[1.1] tracking-[-0.015em]">
                {point.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{point.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="section bg-bone">
        <div className="wrap">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl" data-reveal>
              <p className="eyebrow flex items-center gap-3 text-oxblood">
                <span className="inline-block h-px w-8 bg-oxblood" aria-hidden="true" />
                Usluge
              </p>
              <h2 className="section-title mt-5">
                Četiri načina da komad
                <br className="hidden sm:block" /> postane vaš.
              </h2>
            </div>
            <Link href="/usluge" className="text-link shrink-0 self-start" data-reveal>
              Sve usluge
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-12">
            {services.map((service, index) => (
              <article
                key={service.slug}
                className={`group ${index % 2 === 1 ? "lg:mt-20" : ""}`}
                data-reveal
              >
                <Link
                  href={`/usluge#${service.slug}`}
                  className="block no-underline"
                  aria-label={`${service.title} — detalji usluge`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 46vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 inline-flex h-10 min-w-10 items-center justify-center bg-bone/92 px-2 font-mono text-[0.66rem] tracking-[0.14em] text-ink backdrop-blur-sm">
                      {service.number}
                    </span>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <h3 className="card-title text-ink transition-colors group-hover:text-oxblood">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">
                        {service.short}
                      </p>
                    </div>
                    <span className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-300 group-hover:border-oxblood group-hover:bg-oxblood group-hover:text-bone">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mini quiz */}
      <section className="border-y border-line bg-cream py-16 sm:py-20 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow flex items-center gap-3 text-oxblood">
              <span className="inline-block h-px w-8 bg-oxblood" aria-hidden="true" />
              Mini vodič
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.7rem)] leading-[1] tracking-[-0.03em]">
              Niste sigurni
              <br />
              šta vam treba?
            </h2>
            <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-muted">
              Odgovorite na tri kratka pitanja i dobićete predlog usluge, okvirni
              rok i sledeći korak. Upit možete poslati odmah, sa već popunjenom
              porukom.
            </p>
            <div className="mt-8 flex items-center gap-4 text-sm text-muted">
              <span className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-oxblood/30 font-mono text-[0.6rem] text-oxblood">
                  3
                </span>
                kratka pitanja
              </span>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.13em]">
                Bez obaveze
              </span>
            </div>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <ServiceQuiz />
          </div>
        </div>
      </section>

      {/* Featured works */}
      <section className="section bg-bone">
        <div className="wrap">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl" data-reveal>
              <p className="eyebrow flex items-center gap-3 text-oxblood">
                <span className="inline-block h-px w-8 bg-oxblood" aria-hidden="true" />
                Izdvojeni radovi
              </p>
              <h2 className="section-title mt-5">
                Detalji koji ostaju
                <br className="hidden sm:block" /> na pogledu.
              </h2>
            </div>
            <Link href="/galerija" className="text-link shrink-0 self-start" data-reveal>
              Otvorite galeriju
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:auto-rows-[16rem] xl:auto-rows-[18rem]">
            {featuredWorks.map((work, index) => {
              const layout =
                index === 0
                  ? "col-span-2 row-span-2 lg:col-span-2 lg:row-span-2 aspect-[4/5] lg:aspect-auto"
                  : index === 3
                    ? "col-span-2 aspect-[16/9] lg:col-span-1 lg:aspect-auto"
                    : index === 4
                      ? "col-span-2 aspect-[4/3] lg:col-span-1 lg:aspect-auto"
                      : "aspect-[3/4] lg:aspect-auto"
              return (
                <Link
                  key={work.id}
                  href="/galerija"
                  className={`group relative block overflow-hidden bg-sand ${layout}`}
                  data-reveal
                  aria-label={`${work.title} — otvorite galeriju`}
                >
                  <Image
                    src={work.image}
                    alt={work.alt}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 640px) 50vw, 25vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-coal/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-bone sm:p-5">
                    <span className="font-display text-[1.1rem] leading-tight tracking-[-0.01em] sm:text-[1.35rem]">
                      {work.title}
                    </span>
                    <span className="hidden font-mono text-[0.6rem] tracking-[0.14em] text-bone/65 sm:inline">
                      0{index + 1}
                    </span>
                  </span>
                </Link>
              )
            })}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-muted">
            Fotografije su ilustrativne, iz slobodnih izvora. Autorski radovi
            ateljea biće postavljeni naknadno.
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="dark-section section bg-coal text-bone">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-[#2a241f]">
              <Image
                src="/images/process-pattern.jpg"
                alt="Ruka crta kroj na papiru u ateljeu"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coal/60 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-bone/70">
                Kroj — početak svakog komada
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div data-reveal>
              <p className="eyebrow flex items-center gap-3 text-brass [text-shadow:0_1px_12px_rgba(28,25,22,0.85)]">
                <span className="inline-block h-px w-8 bg-brass" aria-hidden="true" />
                Proces
              </p>
              <h2 className="section-title mt-5">
                Pet koraka od ideje
                <br className="hidden sm:block" /> do gotovog komada.
              </h2>
              <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-bone/65">
                Bez prečica i bez iznenađenja. Znate gde ste u svakom trenutku i
                šta sledi.
              </p>
            </div>

            <ol className="mt-9 border-t border-bone/12" data-reveal>
              {processSteps.map((step) => (
                <li
                  key={step.number}
                  className="grid grid-cols-[2.6rem_1fr] gap-4 border-b border-bone/12 py-5 sm:grid-cols-[3.5rem_1fr_1fr] sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-[0.66rem] tracking-[0.14em] text-brass">
                    {step.number}
                  </span>
                  <h3 className="font-display text-[1.5rem] leading-[1.08] tracking-[-0.015em]">
                    {step.title}
                  </h3>
                  <p className="col-start-2 text-sm leading-relaxed text-bone/60 sm:col-start-3">
                    {step.short}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-8" data-reveal>
              <Link href="/proces" className="text-link text-bone">
                Pročitajte ceo proces
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Craft & materials */}
      <section className="section bg-bone">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-oxblood">
                <span className="inline-block h-px w-8 bg-oxblood" aria-hidden="true" />
                Zanat i materijali
              </p>
              <h2 className="section-title mt-5">
                Zanat se vidi u detaljima
                <br className="hidden sm:block" /> koje prvo ne primetite.
              </h2>
            </div>
            <p className="max-w-md text-[0.98rem] leading-relaxed text-muted lg:col-span-5">
              Tkanina, kroj i završna obrada rade zajedno. Zato birate materijal
              uživo, uz uzorke, a svaki šav dobija vreme koje mu treba.
            </p>
          </div>

          <div className="mt-12">
            <FabricSwatches />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-line bg-cream">
        <div className="wrap py-20 sm:py-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div data-reveal>
              <p className="eyebrow flex items-center gap-3 text-oxblood">
                <span className="inline-block h-px w-8 bg-oxblood" aria-hidden="true" />
                Utisci
              </p>
              <h2 className="section-title mt-5 max-w-2xl">
                Kako komad treba da se oseća.
              </h2>
            </div>
            <p className="max-w-xs font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.13em] text-muted">
              Primeri utisaka u pripremi
              <span className="mt-1 block normal-case tracking-normal">
                Biće zamenjeni stvarnim recenzijama klijenata.
              </span>
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3" data-reveal-group>
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="flex h-full flex-col justify-between border border-line bg-bone p-6 sm:p-7"
              >
                <Quote
                  className="h-6 w-6 text-oxblood/40"
                  strokeWidth={1.3}
                  aria-hidden="true"
                />
                <blockquote className="mt-5 text-[0.98rem] leading-relaxed text-ink/85">
                  „{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-7 border-t border-line pt-4">
                  <p className="text-sm font-semibold">{testimonial.name}</p>
                  <p className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-muted">
                    {testimonial.service}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-bone">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow flex items-center gap-3 text-oxblood">
              <span className="inline-block h-px w-8 bg-oxblood" aria-hidden="true" />
              Česta pitanja
            </p>
            <h2 className="section-title mt-5">
              Pitanja koja
              <br />
              ljudi najčešće postave.
            </h2>
            <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-muted">
              Kratki odgovori o terminima, rokovima, tkaninama i merama. Ako vaše
              pitanje nije ovde, pišite nam — odgovaramo lično.
            </p>
            <Link href="/faq" className="text-link mt-8" data-reveal>
              Sva pitanja
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <FaqAccordion items={faqTeaser} openFirst />
          </div>
        </div>
      </section>

      <CtaBand />
      <RevealObserver />
    </>
  )
}
