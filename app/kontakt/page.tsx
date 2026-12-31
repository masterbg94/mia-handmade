import type { Metadata } from "next"
import { Suspense } from "react"
import { ArrowUpRight, MapPin, Phone } from "lucide-react"
import { BookingForm } from "@/components/booking-form"
import { ContactMap } from "@/components/contact-map"
import { WhatsAppIcon, InstagramIcon } from "@/components/icons"
import { JsonLd } from "@/components/json-ld"
import { Eyebrow } from "@/components/shared"
import { contactGraph } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { siteConfig, whatsappHref } from "@/lib/site"

const title = "Kontakt i zakazivanje"
const description =
  "Zakažite termin u ateljeu Mia handmade. Popunite formu i pošaljite gotovu poruku na WhatsApp, pozovite telefonom ili pišite na email."

export const metadata: Metadata = pageMetadata({
  path: "/kontakt",
  title,
  description,
})

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactGraph({ title, description })} />
      <section
        id="zakazivanje"
        className="scroll-mt-[calc(var(--header-h)+1rem)] bg-chalk"
      >
        <div className="wrap flex flex-col pb-14 pt-[calc(var(--header-h)+2rem)] sm:pb-20 sm:pt-[calc(var(--header-h)+2.5rem)] lg:grid lg:grid-cols-12 lg:gap-x-10 lg:pb-24 lg:pt-[calc(var(--header-h)+3rem)]">
          <div className="contents lg:col-span-5 lg:flex lg:flex-col">
            <div className="order-1 lg:order-none">
              <Eyebrow>Kontakt</Eyebrow>
              <h1 className="mt-4 font-display text-[clamp(2.5rem,10.8vw,3.1rem)] leading-[0.96] tracking-[-0.035em] sm:text-[clamp(2.75rem,6.5vw,4.75rem)] lg:text-[clamp(3.25rem,5.4vw,5rem)] [font-weight:560]">
                Zakažite termin.
              </h1>
              <p className="mt-4 max-w-md text-[0.95rem] leading-[1.55] text-muted sm:mt-5 sm:text-[1.0625rem]">
                Najbrže je preko WhatsApp-a: forma sastavi poruku koju samo
                pošaljete. Termin potvrđujemo lično porukom ili telefonom.
              </p>
            </div>

            <div className="order-2 mt-5 lg:hidden">
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Piši odmah na WhatsApp
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>

            <ul className="order-4 mt-8 border-t border-line lg:order-none lg:mt-8">
              <li className="border-b border-line">
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-16 items-start justify-between gap-4 py-4 no-underline"
                >
                  <span className="min-w-0">
                    <span className="label block text-muted">WhatsApp</span>
                    <span className="mt-0.5 block text-[1.02rem] font-semibold text-graphite transition-colors group-hover:text-baize">
                      {siteConfig.phoneDisplay}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                      Najbrži put do odgovora
                    </span>
                  </span>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-baize"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li className="border-b border-line">
                <a
                  href={siteConfig.phoneHref}
                  className="group flex min-h-16 items-start justify-between gap-4 py-4 no-underline"
                >
                  <span className="min-w-0">
                    <span className="label block text-muted">Telefon</span>
                    <span className="mt-0.5 flex items-center gap-2 text-[1.02rem] font-semibold text-graphite transition-colors group-hover:text-baize">
                      <Phone className="h-4 w-4 text-baize" strokeWidth={1.6} aria-hidden="true" />
                      {siteConfig.phoneDisplay}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                      {siteConfig.hours}
                    </span>
                  </span>
                </a>
              </li>
              <li className="border-b border-line">
                <a
                  href={siteConfig.emailHref}
                  className="group flex min-h-16 items-start justify-between gap-4 py-4 no-underline"
                >
                  <span className="min-w-0">
                    <span className="label block text-muted">Email</span>
                    <span className="mt-0.5 block break-all text-[1.02rem] font-semibold text-graphite transition-colors group-hover:text-baize">
                      {siteConfig.email}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                      Za opširnije upite i fotografije
                    </span>
                  </span>
                </a>
              </li>
              <li className="border-b border-line">
                <div className="flex min-h-16 items-start justify-between gap-4 py-4">
                  <span className="min-w-0">
                    <span className="label block text-muted">Lokacija</span>
                    <span className="mt-0.5 block text-[1.02rem] text-graphite">
                      {siteConfig.postalAddress}
                    </span>
                  </span>
                  <a
                    href={siteConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-baize underline underline-offset-4"
                  >
                    Navigacija
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </div>
              </li>
              {siteConfig.instagramUrl ? (
                <li className="border-b border-line">
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-16 items-start justify-between gap-4 py-4 no-underline"
                  >
                    <span className="min-w-0">
                      <span className="label block text-muted">Instagram</span>
                      <span className="mt-0.5 flex items-center gap-2 text-[1.02rem] font-semibold text-graphite transition-colors group-hover:text-baize">
                        <InstagramIcon className="h-4 w-4 text-baize" />
                        @{siteConfig.instagramHandle}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                        Novi radovi i proces u ateljeu
                      </span>
                    </span>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-baize"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div className="order-3 mt-6 lg:order-none lg:col-span-7 lg:mt-0">
            <Suspense
              fallback={
                <div
                  className="card-surface min-h-[30rem] p-6"
                  aria-label="Učitavanje forme"
                />
              }
            >
              <BookingForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section
        className="border-t border-line bg-stone"
        aria-labelledby="contact-location-title"
      >
        <div className="wrap grid gap-8 py-14 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
          <div className="lg:col-span-5">
            <Eyebrow>Lokacija</Eyebrow>
            <h2
              id="contact-location-title"
              className="mt-4 font-display text-[clamp(2rem,3.6vw,3.5rem)] leading-[1] tracking-[-0.025em] [font-weight:540]"
            >
              Lokacija i dolazak
            </h2>
            <p className="mt-5 max-w-md text-[1rem] leading-relaxed text-muted">
              Atelje se posećuje po zakazanim terminima. Javite se porukom ili
              telefonom pre dolaska kako bismo vas primili u dogovoreno vreme.
            </p>
            <p className="mt-4 flex items-start gap-2.5 text-[1rem] leading-relaxed text-graphite">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-baize"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>{siteConfig.postalAddress}</span>
            </p>
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline mt-7"
            >
              Otvori u Google mapama
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          <div className="mobile-bleed lg:col-span-7">
            <div className="card-surface overflow-hidden bg-stone max-lg:rounded-none max-lg:border-x-0">
              <ContactMap />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
