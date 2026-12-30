"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { WhatsAppIcon } from "@/components/icons"
import { whatsappHref } from "@/lib/site"

export function WhatsAppFloat() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (pathname === "/kontakt") return null

  return (
    <a
      href={whatsappHref("Zdravo! Zanima me termin u Mia handmade ateljeu.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pišite nam na WhatsApp"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed bottom-5 right-5 z-30 hidden h-12 w-12 items-center justify-center gap-2.5 rounded-full border border-paper/25 bg-thread text-[#fff8ee] shadow-[0_16px_36px_-14px_rgba(25,21,18,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink sm:bottom-7 sm:right-7 sm:inline-flex lg:h-auto lg:w-auto lg:min-h-12 lg:px-5 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden label tracking-[0.12em] lg:inline">
        Pišite nam
      </span>
    </a>
  )
}
