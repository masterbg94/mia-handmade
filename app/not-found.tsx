import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-coal text-bone">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[40rem] w-[40rem] rounded-full border border-bone/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-16 h-[24rem] w-[24rem] rounded-full border border-dashed border-bone/10"
      />
      <div className="wrap relative py-32">
        <p className="eyebrow flex items-center gap-3 text-brass">
          <span className="inline-block h-px w-8 bg-brass" aria-hidden="true" />
          Greška 404
        </p>
        <p className="mt-8 font-display text-[clamp(5rem,18vw,13rem)] leading-[0.85] tracking-[-0.05em] text-bone/15">
          404
        </p>
        <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.98] tracking-[-0.03em]">
          Ovaj komad nije na našem kroju.
        </h1>
        <p className="mt-6 max-w-lg text-[0.98rem] leading-relaxed text-bone/65">
          Stranica koju tražite ne postoji ili je premeštena. Vratite se na
          početnu ili nas kontaktirajte — uputićemo vas gde treba.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-light">
            Na početnu
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </Link>
          <Link href="/kontakt" className="btn btn-ghost-light">
            Kontakt
          </Link>
        </div>
      </div>
    </section>
  )
}
