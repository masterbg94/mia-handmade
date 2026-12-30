import Image from "next/image"
import Link from "next/link"
import {
  ArrowUpRight,
  CalendarCheck,
  Hand,
  Phone,
  Ruler,
  Scissors,
} from "lucide-react"
import { CtaBand, FaqAccordion } from "@/components/shared"
import { RevealObserver } from "@/components/reveal-observer"
import {
  faqTeaser,
  galleryCategories,
  galleryItems,
  processSteps,
  services,
  siteConfig,
} from "@/lib/site"

const categoryLabels = Object.fromEntries(
  galleryCategories.map((category) => [category.id, category.label]),
)

const serviceImagePosition: Record<string, string> = {
  "vencanice-i-svecane-haljine": "object-[50%_32%]",
  "prepravke-i-sirenje": "object-[50%_50%]",
  "muska-odeca-po-meri": "object-[50%_22%]",
  "kostimi-i-uniforme": "object-[50%_55%]",
}

const values = [
  {
    icon: Ruler,
    title: "Mere po vašoj građi",
    text: "Kroj nastaje prema vašem telu, držanju i načinu na koji se krećete — ne prema tabeli veličina.",
  },
  {
    icon: Scissors,
    title: "Probe dok ne legne",
    text: "Komad se koriguje na probama bez žurbe. Ne predajemo ništa dok svaki detalj nije na mestu.",
  },
  {
    icon: Hand,
    title: "Ručna završna obrada",
    text: "Detalji koji se ne vide često odlučuju koliko će komad trajati. Njima posvećujemo posebnu pažnju.",
  },
  {
    icon: CalendarCheck,
    title: "Jasan dogovor o roku",
    text: "Pre početka znate šta radimo, kada su probe i okvirno kada vas komad čeka.",
  },
]

