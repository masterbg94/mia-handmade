import type { Metadata } from "next"
import { Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react"
import { BookingForm } from "@/components/booking-form"
import { ContactMap } from "@/components/contact-map"
import { WhatsAppIcon } from "@/components/icons"
import { siteConfig, whatsappHref } from "@/lib/site"
import { RevealObserver } from "@/components/reveal-observer"

export const metadata: Metadata = {
  title: "Kontakt i zakazivanje",
  description:
    "Zakažite termin u ateljeu Mia handmade. Popunite formu i pošaljite gotovu poruku na WhatsApp, pozovite telefonom ili pišite na email.",
  alternates: { canonical: "/kontakt" },
}

const channels = [
  {
    label: "Telefon",
    value: siteConfig.phoneDisplay,
    href: siteConfig.phoneHref,
    note: "Radnim danima, po dogovoru",
    icon: Phone,
  },
  {
    label: "WhatsApp",
    value: siteConfig.phoneDisplay,
    href: whatsappHref(),
    note: "Najbrži put do odgovora",
    icon: null,
    external: true,
  },
  {
    label: "Email",
    value: siteConfig.email,
    href: siteConfig.emailHref,
    note: "Za opširnije upite i dokumente",
    icon: Mail,
  },
]

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-bone pb-10 pt-[calc(var(--header-h)+2.5rem)] sm:pb-14 sm:pt-[calc(var(--header-h)+4rem)] lg:pb-16 lg:pt-[calc(var(--header-h)+5rem)]">
        <div className="wrap">
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7" data-reveal-group>
              <h1 className="max-w-4xl font-display text-[clamp(2.9rem,6.4vw,6rem)] leading-[0.93] tracking-[-0.035em]">
                Zakažite termin.{" "}
                <span className="mt-1 block font-light italic text-oxblood">
                  Bez komplikacija.
                </span>
              </h1>
              <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted">
                Popunite kratku formu i otvorite WhatsApp sa gotovom porukom — ili nas
                pozovite. Nakon vaše poruke predložićemo termin i reći vam šta da
                donesete.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <a href="#zakazivanje" className="btn btn-primary w-full sm:w-auto">
                  Popunite formu
                  <ArrowDown className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-11 items-center justify-center gap-2.5 text-sm font-medium text-ink underline decoration-rosewood/70 decoration-1 underline-offset-[6px] transition-colors hover:text-oxblood sm:justify-start"
                >
                  <Phone
                    className="h-4 w-4 text-oxblood"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  Pozovite {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>

            <figure className="lg:col-span-5" data-reveal>
              <div className="relative aspect-[4/3] overflow-hidden bg-sand sm:aspect-[16/10] lg:aspect-[4/5]">
                <Image
                  src="/images/atelier-tools.jpg"
                  alt="Krojačka traka, makaze, konac i tkanina boje šampanjca na radnom stolu"
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover object-[50%_48%]"
                />
              </div>
              <figcaption className="mt-3 flex items-start justify-between gap-4 border-t border-line pt-3">
                <span className="max-w-sm font-display text-base italic leading-snug text-ink/80">
                  Mere, tkanina i vreme — sve počinje razgovorom.
                </span>
              </figcaption>
            </figure>
          </div>

          <div
            className="mt-9 flex flex-col gap-3 border-t border-line pt-4 label uppercase tracking-[0.14em] text-muted sm:mt-12 sm:flex-row sm:items-center sm:justify-between"
            data-reveal
          >
            <span className="text-oxblood">Ugrinovci · termini po dogovoru</span>
            <span className="flex flex-wrap gap-x-3 gap-y-1">
              <span>WhatsApp</span>
              <span aria-hidden="true">·</span>
              <span>Telefon</span>
              <span aria-hidden="true">·</span>
              <span>Email</span>
            </span>
          </div>
        </div>
      </section>

      <section
        id="zakazivanje"
        className="scroll-mt-[calc(var(--header-h)+1.5rem)] border-b border-line bg-blush"
      >
        <div className="wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="order-2 lg:order-1 lg:col-span-5" data-reveal>
            <span className="block h-px w-10 bg-rosewood" aria-hidden="true" />
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.7rem)] leading-[1] tracking-[-0.03em]">
              Izaberite kanal
              <br />{" "}
              koji vam odgovara.
            </h2>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-ink/75">
              Ako vam je brže da pišete ili pozovete, svaki kanal vodi direktno u
              atelje. Za termin je dovoljno da ostavite ime i uslugu.
            </p>

            <ul className="mt-8 border-t border-ink/20">
              {channels.map((channel) => {
                const Icon = channel.icon
                return (
                  <li key={channel.label} className="border-b border-ink/15">
                    <a
                      href={channel.href}
                      target={channel.external ? "_blank" : undefined}
                      rel={channel.external ? "noopener noreferrer" : undefined}
                      className="group flex min-h-11 items-center justify-between gap-4 py-4 no-underline sm:py-5"
                    >
                      <span className="flex min-w-0 items-start gap-4">
                        <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/20 bg-cream/70 text-oxblood transition-colors group-hover:border-oxblood group-hover:bg-oxblood group-hover:text-bone">
                          {Icon ? (
                            <Icon
                              className="h-4 w-4"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          ) : channel.label === "WhatsApp" ? (
                            <WhatsAppIcon className="h-4 w-4" />
                          ) : (
                            <Phone
                              className="h-4 w-4"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="label block text-oxblood">
                            {channel.label}
                          </span>
                          <span className="mt-1 block break-all text-[1rem] font-medium text-ink transition-colors group-hover:text-oxblood">
                            {channel.value}
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-ink/70">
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
                        className="h-4 w-4 shrink-0 text-ink/60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-oxblood"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="mt-7 flex items-start gap-3 border-t border-ink/20 pt-5 text-sm leading-relaxed text-ink/75">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-oxblood"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p>Termin potvrđujemo porukom ili telefonom.</p>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7" data-reveal>
            <Suspense
              fallback={
                <div className="flex min-h-[28rem] items-center justify-center border border-line bg-cream p-8 text-sm text-muted">
                  Učitavanje forme…
                </div>
              }
            >
              <BookingForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section
        className="border-b border-line bg-cream"
        aria-labelledby="contact-location-title"
      >
        <div className="wrap grid gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:items-stretch lg:gap-12 lg:py-20">
          <div className="flex flex-col lg:col-span-5" data-reveal>
            <div>
              <span className="block h-px w-10 bg-rosewood" aria-hidden="true" />
              <h2
                id="contact-location-title"
                className="mt-5 font-display text-[clamp(2.2rem,4.2vw,3.8rem)] leading-[0.98] tracking-[-0.03em]"
              >
                Ugrinovci,
                <br />{" "}
                <em className="font-light italic text-oxblood">po dogovoru.</em>
              </h2>
              <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted">
                Atelje se posećuje po zakazanim terminima. Javite se porukom ili
                telefonom pre dolaska kako bismo vas primili u dogovoreno vreme.
              </p>
            </div>

            <dl className="mt-8 border-t border-line sm:mt-10">
              <div className="flex gap-3.5 border-b border-line py-4">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-oxblood"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <dt className="label text-muted">Adresa</dt>
                  <dd className="mt-1 text-base leading-relaxed text-ink">
                    {siteConfig.postalAddress}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3.5 border-b border-line py-4">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-oxblood"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <dt className="label text-muted">Termini</dt>
                  <dd className="mt-1 text-base leading-relaxed text-ink">
                    {siteConfig.hours}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-7">
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline w-full sm:w-auto"
              >
                Otvori navigaciju
                <ArrowUpRight
                  className="h-4 w-4"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <ContactMap />
          </div>
        </div>
      </section>

      <section className="dark-section relative overflow-hidden bg-oxblood text-bone">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-48 hidden h-[32rem] w-[32rem] rounded-full border border-bone/15 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -top-10 hidden h-[20rem] w-[20rem] rounded-full border border-dashed border-brass/30 lg:block"
        />

        <div
          className="wrap relative grid gap-7 py-12 sm:gap-10 sm:py-20 lg:grid-cols-12 lg:items-end lg:py-24"
          data-reveal-group
        >
          <div className="lg:col-span-8">
            <span className="block h-px w-12 bg-brass" aria-hidden="true" />
            <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.3rem,4.8vw,4.4rem)] leading-[0.97] tracking-[-0.03em]">
              Pre zakazivanja, proverite odgovore na{" "}
              <em className="font-light italic text-brass">najčešća pitanja.</em>
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <Link href="/faq" className="btn btn-light w-full">
              Česta pitanja
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
            <Link href="/proces" className="btn btn-ghost-light w-full">
              Kako izgleda proces
            </Link>
          </div>
        </div>
      </section>
      <RevealObserver />
    </>
  )
}
