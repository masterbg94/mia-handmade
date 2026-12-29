import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { CtaBand, PageHero } from "@/components/shared"
import { Atelier3DWrapper } from "@/components/atelier-3d-wrapper"
import { RevealObserver } from "@/components/reveal-observer"

export const metadata: Metadata = {
  title: "O nama",
  description:
    "Mia handmade je atelje za šivenje i krojenje po meri. Upoznajte naš pristup, vrednosti i detalje koji stoje iza svakog sašivenog komada.",
  alternates: { canonical: "/o-nama" },
}

const principles = [
  {
    number: "01",
    title: "Mere pre svega",
    text: "Nijedan komad ne počinjemo bez razgovora i mera. Kroj nastaje prema vašoj građi, držanju i načinu na koji se krećete.",
  },
  {
    number: "02",
    title: "Tkanina se bira uživo",
    text: "Boja i pad ne mogu se proceniti sa ekrana. Materijale gledamo i dodirujemo zajedno, na svetlosti koja je najbliža onoj u kojoj ćete komad nositi.",
  },
  {
    number: "03",
    title: "Vreme je sastojak",
    text: "Dobra obrada ne može se ubrzati. Probe su tu da se korekcije urade na vreme, a završni detalji dobijaju pažnju koju zaslužuju.",
  },
  {
    number: "04",
    title: "Jasna reč",
    text: "Pre početka znate šta radimo, okvirni rok i kako se formira cena. Ako nešto ne može da se uradi kako treba, reći ćemo vam iskreno.",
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
            odeća pravi <em className="font-light italic text-oxblood">polako.</em>
          </>
        }
        intro="Mia handmade je posvećen ručnom i mašinskom šivenju po meri — od venčanica i svečanih haljina, preko muške odeće i kostima, do prepravki koje omiljenim komadima vraćaju pravu meru."
        meta={["Atelje po meri", "Ručni rad", "4 usluge"]}
      />

      {/* Story */}
      <section className="section bg-bone">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src="/images/about-studio.jpg"
                alt="Atelje sa krojačkim lutkama i radnim stolom"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-muted">
              <span>Atelje Mia handmade</span>
              <span>Ilustrativna fotografija</span>
            </div>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow flex items-center gap-3 text-oxblood">
              <span className="inline-block h-px w-8 bg-oxblood" aria-hidden="true" />
              Naš pristup
            </p>
            <h2 className="section-title mt-5">
              Odeća nije samo
              <br className="hidden sm:block" /> veličina.
            </h2>
            <div className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-muted">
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

            <div className="mt-9 border-t border-line pt-6">
              <p className="font-display text-[clamp(1.5rem,2.5vw,2.1rem)] italic leading-snug tracking-[-0.01em]">
                „Dobra odeća se ne primećuje prvo. Prvo se primeti kako se u njoj
                osećate.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3D */}
      <section className="dark-section relative overflow-hidden bg-coal text-bone">
        <div className="wrap py-20 sm:py-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-brass">
                <span className="inline-block h-px w-8 bg-brass" aria-hidden="true" />
                Pogled izbliza
              </p>
              <h2 className="section-title mt-5">
                Tri stvari koje čine
                <br className="hidden sm:block" /> razliku.
              </h2>
            </div>
            <p className="max-w-md text-[0.98rem] leading-relaxed text-bone/65 lg:col-span-5">
              Rotirajte lutku i izaberite tačku koja vas zanima. Tkanina, kroj i
              ručni rad — tri stupa svakog komada koji izlazi iz ateljea.
            </p>
          </div>

          <div className="mt-12" data-reveal>
            <Atelier3DWrapper />
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section bg-bone">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-oxblood">
                <span className="inline-block h-px w-8 bg-oxblood" aria-hidden="true" />
                Kako radimo
              </p>
              <h2 className="section-title mt-5">
                Četiri pravila
                <br className="hidden sm:block" /> kojih se držimo.
              </h2>
            </div>
            <p className="max-w-md text-[0.98rem] leading-relaxed text-muted lg:col-span-5">
              Nisu marketinška obećanja. To su stvari koje proveravamo na svakom
              komadu, od prve mere do poslednjeg peglanja.
            </p>
          </div>

          <div className="mt-12 grid gap-px sm:grid-cols-2" data-reveal-group>
            {principles.map((item) => (
              <article
                key={item.number}
                className="border border-line bg-cream p-7 sm:p-9"
              >
                <p className="font-mono text-[0.66rem] tracking-[0.16em] text-oxblood">
                  {item.number}
                </p>
                <h3 className="mt-4 font-display text-[clamp(1.6rem,2.5vw,2.2rem)] leading-[1.04] tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Image + craft */}
      <section className="border-y border-line bg-cream">
        <div className="wrap grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="relative aspect-[5/4] overflow-hidden bg-sand lg:col-span-6" data-reveal>
            <Image
              src="/images/about-cutting.jpg"
              alt="Rad na kostimu za scenu u ateljeu"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow flex items-center gap-3 text-oxblood">
              <span className="inline-block h-px w-8 bg-oxblood" aria-hidden="true" />
              Detalj
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4vw,3.6rem)] leading-[1] tracking-[-0.03em]">
              Ono što se ne vidi
              <br />
              najviše govori.
            </h2>
            <p className="mt-6 max-w-lg text-[0.98rem] leading-relaxed text-muted">
              Unutrašnji šavovi, postava, učvršćenja i završna obrada mesta su na
              kojima se prepoznaje ozbiljan rad. Kada komad obučete, ne razmišljate
              o njima — i upravo je to cilj.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/usluge" className="btn btn-primary">
                Pogledajte usluge
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
              <Link href="/proces" className="btn btn-outline">
                Kako izgleda proces
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Upoznajmo se"
        title="Dođite sa idejom. Ili samo sa radoznalošću."
        description="Konsultacija je razgovor bez obaveze. Recite nam šta vam treba i za kada, a mi ćemo predložiti termin i sledeći korak."
      />
      <RevealObserver />
    </>
  )
}