const featuredWorks = galleryItems.filter((item) =>
  [
    "vencanica-prozor",
    "vencanica-masna",
    "musko-plavo",
    "prepravka-pantalona",
  ].includes(item.id),
)

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div
          aria-hidden="true"
          className="paper-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black_15%,transparent_85%)]"
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-24 hidden h-[30rem] w-[30rem] text-thread/30 lg:block"
          viewBox="0 0 400 400"
          fill="none"
        >
          <path
            d="M12 340C80 250 100 320 160 245C218 172 250 118 320 96C356 84 380 96 392 118"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="2 9"
          />
          <circle cx="392" cy="118" r="5" fill="currentColor" />
        </svg>

        <div className="wrap relative pb-12 pt-[calc(var(--header-h)+2.5rem)] sm:pb-16 sm:pt-[calc(var(--header-h)+3.5rem)] lg:pb-20 lg:pt-[calc(var(--header-h)+4.5rem)]">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7" data-reveal-group>
              <p className="pill">
                <span className="pill-dot" aria-hidden="true" />
                Atelje za šivenje i krojenje · Ugrinovci
              </p>
              <h1 className="hero-title mt-6 font-display">
                Odeća koja pristaje vama.
                <span className="mt-1 block italic text-thread">I samo vama.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted">
                Venčanice i svečane haljine, muška odeća po meri, prepravke i
                kostimi. Svaki komad nastaje kroz razgovor, mere i probe — dok ne
                postane zaista vaš.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/kontakt" className="btn btn-primary">
                  Zakažite termin
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
                <Link href="/usluge" className="btn btn-outline">
                  Pogledajte usluge
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2 font-medium text-ink no-underline transition-colors hover:text-thread"
                >
                  <Phone className="h-4 w-4 text-thread" strokeWidth={1.6} aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
                <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-thread" aria-hidden="true" />
                  Termini po dogovoru
                </span>
                <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
                <span>Bez obaveze</span>
              </div>
            </div>

            <div className="relative lg:col-span-5" data-reveal>
              <div
                aria-hidden="true"
                className="ruler-ticks-v pointer-events-none absolute -left-4 bottom-16 hidden h-56 w-3.5 opacity-70 sm:block"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-sand shadow-soft sm:aspect-[5/6]">
                <Image
                  src="/images/work-bride-window.jpg"
                  alt="Mlada u ručno šivenoj venčanici pred prozorom"
                  fill
                  preload
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <div className="absolute -bottom-7 -left-4 hidden w-40 overflow-hidden rounded-[1.5rem] border-[5px] border-paper bg-sand shadow-soft sm:block lg:w-48">
                <div className="relative aspect-square">
                  <Image
                    src="/images/process-sewing.jpg"
                    alt="Ruke šiju belu tkaninu iglom i koncem"
                    fill
                    sizes="12rem"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -right-2 top-7 hidden rotate-2 items-center gap-2 rounded-full bg-surface px-4 py-2.5 text-sm font-semibold text-ink shadow-soft sm:inline-flex">
                <span className="h-2 w-2 rounded-full bg-thread" aria-hidden="true" />
                Šiveno po vašoj meri
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Measuring tape strip */}
      <div className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden="true" className="tape-ticks h-2 text-paper/35" />
        <div className="marquee py-3" aria-hidden="true">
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
                  className="flex items-center gap-10 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-paper/85"
                >
                  {item}
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-thread-bright" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <section className="section bg-paper">
        <div className="wrap">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl" data-reveal>
              <p className="pill">
                <span className="pill-dot" aria-hidden="true" />
                Usluge
              </p>
              <h2 className="section-title mt-5">
                Četiri načina da komad
                <br className="hidden sm:block" />{" "}
                <em className="italic text-thread">postane vaš.</em>
              </h2>
            </div>
            <Link href="/usluge" className="text-link shrink-0 self-start sm:self-auto" data-reveal>
              Sve usluge
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.slug} className="group" data-reveal>
                <Link
                  href={`/usluge#${service.slug}`}
                  className="card-surface flex h-full flex-col p-3 no-underline transition-shadow duration-300 hover:shadow-soft"
                  aria-label={`${service.title} — detalji usluge`}
                >
                  <div className="relative aspect-[16/11] overflow-hidden rounded-[1.5rem] bg-sand">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 46vw"
                      className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                        serviceImagePosition[service.slug] ?? ""
                      }`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="card-title text-ink transition-colors group-hover:text-thread">
                        {service.title}
                      </h3>
                      <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-300 group-hover:border-thread group-hover:bg-thread group-hover:text-[#fff8ee]">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-3 max-w-lg text-[0.98rem] leading-relaxed text-muted">
                      {service.short}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="dark-section relative overflow-hidden">
        <div
          aria-hidden="true"
          className="paper-dots pointer-events-none absolute inset-0 opacity-[0.08]"
        />
        <div className="wrap relative section">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5" data-reveal>
              <p className="pill pill-dark">
                <span className="pill-dot" aria-hidden="true" />
                Proces
              </p>
              <h2 className="section-title mt-5 text-paper">
                Od mere do
                <br />{" "}
                <em className="italic text-thread-bright">poslednjeg šava.</em>
              </h2>
              <p className="mt-5 max-w-md text-[1rem] leading-relaxed text-paper/70">
                Bez prečica i bez iznenađenja. Znate gde ste u svakom trenutku i
                šta sledi.
              </p>
              <div className="relative mt-8 hidden aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink-soft lg:block">
                <Image
                  src="/images/process-pattern.jpg"
                  alt="Ruka crta i kroji kroj na papiru u ateljeu"
                  fill
                  sizes="(max-width: 1024px) 100vw, 36vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
                <p className="absolute bottom-5 left-5 right-5 font-display text-xl italic text-paper/90">
                  Kroj — početak svakog komada.
                </p>
              </div>
              <Link href="/proces" className="text-link mt-8 hidden text-paper lg:inline-flex">
                Pročitajte ceo proces
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>

            <div className="lg:col-span-7" data-reveal>
              <ol className="border-t border-paper/12">
                {processSteps.map((step, index) => (
                  <li
                    key={step.title}
                    className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-paper/12 py-5 sm:grid-cols-[3.5rem_1fr] sm:gap-x-6 sm:py-6"
                  >
                    <span
                      className="font-display text-[1.6rem] italic leading-none text-thread-bright"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.55rem] leading-[1.05] text-paper sm:text-[1.85rem]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-[0.95rem] leading-relaxed text-paper/65">
                        {step.short}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link href="/proces" className="text-link mt-7 inline-flex text-paper lg:hidden">
                Pročitajte ceo proces
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured works */}
      <section className="section bg-paper">
        <div className="wrap">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl" data-reveal>
              <p className="pill">
                <span className="pill-dot" aria-hidden="true" />
                Izdvojeni radovi
              </p>
              <h2 className="section-title mt-5">
                Detalji koji
                <br className="hidden sm:block" />{" "}
                <em className="italic text-thread">ostaju na pogledu.</em>
              </h2>
            </div>
            <Link href="/galerija" className="text-link shrink-0 self-start sm:self-auto" data-reveal>
              Otvorite galeriju
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 md:auto-rows-[17rem] md:grid-cols-12 lg:auto-rows-[24rem]">
            {featuredWorks.map((work, index) => {
              const layout =
                index === 0
                  ? "col-span-2 aspect-[4/5] md:col-span-5 md:row-span-2 md:aspect-auto"
                  : index === 1
                    ? "col-span-1 aspect-[4/5] md:col-span-4 md:aspect-auto"
                    : index === 2
                      ? "col-span-1 aspect-[4/5] md:col-span-3 md:aspect-auto"
                      : "col-span-2 aspect-[16/10] md:col-span-7 md:aspect-auto"
              return (
                <Link
                  key={work.id}
                  href="/galerija"
                  className={`group relative block overflow-hidden rounded-[1.75rem] bg-sand ${layout}`}
                  data-reveal
                  aria-label={`${work.title} — otvorite galeriju`}
                >
                  <Image
                    src={work.image}
                    alt={work.alt}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 768px) 100vw, 42vw"
                        : index === 3
                          ? "(max-width: 768px) 100vw, 58vw"
                          : "(max-width: 768px) 50vw, 25vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-paper sm:p-5">
                    <span>
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-paper/70">
                        {categoryLabels[work.category]}
                      </span>
                      <span className="mt-1 block font-display text-[1.2rem] leading-tight sm:text-[1.5rem]">
                        {work.title}
                      </span>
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

      {/* Craft values */}
      <section className="border-y border-line bg-linen">
        <div className="wrap section">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="pill">
                <span className="pill-dot" aria-hidden="true" />
                Zanat
              </p>
              <h2 className="section-title mt-5">
                Zanat se vidi u{" "}
                <em className="italic text-thread">detaljima</em>
                <br className="hidden sm:block" /> koje prvo ne primetite.
              </h2>
            </div>
            <p className="max-w-md text-[1rem] leading-relaxed text-muted lg:col-span-5">
              Tkanina, kroj i završna obrada rade zajedno. Zato birate materijal
              uživo, uz uzorke, a svaki šav dobija vreme koje mu treba.
            </p>
          </div>

          <div
            className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-4"
            data-reveal-group
          >
            {values.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-[1.75rem] border border-line bg-surface p-5 sm:p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-thread/10 text-thread">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[1.55rem] leading-[1.05]">{title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-paper">
        <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <p className="pill">
              <span className="pill-dot" aria-hidden="true" />
              Česta pitanja
            </p>
            <h2 className="section-title mt-5">
              Pitanja koja
              <br />
              ljudi najčešće postave.
            </h2>
            <p className="mt-5 max-w-md text-[1rem] leading-relaxed text-muted">
              Kratki odgovori o terminima, rokovima, tkaninama i merama. Ako vaše
              pitanje nije ovde, pišite nam — odgovaramo lično.
            </p>
            <Link href="/faq" className="text-link mt-7" data-reveal>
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
