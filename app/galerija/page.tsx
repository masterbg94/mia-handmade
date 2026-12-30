import type { Metadata } from "next"
import { PageHero } from "@/components/shared"
import { GalleryGrid } from "@/components/gallery-grid"

export const metadata: Metadata = {
  title: "Galerija radova",
  description:
    "Pregled radova ateljea Mia handmade: venčanice, svečane haljine, muška odeća i detalji. Otvorite fotografiju i pregledajte kroj i detalj.",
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
            da pokažemo.
          </>
        }
        intro="Izbor fotografija koje pokazuju naš pristup kroju, tkanini i detalju. Otvorite fotografiju i pregledajte rad izbliza."
      />

      <section className="bg-chalk pb-16 pt-8 sm:pt-10">
        <div className="wrap">
          <GalleryGrid />
        </div>
      </section>
    </>
  )
}
