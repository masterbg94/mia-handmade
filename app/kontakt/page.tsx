import type { Metadata } from "next"
import { Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react"
import { BookingForm } from "@/components/booking-form"
import { ContactMap } from "@/components/contact-map"
import { FaqAccordion } from "@/components/shared"
import { WhatsAppIcon } from "@/components/icons"
import { faqTeaser, siteConfig, whatsappHref } from "@/lib/site"
import { RevealObserver } from "@/components/reveal-observer"

export const metadata: Metadata = {
  title: "Kontakt i zakazivanje",
  description:
    "Zakažite termin u ateljeu Mia handmade. Popunite formu i pošaljite gotovu poruku na WhatsApp, pozovite telefonom ili pišite na email.",
  alternates: { canonical: "/kontakt" },
}

const channels = [
  {
    label: "WhatsApp",
    value: siteConfig.phoneDisplay,
    href: whatsappHref(),
    note: "Najbrži put do odgovora",
    icon: null,
    external: true,
  },
  {
    label: "Telefon",
    value: siteConfig.phoneDisplay,
    href: siteConfig.phoneHref,
    note: "Radnim danima, po dogovoru",
    icon: Phone,
  },
  {
    label: "Email",
    value: siteConfig.email,
    href: siteConfig.emailHref,
    note: "Za opširnije upite i dokumente",
    icon: Mail,
  },
]

const prepareItems = [
  "Fotografije ili inspiraciju, ako ih imate",
  "Tkaninu ako je imate (ili ćemo vas posavetovati)",
  "Cipele i poddonene za probu kod haljina i odela",
  "Datum događaja ili okvirni rok",
]

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-paper">
        <div
          aria-hidden="true"
          className="paper-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black_20%,transparent_90%)]"
        />
        <div className="wrap relative pb-12 pt-[calc(var(--header-h)+2.5rem)] sm:pb-16 sm:pt-[calc(var(--header-h)+3.5rem)] lg:pb-20 lg:pt-[calc(var(--header-h)+4.5rem)]">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7" data-reveal-group>
              <p className="pill">
                <span className="pill-dot" aria-hidden="true" />
                Kontakt i zakazivanje
              </p>
              <h1 className="mt-6 font-display text-[clamp(3rem,6.8vw,6.4rem)] leading-[0.92] tracking-[-0.02em]">
                Zakažite termin.
                <span className="mt-1 block italic text-thread">Bez komplikacija.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted">
                Popunite kratku formu i otvorite WhatsApp sa gotovom porukom — ili nas
                pozovite. Nakon vaše poruke predložićemo termin i reći vam šta da
                donesete.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="#zakazivanje" className="btn btn-primary">
                  Popunite formu
                  <ArrowDown className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
                <a href={siteConfig.phoneHref} className="btn btn-outline">
                  <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-thread" strokeWidth={1.6} aria-hidden="true" />
                  Ugrinovci
                </span>
                <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-thread" strokeWidth={1.6} aria-hidden="true" />
                  {siteConfig.hours}
                </span>
              </div>
            </div>

            <figure className="relative lg:col-span-5" data-reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] bg-sand shadow-soft sm:aspect-[16/10] lg:aspect-[4/5]">
                <Image
                  src="/images/atelier-tools.jpg"
                  alt="Krojačka traka, makaze, konac i tkanina boje šampanjca na radnom stolu"
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[50%_48%]"
                />
              </div>
              <div className="absolute -bottom-5 left-6 hidden items-center gap-2 rounded-full bg-surface px-4 py-2.5 text-sm font-semibold text-ink shadow-soft sm:inline-flex">
                <span className="h-2 w-2 rounded-full bg-thread" aria-hidden="true" />
                Sve počinje razgovorom
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section
        id="zakazivanje"
        className="scroll-mt-[calc(var(--header-h)+1rem)] border-y border-line bg-linen"
      >
        <div className="wrap py-12 sm:py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="order-2 lg:order-1 lg:col-span-5" data-reveal>
              <p className="pill">
                <span className="pill-dot" aria-hidden="true" />
                Direktan kontakt
              </p>
              <h2 className="section-title mt-5">
                Izaberite kanal
                <br /> koji vam <em className="italic text-thread">odgovara.</em>
              </h2>
              <p className="mt-5 max-w-md text-[1rem] leading-relaxed text-muted">
                Ako vam je brže da pišete ili pozovete, svaki kanal vodi direktno u
                atelje. Za termin je dovoljno da ostavite ime i uslugu.
              </p>

              <ul className="mt-8 space-y-3">
                {channels.map((channel) => {
                  const Icon = channel.icon
                  return (
                    <li key={channel.label}>
                      <a
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={channel.external ? "noopener noreferrer" : undefined}
                        className="group flex min-h-[4.5rem] items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-4 no-underline transition-all duration-200 hover:border-thread hover:shadow-soft sm:p-5"
                      >
                        <span className="flex min-w-0 items-center gap-4">
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-thread/10 text-thread transition-colors group-hover:bg-thread group-hover:text-[#fff8ee]">
                            {Icon ? (
                              <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                            ) : (
                              <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
                            )}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                              {channel.label}
                            </span>
                            <span className="mt-0.5 block break-all text-[1rem] font-semibold text-ink transition-colors group-hover:text-thread">
                              {channel.value}
                            </span>
                            <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                              {channel.note}
                              {channel.external ? (
                                <span className="sr-only">
                                  {" "}
                                  (otvara se u novom prozoru)
                                </span>
                              ) : null}
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-ink/50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-thread"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-6 rounded-2xl border border-line bg-surface/70 p-5">
                <p className="label text-muted">Šta da donesete na prvi termin</p>
                <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-ink/85">
                  {prepareItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-thread"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
                  <Clock
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-thread"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  Termin potvrđujemo porukom ili telefonom. Ne morate ništa da
                  spremate savršeno — ostalo rešavamo zajedno.
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7" data-reveal>
              <Suspense
                fallback={
                  <div className="card-surface flex min-h-[28rem] items-center justify-center p-8 text-sm text-muted">
                    Učitavanje forme…
                  </div>
                }
              >
                <BookingForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper" aria-labelledby="contact-location-title">
        <div className="wrap grid gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
          <div className="lg:col-span-5" data-reveal>
            <p className="pill">
              <span className="pill-dot" aria-hidden="true" />
              Lokacija
            </p>
            <h2 id="contact-location-title" className="section-title mt-5">
              Ugrinovci,
              <br /> <em className="italic text-thread">po dogovoru.</em>
            </h2>
            <p className="mt-5 max-w-md text-[1rem] leading-relaxed text-muted">
              Atelje se posećuje po zakazanim terminima. Javite se porukom ili
              telefonom pre dolaska kako bismo vas primili u dogovoreno vreme.
            </p>

            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface p-4">
                <dt className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  <MapPin className="h-3.5 w-3.5 text-thread" strokeWidth={1.6} aria-hidden="true" />
                  Adresa
                </dt>
                <dd className="mt-2 text-[0.98rem] leading-relaxed text-ink">
                  {siteConfig.postalAddress}
                </dd>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-4">
                <dt className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  <Clock className="h-3.5 w-3.5 text-thread" strokeWidth={1.6} aria-hidden="true" />
                  Termini
                </dt>
                <dd className="mt-2 text-[0.98rem] leading-relaxed text-ink">
                  {siteConfig.hours}
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark"
              >
                Otvori navigaciju
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a href={siteConfig.phoneHref} className="btn btn-outline">
                <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <div className="overflow-hidden rounded-[2.25rem] border border-line bg-linen shadow-soft">
              <ContactMap />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-linen">
        <div className="wrap grid gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-5" data-reveal>
            <p className="pill">
              <span className="pill-dot" aria-hidden="true" />
              Česta pitanja
            </p>
            <h2 className="section-title mt-5">
              Pre zakazivanja,
              <br /> proverite <em className="italic text-thread">odgovore.</em>
            </h2>
            <p className="mt-5 max-w-md text-[1rem] leading-relaxed text-muted">
              Termini, rokovi, tkanine i mere — najčešća pitanja na jednom mestu.
              Ako nešto nedostaje, pišite nam.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/faq" className="btn btn-outline">
                Sva pitanja
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <Link href="/proces" className="btn btn-outline">
                Kako izgleda proces
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <FaqAccordion items={faqTeaser} />
          </div>
        </div>
      </section>
      <RevealObserver />
    </>
  )
}
