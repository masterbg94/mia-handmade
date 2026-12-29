import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { Logo } from "@/components/logo"
import { StitchIcon } from "@/components/icons"
import { navLinks, services, siteConfig, whatsappHref } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="dark-section bg-coal text-bone">
      <div className="wrap pb-24 pt-16 sm:pt-20">
        <div className="flex flex-col gap-10 border-b border-bone/12 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Logo light />
            <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-bone/68">
              Atelje za šivenje i krojenje po meri. Venčanice, svečane haljine, muška
              odeća, prepravke, kostimi i uniforme — rađeni pažljivo, po vašoj meri.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href="/kontakt" className="btn btn-light">
                Zakažite termin
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-light"
              >
                Pišite na WhatsApp
              </a>
            </div>
          </div>

          <div className="hidden items-center gap-3 text-brass lg:flex">
            <StitchIcon className="w-24" />
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em]">
              Od mere do šava
            </span>
          </div>
        </div>

        <div className="grid gap-10 border-b border-bone/12 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="font-mono text-[0.63rem] uppercase tracking-[0.16em] text-brass">
              Usluge
            </h2>
            <ul className="mt-3 text-sm text-bone/72">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/usluge#${service.slug}`}
                    className="inline-flex min-h-11 items-center no-underline transition-colors hover:text-bone"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[0.63rem] uppercase tracking-[0.16em] text-brass">
              Sajt
            </h2>
            <ul className="mt-3 text-sm text-bone/72">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center no-underline transition-colors hover:text-bone"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[0.63rem] uppercase tracking-[0.16em] text-brass">
              Kontakt
            </h2>
            <ul className="mt-3 text-sm text-bone/72">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2.5 no-underline transition-colors hover:text-bone"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="inline-flex min-h-11 items-center gap-2.5 break-all no-underline transition-colors hover:text-bone"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </li>
              {siteConfig.instagramUrl ? (
                <li>
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center no-underline transition-colors hover:text-bone"
                  >
                    Instagram {siteConfig.instagramHandle}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[0.63rem] uppercase tracking-[0.16em] text-brass">
              Radno vreme
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-bone/72">
              {siteConfig.hours}
              <br />
              Radimo po zakazanim terminima kako bi svaka konsultacija dobila dovoljno
              vremena.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-bone/60">
              Tačna adresa, mapa i radno vreme biće dodati uskoro.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-[0.7rem] text-bone/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.name}. Sva prava zadržana.
          </p>
          <p className="max-w-xl sm:text-right">
            Fotografije i pojedini tekstovi su ilustrativni do postavljanja autorskih
            radova i konačnih informacija.
          </p>
        </div>
      </div>
    </footer>
  )
}
