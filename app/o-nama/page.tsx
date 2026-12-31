import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Eyebrow, PageHero } from "@/components/shared"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "O nama",
  description:
    "Mia handmade je atelje za šivenje i krojenje po meri. Upoznajte naš pristup, vrednosti i detalje koji stoje iza svakog sašivenog komada.",
  alternates: { canonical: "/o-nama" },
}

// Vlasnik dostavlja pravi portret i biografiju; do tada prikazujemo neutralan makro detalj.
const founderMedia = {
  image: "/images/work-bride-beads.jpg",
  alt: "Makro detalj perli i čipke na beloj haljini",
  caption: "Detalj ručne obrade — perle i čipka",
}

const principles = [
  {
    title: "Kroj po građi i držanju",
    text: "Kroj nastaje prema vašoj građi, držanju i načinu na koji se krećete — ne prema tabeli veličina.",
  },
  {
    title: "Tkanina se bira uživo",
    text: "Boja i pad se proveravaju na pravoj svetlosti, jer ono što vidite na ekranu ne govori kako tkanina pada.",
  },
  {
    title: "Probe bez žurbe",
    text: "Korekcije radimo na vreme i bez pritiska da se sve završi brzo. Komad ne predajemo dok svaki detalj nije na mestu.",
  },
  {
    title: "Jasan rok i cena",
    text: "Pre početka znate šta radimo, okvirni rok i kako se cena formira. Ako nešto ne može da se uradi kako treba, reći ćemo iskreno.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="O nama"
        title={
          <>
            Atelje u kojem se
            <br />
            odeća pravi polako.
          </>
        }
        intro="Mia handmade je posvećen ručnom i mašinskom šivenju po meri — od venčanica i svečanih haljina, preko muške odeće i kostima, do prepravki koje omiljenim komadima vraćaju pravu meru."
      />

      <section className="section bg-chalk">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone">
              <Image
                src="/images/process-pattern.jpg"
                alt="Ruke kroje papirni šnit krojačkim makazama"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Kroj i priprema šablona
            </p>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>Naš pristup</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.75rem)] leading-[1] tracking-[-0.025em] [font-weight:540]">
              Odeća nije samo veličina.
            </h2>
            <div className="mt-6 space-y-5 text-[1rem] leading-relaxed text-muted">
              <p>
                Većina ljudi zna osećaj kada komad „negde vuče”, kada ramena nisu
                na svom mestu ili kada struk treba malo drugačije. Upravo ti
                detalji odlučuju kako se osećate u odeći — i zato je naš posao da
                ih rešimo pre nego što komad napusti atelje.
              </p>
              <p>
                Radimo sa ljudima koji dolaze sa jasnom idejom, ali i sa onima
                koji samo znaju da im nešto treba. Volimo oba razgovora. Na prvom
                terminu slušamo, gledamo tkanine, merimo i predlažemo — bez
                pritiska da se odlučite istog dana.
              </p>
              <p>
                Neke stvari radimo ručno jer tako treba. Neke mašinski jer je tako
                preciznije. Rezultat je uvek isti: komad koji ste vi birali, u
                kojem se prepoznajete i koji ćete želeti da nosite.
              </p>
            </div>

            <blockquote className="mt-8 border-l-2 border-baize pl-5">
              <p className="font-display text-[clamp(1.5rem,2.5vw,2.1rem)] italic leading-snug tracking-[-0.01em] text-graphite">
                „Dobra odeća se ne primećuje prvo. Prvo se primeti kako se u njoj
                osećate.”
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-stone">
        <div className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-chalk">
              <Image
                src={founderMedia.image}
                alt={founderMedia.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {founderMedia.caption}
            </p>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>Iza imena</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.75rem)] leading-[1] tracking-[-0.025em] [font-weight:540]">
              Zanat iza imena Mia handmade.
            </h2>
            <div className="mt-6 space-y-5 text-[1rem] leading-relaxed text-muted">
              <p>
                Mia handmade je atelje u Ugrinovcima u kojem se komadi kreiraju i
                izrađuju po meri — od venčanica i svečanih haljina do muške odeće,
                prepravki i kostima.
              </p>
              <p>
                Termini se zakazuju po dogovoru. Na prvom susretu prolazimo kroz
                materijale, mere i željeni rezultat, a zatim dogovaramo probe i
                okvirni rok. Fokus je na ručnoj završnoj obradi, krojenju po
                građi i probama koje omogućavaju da komad legne tačno kako treba.
              </p>
            </div>
            <dl className="mt-8 border-t border-line">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-3">
                <dt className="label text-muted">Lokacija</dt>
                <dd className="text-[0.95rem] text-graphite">{siteConfig.postalAddress}</dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-3">
                <dt className="label text-muted">Termini</dt>
                <dd className="text-[0.95rem] text-graphite">{siteConfig.hours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section bg-chalk">
        <div className="wrap">
          <div className="max-w-2xl">
            <Eyebrow>Kako radimo</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.75rem)] leading-[1] tracking-[-0.025em] [font-weight:540]">
              Četiri pravila kojih se držimo.
            </h2>
          </div>

          <div className="mt-10 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => (
              <article
                key={item.title}
                className="border-b border-line py-6 sm:px-6 lg:border-b-0 lg:border-l lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
              >
                <h3 className="font-display text-[1.5rem] leading-tight [font-weight:540]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/usluge" className="btn btn-primary">
              Pogledajte usluge
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <Link href="/proces" className="btn btn-outline">
              Kako izgleda proces
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
