import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { CtaBand, FaqAccordion, PageHero } from "@/components/shared"
import { faqs, siteConfig } from "@/lib/site"
import { RevealObserver } from "@/components/reveal-observer"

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
            <em className="font-light italic text-oxblood">mogli da pitate.</em>
          </>
        }
        intro="Termini, rokovi, tkanine, mere, cene. Ovde su odgovori na pitanja koja dobijamo najčešće. Ako nešto nedostaje, javite se — odgovaramo lično."
        meta={["Česta pitanja", "Jasni odgovori", "Bez obaveze"]}
      />

      <section className="section bg-bone">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <FaqAccordion items={faqs} openFirst />
          </div>

          <aside className="lg:col-span-4" data-reveal>
            <div className="border border-line bg-cream p-6 sm:p-8 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <p className="eyebrow text-oxblood">Ipak vas nešto zanima?</p>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,2.6vw,2.4rem)] leading-[1.03] tracking-[-0.02em]">
                Nema glupih pitanja.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Pišite nam na WhatsApp, pozovite ili pošaljite upit kroz formu.
                Odgovorićemo vam iskreno i reći da li možemo da pomognemo.
              </p>
              <div className="mt-7 flex flex-col gap-3">
                <Link href="/kontakt" className="btn btn-primary">
                  Pošaljite upit
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
                <a href={siteConfig.phoneHref} className="btn btn-outline">
                  {siteConfig.phoneDisplay}
                </a>
                <a href={siteConfig.emailHref} className="btn btn-outline break-all">
                  {siteConfig.email}
                </a>
              </div>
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

      <CtaBand />
      <RevealObserver />
    </>
  )
}
