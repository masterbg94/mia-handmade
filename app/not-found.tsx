import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Eyebrow } from "@/components/shared"

export default function NotFound() {
  return (
    <section className="dark-section relative flex min-h-[100svh] items-center overflow-hidden bg-graphite text-chalk">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 border-l border-chalk/15 lg:block"
      />
      <div className="wrap relative py-28">
        <Eyebrow>Greška 404</Eyebrow>
        <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.98] tracking-[-0.03em] [font-weight:560]">
          Ovaj komad nije na našem kroju.
        </h1>
        <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-chalk">
          Stranica koju tražite ne postoji ili je premeštena. Vratite se na
          početnu ili nas kontaktirajte — uputićemo vas gde treba.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-light">
            Na početnu
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </Link>
          <Link href="/kontakt" className="btn btn-ghost-light">
            Kontakt
          </Link>
        </div>
      </div>
    </section>
  )
}
