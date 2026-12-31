import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Check } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import { Eyebrow, PageHero } from "@/components/shared"
import { ServiceSketch } from "@/components/service-sketch"
import { servicesGraph } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { services, whatsappHref } from "@/lib/site"

const title = "Usluge — šivenje i krojenje po meri"
const description =
  "Venčanice i svečane haljine, prepravke i širenje, muška odeća po meri, kostimi i uniforme. Pogledajte šta sve radimo u ateljeu Mia handmade."

export const metadata: Metadata = pageMetadata({
  path: "/usluge",
  title,
  description,
})

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesGraph({ title, description })} />
      <PageHero
        eyebrow="Usluge"
        title={
          <>
            Sve što možete
            <br />
            da zašijete na meru.
          </>
        }
        intro="Jedan atelje za obećanja, svakodnevicu i scenu. Od venčanice koja se pamti do sakoa koji stoji tačno tamo gde treba — radimo komade po meri, ali i prepravke koje produžavaju život omiljenoj garderobi."
      >
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
          Okvirni rokovi zavise od modela, tkanine i broja proba; tačan rok
          potvrđujemo na konsultaciji.
        </p>
      </PageHero>

      <section className="border-b border-line bg-porcelain" aria-label="Brzi prelaz na usluge">
        <div className="wrap grid sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Link
              key={service.slug}
              href={`#${service.slug}`}
              className={`group flex items-center justify-between gap-3 border-b border-line py-4 no-underline transition-colors hover:text-baize ${
                index === services.length - 1 ? "border-b-0 sm:border-b" : ""
              } ${index % 2 === 1 ? "sm:border-l sm:border-line sm:pl-5" : ""} ${
                index >= 2 ? "lg:border-t lg:border-line" : "lg:border-t-0"
              } ${
                index === 2 ? "lg:border-l-0 lg:pl-0" : ""
              } ${index >= 2 ? "lg:pl-5" : ""} ${
                index === 0 ? "lg:pl-0" : ""
              }`}
            >
              <span>
                <span className="block font-display text-[1.15rem] leading-tight [font-weight:540]">
                  {service.title}
                </span>
                <span className="mt-1 block font-mono text-xs text-baize">
                  {service.timeframe}
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-baize"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      {services.map((service, index) => {
        const reversed = index % 2 === 1
        return (
          <section
            key={service.slug}
            id={service.slug}
            className={`scroll-mt-[calc(var(--header-h)+1.5rem)] border-b border-line ${
              index % 2 === 1 ? "bg-stone" : "bg-chalk"
            }`}
          >
            <div className="wrap py-12 sm:py-20 lg:py-24">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
                <div
                  className={`relative aspect-[4/5] overflow-hidden bg-stone lg:col-span-5 ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  {service.image ? (
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      loading={index === 0 ? "eager" : undefined}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  ) : service.sketch ? (
                    <ServiceSketch variant={service.sketch} alt={service.imageAlt} />
                  ) : null}
                </div>

                <div className={`lg:col-span-7 ${reversed ? "lg:order-1" : ""}`}>
                  <Eyebrow>Usluga</Eyebrow>
                  <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2">
                    <h2 className="font-display text-[clamp(2.1rem,4vw,3.65rem)] leading-[1] tracking-[-0.025em] [font-weight:540]">
                      {service.title}
                    </h2>
                    <p className="flex items-center gap-2">
                      <span className="label text-muted">Okvirni rok</span>
                      <span className="font-mono text-[0.95rem] text-baize">
                        {service.timeframe}
                      </span>
                    </p>
                  </div>
                  <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <div className="mt-6 border-t border-line pt-5 sm:mt-8 sm:pt-6">
                    <h3 className="label text-muted">Šta uključuje</h3>
                    <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                      {service.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-baize"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                    <Link
                      href={`/kontakt?usluga=${service.slug}`}
                      className="btn btn-primary"
                    >
                      {service.ctaLabel}
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </Link>
                    <a
                      href={whatsappHref(
                        `Zdravo! Zanima me: ${service.title}. Želim da zakažem konsultaciju.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline"
                    >
                      Pišite na WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      <section className="border-b border-line bg-chalk">
        <div className="wrap flex flex-col gap-6 py-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.02] tracking-[-0.02em] [font-weight:540]">
              Niste sigurni koja usluga je prava?
            </h2>
            <p className="mt-4 text-[1rem] leading-relaxed text-muted">
              Pošaljite nam šta imate ili fotografiju komada — odgovaramo lično i
              predlažemo rešenje.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Piši na WhatsApp
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
            <Link href="/kontakt" className="text-link">
              ili popuni formu
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
