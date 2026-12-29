import { WhatsAppIcon } from "@/components/icons"
import { whatsappHref } from "@/lib/site"

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappHref("Zdravo! Zanima me termin u Mia handmade ateljeu.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pišite nam na WhatsApp"
      className="fixed bottom-5 right-5 z-30 hidden h-12 w-12 items-center justify-center gap-2.5 rounded-full border border-bone/25 bg-oxblood text-bone shadow-[0_10px_30px_rgba(36,27,24,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink sm:bottom-7 sm:right-7 sm:inline-flex lg:h-auto lg:w-auto lg:min-h-12 lg:px-5"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden label tracking-[0.12em] lg:inline">
        Pišite nam
      </span>
    </a>
  )
}
