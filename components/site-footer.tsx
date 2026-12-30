import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { Logo } from "@/components/logo"
import { StitchIcon } from "@/components/icons"
import { navLinks, services, siteConfig, whatsappHref } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="on-dark dark-section relative overflow-hidden border-t border-thread/70 bg-coal text-bone">
      <div className="wrap pb-8 pt-12 sm:pb-12 sm:pt-16 lg:pb-16 lg:pt-20">
        <div className="flex flex-col gap-8 border-b border-bone/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Logo light />
            <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-bone/70">
              Atelje za šivenje i krojenje po meri. Venčanice, svečane haljine, muška
              odeća, prepravke, kostimi i uniforme — rađeni pažljivo, po vašoj meri.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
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

          <div className="flex items-center gap-4 text-brass">
            <StitchIcon className="w-16 shrink-0 text-thread-bright" />
            <span className="font-display text-[1.5rem] italic leading-none text-bone/85 sm:text-[1.8rem]">
              Od mere do šava.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-6 border-b border-bone/12 py-6 sm:gap-x-10 sm:gap-y-8 sm:py-10 lg:grid-cols-4 lg:gap-10 lg:py-12">
          <div>
            <h2 className="label uppercase tracking-[0.16em] text-brass">
              Usluge
            </h2>
            <ul className="mt-2 text-sm text-bone/72 sm:mt-3">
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
            <h2 className="label uppercase tracking-[0.16em] text-brass">
              Sajt
            </h2>
            <ul className="mt-2 text-sm text-bone/72 sm:mt-3">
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
            <h2 className="label uppercase tracking-[0.16em] text-brass">
              Kontakt
            </h2>
            <ul className="mt-2 text-sm text-bone/72 sm:mt-3">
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
                  className="inline-flex min-h-11 items-center gap-2.5 break-words no-underline transition-colors hover:text-bone"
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
            <h2 className="label uppercase tracking-[0.16em] text-brass">
              Radno vreme
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-bone/72 sm:mt-5">
              {siteConfig.hours}
              <br />
              Radimo po zakazanim terminima kako bi svaka konsultacija dobila dovoljno
              vremena.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-xs text-bone/60 sm:flex-row sm:items-center sm:justify-between">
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
