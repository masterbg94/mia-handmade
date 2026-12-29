import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { CtaBand, PageHero } from "@/components/shared"
import { GalleryGrid } from "@/components/gallery-grid"
import { BeforeAfter } from "@/components/before-after"
import { beforeAfterPairs } from "@/lib/site"
import { RevealObserver } from "@/components/reveal-observer"

export const metadata: Metadata = {
  title: "Galerija radova",
  description:
    "Pregled radova ateljea Mia handmade: venčanice, svečane haljine, muška odeća, prepravke i kostimi. Filtrirajte po kategoriji i pogledajte poređenja pre i posle.",
  alternates: { canonical: "/galerija" },
}

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Galerija"
        title={
          <>
            Radovi koje volimo
            <br />
            <em className="font-light italic text-oxblood">da pokažemo.</em>
          </>
        }
        intro="Izbor fotografija koje ilustruju naš pristup kroju, tkanini i detalju. Filtrirajte po kategoriji, otvorite uvećani prikaz ili uporedite stanje pre i posle prepravke."
        meta={["Izbor radova", "Po kategorijama", "Pre / posle"]}
      />

      <section className="section bg-bone">
        <div className="wrap">
          <GalleryGrid />
          <p className="mt-7 max-w-2xl text-xs leading-relaxed text-muted">
            Napomena: fotografije u galeriji su trenutno ilustrativne i preuzete iz
            slobodnih izvora. Biće zamenjene autorskim fotografijama stvarnih radova
            iz ateljea.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-blush">
        <div className="wrap py-12 sm:py-20 lg:py-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div data-reveal>
              <p className="eyebrow flex items-center gap-3 text-oxblood">
                <span className="inline-block h-px w-8 bg-rosewood" aria-hidden="true" />
                Pre i posle
              </p>
              <h2 className="section-title mt-5 max-w-2xl">
                Isti komad, nova mera.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted" data-reveal>
              Pomerite klizač da vidite razliku. Prikazi su ilustrativni dok ne
              stignu fotografije iz ateljea.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 lg:grid-cols-2">
            {beforeAfterPairs.map((pair, index) => (
              <div
                key={pair.id}
                className={index === 0 ? "lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-4xl" : ""}
                data-reveal
              >
                <BeforeAfter pair={pair} />
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:gap-4" data-reveal>
            <Link href="/kontakt" className="btn btn-primary">
              Zakažite termin za prepravku
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
            <Link href="/usluge#prepravke-i-sirenje" className="btn btn-outline">
              Više o prepravkama
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Vaš red"
        title="Sledeći komad u galeriji može biti vaš."
        description="Recite nam ideju, pošaljite fotografiju ili donesite komad na konsultaciju. Predložićemo kako da ga ostvarimo."
      />
      <RevealObserver />
    </>
  )
}
