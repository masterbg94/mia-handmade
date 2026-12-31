import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Eyebrow, PageHero } from "@/components/shared"
import { FaqSearch } from "@/components/faq-search"
import { faqs, siteConfig, whatsappHref } from "@/lib/site"

export const metadata: Metadata = {
  title: "Česta pitanja",
  description:
    "Odgovori na česta pitanja o zakazivanju termina, rokovima izrade, tkaninama, merama, cenama i prepravkama u ateljeu Mia handmade.",
  alternates: { canonical: "/faq" },
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
}

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Česta pitanja"
        title={
          <>
            Sve što biste
            <br />
            mogli da pitate.
          </>
        }
        intro="Termini, rokovi, tkanine, mere, cene. Ovde su odgovori na pitanja koja dobijamo najčešće. Ako nešto nedostaje, javite se — odgovaramo lično."
      />

      <section className="section bg-chalk">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <FaqSearch faqs={faqs} />
          </div>

          <aside className="lg:col-span-4">
            <div className="card-surface p-6 sm:p-8 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <Eyebrow>Ipak vas nešto zanima?</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,2.6vw,2.4rem)] leading-[1.03] tracking-[-0.02em] [font-weight:540]">
                Nema glupih pitanja.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Pišite nam na WhatsApp, pozovite ili pošaljite upit kroz formu.
                Odgovorićemo vam iskreno i reći da li možemo da pomognemo.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Pišite na WhatsApp
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
                <a href={siteConfig.phoneHref} className="btn btn-outline">
                  {siteConfig.phoneDisplay}
                </a>
              </div>
              <a
                href={siteConfig.emailHref}
                className="text-link mt-4 break-all text-graphite"
              >
                {siteConfig.email}
              </a>
              <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                Za zakazivanje termina možete{" "}
                <Link href="/kontakt" className="underline underline-offset-2">
                  popuniti i kratku formu
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  )
}
