import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { Logo } from "@/components/logo"
import { FooterClose } from "@/components/footer-close"
import { InstagramIcon } from "@/components/icons"
import { services, siteConfig, siteLinks } from "@/lib/site"

export function SiteFooter() {
  const footerLinks = siteLinks.filter((link) => link.href !== "/usluge")

  return (
    <footer className="baize-section bg-baize text-chalk">
      <FooterClose />
      <div className="wrap pb-5 pt-8 sm:pb-8 sm:pt-10 lg:pt-12">
        <div className="grid grid-cols-2 gap-x-5 gap-y-6 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
          <div className="col-span-2 lg:col-span-4">
            <div className="flex items-center justify-between gap-4">
              <Logo light />
              {siteConfig.instagramUrl ? (
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram profil @${siteConfig.instagramHandle}`}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-chalk/25 text-chalk no-underline transition-colors hover:border-chalk hover:bg-chalk hover:text-baize"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              ) : null}
            </div>
            <p className="mt-2 max-w-sm text-[0.875rem] leading-relaxed text-chalk sm:mt-3 sm:text-[0.95rem]">
              Atelje za šivenje i krojenje po meri — venčanice, svečane haljine,
              muška odeća, prepravke, kostimi i uniforme.
            </p>
          </div>

          <div className="border-t border-chalk/15 pt-4 lg:col-span-3 lg:border-0 lg:pt-0">
            <h2 className="label uppercase tracking-[0.14em] text-brass">Usluge</h2>
            <ul className="mt-0.5 text-[0.875rem] lg:mt-1 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/usluge#${service.slug}`}
                    className="flex min-h-9 items-center py-0.5 leading-snug no-underline transition-colors hover:underline"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-chalk/15 pt-4 lg:col-span-2 lg:border-0 lg:pt-0">
            <h2 className="label uppercase tracking-[0.14em] text-brass">Sajt</h2>
            <ul className="mt-0.5 text-[0.875rem] lg:mt-1 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-9 items-center no-underline transition-colors hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 border-t border-chalk/15 pt-4 lg:col-span-3 lg:border-0 lg:pt-0">
            <h2 className="label uppercase tracking-[0.14em] text-brass">Kontakt</h2>
            <ul className="mt-0.5 grid grid-cols-2 gap-x-5 text-[0.8125rem] lg:mt-1 lg:block lg:text-sm">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="flex min-h-9 items-center gap-2.5 no-underline transition-colors hover:underline"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="flex min-h-9 items-center gap-2.5 break-all no-underline transition-colors hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex min-h-9 items-start gap-2.5 pt-1.5">
                <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                <span>{siteConfig.postalAddress}</span>
              </li>
              <li className="flex min-h-9 items-start gap-2.5 pt-1.5 text-chalk/80">
                <span>{siteConfig.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-1.5 border-t border-chalk/15 pt-4 text-xs sm:mt-7 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-5">
          <p>© {siteConfig.name}. Sva prava zadržana.</p>
          <p className="sm:text-right">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
