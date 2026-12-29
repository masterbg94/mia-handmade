import type { Metadata } from "next"
import { Suspense } from "react"
import Link from "next/link"
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react"
import { PageHero } from "@/components/shared"
import { BookingForm } from "@/components/booking-form"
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
    label: "Viber",
    value: siteConfig.phoneDisplay,
    href: siteConfig.viberHref,
    note: "Ako vam je Viber bliži",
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
      <PageHero
        eyebrow="Kontakt"
        title={
          <>
            Zakažite termin.
            <br />
            <em className="font-light italic text-oxblood">Bez komplikacija.</em>
          </>
        }
        intro="Popunite kratku formu i otvorite WhatsApp sa gotovom porukom — ili nas pozovite. Nakon vaše poruke predložićemo termin i reći vam šta da donesete."
        meta={["WhatsApp", "Telefon", "Email", "Viber"]}
      />

      <section className="section bg-bone">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div data-reveal>
              <p className="eyebrow flex items-center gap-3 text-oxblood">
                <span className="inline-block h-px w-8 bg-oxblood" aria-hidden="true" />
                Direktan kontakt
              </p>
              <h2 className="mt-5 font-display text-[clamp(2rem,3.5vw,3.1rem)] leading-[1.02] tracking-[-0.025em]">
                Izaberite kanal
                <br />
                koji vam odgovara.
              </h2>
            </div>

            <ul className="mt-8 border-t border-line" data-reveal>
              {channels.map((channel) => {
                const Icon = channel.icon
                return (
                  <li key={channel.label} className="border-b border-line">
                    <a
                      href={channel.href}
                      target={channel.external ? "_blank" : undefined}
                      rel={channel.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 py-5 no-underline"
                    >
                      <span className="flex items-start gap-4">
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-oxblood transition-colors group-hover:border-oxblood group-hover:bg-oxblood group-hover:text-bone">
                          {Icon ? (
                            <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                          ) : channel.label === "WhatsApp" ? (
                            <WhatsAppIcon className="h-4 w-4" />
                          ) : (
                            <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                          )}
                        </span>
                        <span>
                          <span className="mono-label block text-muted">
                            {channel.label}
                          </span>
                          <span className="mt-1 block break-all text-[0.98rem] font-medium text-ink transition-colors group-hover:text-oxblood">
                            {channel.value}
                          </span>
                          <span className="mt-0.5 block text-xs text-muted">
                            {channel.note}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-oxblood"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="mt-8 grid gap-4 sm:grid-cols-2" data-reveal>
              <div className="border border-line bg-cream p-5">
                <MapPin
                  className="h-4 w-4 text-oxblood"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="mono-label mt-3 text-muted">Adresa ateljea</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  {siteConfig.address}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Tačna adresa i mapa biće dodati naknadno.
                </p>
              </div>
              <div className="border border-line bg-cream p-5">
                <Clock
                  className="h-4 w-4 text-oxblood"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="mono-label mt-3 text-muted">Radno vreme</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  {siteConfig.hours}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Termini se potvrđuju porukom ili telefonom.
                </p>
              </div>
            </div>

            <div className="mt-8 border border-dashed border-ink/20 bg-bone p-5 text-sm leading-relaxed text-muted" data-reveal>
              <p className="font-medium text-ink">Gde se nalazimo?</p>
              <p className="mt-1.5">
                Prostor za mapu i precizne smernice rođen je tek kada se unese
                tačna adresa ateljea. Do tada, termin potvrđujemo telefonom ili
                porukom uz jasnu lokaciju.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7" data-reveal>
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

      <section className="border-t border-line bg-cream">
        <div className="wrap grid gap-8 py-14 sm:py-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8" data-reveal>
            <p className="eyebrow text-oxblood">Još pitanja?</p>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] tracking-[-0.025em]">
              Pre zakazivanja, proverite odgovore na najčešća pitanja.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col" data-reveal>
            <Link href="/faq" className="btn btn-primary w-full">
              Česta pitanja
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
            <Link href="/proces" className="btn btn-outline w-full">
              Kako izgleda proces
            </Link>
          </div>
        </div>
      </section>
      <RevealObserver />
    </>
  )
}
