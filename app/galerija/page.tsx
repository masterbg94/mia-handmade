import type { Metadata } from "next"
import { GalleryGrid } from "@/components/gallery-grid"
import { JsonLd } from "@/components/json-ld"
import { PageHero } from "@/components/shared"
import { galleryGraph } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"

const title = "Galerija radova"
const description =
  "Pregled radova ateljea Mia handmade: venčanice, svečane haljine, muška odeća i detalji. Otvorite fotografiju i pregledajte kroj i detalj."

export const metadata: Metadata = pageMetadata({
  path: "/galerija",
  title,
  description,
})

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={galleryGraph({ title, description })} />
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
