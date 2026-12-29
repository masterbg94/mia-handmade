import { WhatsAppIcon } from "@/components/icons"
import { whatsappHref } from "@/lib/site"

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappHref("Zdravo! Zanima me termin u Mia handmade ateljeu.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pišite nam na WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-full border border-bone/25 bg-oxblood text-bone shadow-[0_10px_30px_rgba(26,23,20,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink sm:bottom-7 sm:right-7 lg:h-auto lg:w-auto lg:min-h-12 lg:px-5"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden font-mono text-[0.64rem] font-medium uppercase tracking-[0.12em] lg:inline">
        Pišite nam
      </span>
    </a>
  )
}
