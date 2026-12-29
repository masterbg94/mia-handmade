import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Check } from "lucide-react"
import { CtaBand, PageHero } from "@/components/shared"
import { ServiceQuiz } from "@/components/service-quiz"
import { services, timeframes } from "@/lib/site"
import { RevealObserver } from "@/components/reveal-observer"

export const metadata: Metadata = {
  title: "Usluge — šivenje i krojenje po meri",
  description:
    "Venčanice i svečane haljine, prepravke i širenje, muška odeća po meri, kostimi i uniforme. Pogledajte šta sve radimo u ateljeu Mia handmade.",
  alternates: { canonical: "/usluge" },
}

const serviceTimeframes: Record<string, string> = {
  "vencanice-i-svecane-haljine": "6–10 nedelja",
  "prepravke-i-sirenje": "3–10 dana",
  "muska-odeca-po-meri": "3–6 nedelja",
  "kostimi-i-uniforme": "Po dogovoru",
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Usluge"
        title={
          <>
            Sve što možete
            <br />
            <em className="font-light italic text-oxblood">da zašijete</em> na meru.
          </>
        }
        intro="Jedan atelje za obećanja, svakodnevicu i scenu. Od venčanice koja se pamti do sakoa koji stoji tačno tamo gde treba — radimo komade po meri, ali i prepravke koje produžavaju život omiljenoj garderobi."
        meta={["4 usluge", "Mere uživo", "Probe po dogovoru"]}
      />

      <section className="border-b border-line bg-cream">
        <div className="wrap grid gap-px sm:grid-cols-2 lg:grid-cols-4" aria-label="Brzi prelaz na usluge">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`#${service.slug}`}
              className="group flex items-baseline justify-between gap-4 border-t border-line py-5 pr-6 transition-colors hover:text-oxblood sm:border-t-0 sm:border-l sm:px-6 lg:first:border-l-0 lg:first:pl-0"
            >
              <span>
                <span className="font-mono text-[0.62rem] tracking-[0.14em] text-oxblood">
                  {service.number}
                </span>
                <span className="mt-1.5 block font-display text-[1.2rem] leading-tight">
                  {service.title}
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-oxblood"
                strokeWidth={1.5}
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
              index % 2 === 1 ? "bg-cream" : "bg-bone"
            }`}
          >
            <div className="wrap py-16 sm:py-20 lg:py-28">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
                <div
                  className={`relative aspect-[4/5] overflow-hidden bg-sand lg:col-span-5 ${
                    reversed ? "lg:order-2" : ""
                  }`}
                  data-reveal
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    loading={index === 0 ? "eager" : undefined}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 inline-flex h-10 min-w-10 items-center justify-center bg-bone/90 px-2 font-mono text-[0.66rem] tracking-[0.14em] text-ink backdrop-blur-sm">
                    {service.number}
                  </span>
                </div>

                <div className={`lg:col-span-7 ${reversed ? "lg:order-1" : ""}`} data-reveal>
                  <p className="eyebrow text-oxblood">Usluga {service.number}</p>
                  <h2 className="mt-4 font-display text-[clamp(2.2rem,4.3vw,3.9rem)] leading-[0.98] tracking-[-0.03em]">
                    {service.title}
                  </h2>
                  <p className="mt-6 max-w-2xl text-[1rem] leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <div className="mt-8 grid gap-7 border-t border-line pt-7 sm:grid-cols-2">
                    <div>
                      <h3 className="mono-label text-muted">Šta uključuje</h3>
                      <ul className="mt-4 space-y-2.5">
                        {service.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-oxblood"
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="mono-label text-muted">Okvirni rok</h3>
                      <p className="mt-4 font-display text-[2rem] leading-none tracking-[-0.02em]">
                        {serviceTimeframes[service.slug]}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        Tačan rok dobijate na konsultaciji, na osnovu modela, tkanine i
                        broja proba.
                      </p>
                    </div>
                  </div>

                  <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Link
                      href={`/kontakt?usluga=${service.slug}`}
                      className="btn btn-primary"
                    >
                      {service.ctaLabel}
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                    </Link>
                    <a
                      href="#mini-vodic"
                      className="btn btn-outline"
                    >
                      Nisam siguran — vodič
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {/* Mini vodic */}
      <section id="mini-vodic" className="scroll-mt-[calc(var(--header-h)+1.5rem)] section bg-bone">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow flex items-center gap-3 text-oxblood">
              <span className="inline-block h-px w-8 bg-oxblood" aria-hidden="true" />
              Mini vodič
            </p>
            <h2 className="section-title mt-5">
              Izaberite pravu
              <br />
              uslugu u tri koraka.
            </h2>
            <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-muted">
              Nije potrebno da znate tačan naziv usluge. Recite nam šta imate i
              kakav vam je rok, a vodič će predložiti polaznu tačku. Odluka uvek
              ostaje vaša.
            </p>

            <dl className="mt-9 space-y-5 border-t border-line pt-7 text-sm">
              {timeframes.map((item) => (
                <div key={item.label} className="grid grid-cols-[1fr_auto] gap-x-4">
                  <dt className="text-muted">{item.label}</dt>
                  <dd className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ink">
                    {item.time}
                  </dd>
                  <dd className="col-span-2 mt-1 text-xs leading-relaxed text-muted">
                    {item.note}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <ServiceQuiz />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Konsultacija"
        title="Nije sigurno koja usluga? To ćemo rešiti na razgovoru."
        description="Recite nam šta vam treba i za kada. Predložićemo termin i okvirni rok — bez obaveze."
      />
      <RevealObserver />
    </>
  )
}
