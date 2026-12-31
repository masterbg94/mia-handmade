import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { Logo } from "@/components/logo"
import { FooterClose } from "@/components/footer-close"
import { services, siteConfig, siteLinks } from "@/lib/site"

export function SiteFooter() {
  const footerLinks = siteLinks.filter((link) => link.href !== "/usluge")

  return (
    <footer className="baize-section bg-baize text-chalk">
      <FooterClose />
      <div className="wrap pb-7 pt-12 sm:pb-10 sm:pt-14 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-chalk">
              Atelje za šivenje i krojenje po meri — venčanice, svečane haljine,
              muška odeća, prepravke, kostimi i uniforme.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="label uppercase tracking-[0.14em] text-brass">Usluge</h2>
            <ul className="mt-3 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/usluge#${service.slug}`}
                    className="inline-flex min-h-11 items-center no-underline transition-colors hover:underline"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="label uppercase tracking-[0.14em] text-brass">Sajt</h2>
            <ul className="mt-3 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center no-underline transition-colors hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="label uppercase tracking-[0.14em] text-brass">Kontakt</h2>
            <ul className="mt-3 text-sm">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2.5 no-underline transition-colors hover:underline"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="inline-flex min-h-11 items-center gap-2.5 break-all no-underline transition-colors hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex min-h-11 items-start gap-2.5 pt-2.5">
                <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                <span>{siteConfig.postalAddress}</span>
              </li>
              <li className="pt-1 text-sm">{siteConfig.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-chalk/15 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.name}. Sva prava zadržana.</p>
          <p className="sm:text-right">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
