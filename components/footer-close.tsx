"use client"

import { usePathname } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import { siteConfig, whatsappHref } from "@/lib/site"

export function FooterClose() {
  const pathname = usePathname()
  if (pathname === "/kontakt") return null

  return (
    <div className="border-b border-chalk/15">
      <div className="wrap grid gap-6 py-10 sm:gap-8 sm:py-14 lg:grid-cols-12 lg:items-end lg:gap-12 lg:py-20">
        <div className="lg:col-span-7">
          <h2 className="font-display text-[clamp(2.2rem,4.6vw,4.25rem)] leading-[1.0] tracking-[-0.025em] text-chalk [font-weight:540]">
            Vaš komad počinje razgovorom.
          </h2>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              Piši na WhatsApp
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.phoneHref}
              className="text-link min-h-12 justify-center text-chalk"
            >
              Pozovi {siteConfig.phoneDisplay}
            </a>
          </div>
          <p className="text-sm text-chalk">
            Ugrinovci · {siteConfig.hours}
          </p>
        </div>
      </div>
    </div>
  )
}
