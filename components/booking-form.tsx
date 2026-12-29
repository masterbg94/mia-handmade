"use client"

import { useMemo, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { ArrowUpRight, Check, Copy, Phone } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons"
import { services, siteConfig, whatsappHref, type ServiceSlug } from "@/lib/site"

type Errors = {
  name?: string
  service?: string
}

export function BookingForm() {
  const searchParams = useSearchParams()
  const [name, setName] = useState("")
  const [service, setService] = useState(() => {
    const serviceParam = searchParams.get("usluga")
    if (
      serviceParam &&
      (serviceParam === "konsultacija" ||
        services.some((item) => item.slug === serviceParam))
    ) {
      return serviceParam
    }
    return ""
  })
  const [garment, setGarment] = useState("")
  const [eventDate, setEventDate] = useState("")
  const [message, setMessage] = useState(() => searchParams.get("poruka") ?? "")
  const [errors, setErrors] = useState<Errors>({})
  const [copied, setCopied] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const serviceRef = useRef<HTMLSelectElement>(null)

  const serviceLabel = useMemo(() => {
    if (service === "konsultacija") return "Konsultacija / nisam siguran"
    if (service) {
      const found = services.find((item) => item.slug === (service as ServiceSlug))
      if (found) return found.title
    }
    return ""
  }, [service])

  const composedMessage = useMemo(() => {
    const lines = [
      `Zdravo! Zovem se ${name.trim() || "…"}.`,
      `Zanima me: ${serviceLabel || "…"}.`,
    ]
    if (garment.trim()) lines.push(`Tip odeće: ${garment.trim()}.`)
    if (eventDate) lines.push(`Datum događaja: ${eventDate}.`)
    if (message.trim()) lines.push(`Poruka: ${message.trim()}`)
    return lines.join("\n")
  }, [name, serviceLabel, garment, eventDate, message])

  const waHref = useMemo(() => whatsappHref(composedMessage), [composedMessage])

  const validate = () => {
    const next: Errors = {}
    if (!name.trim()) next.name = "Upišite vaše ime."
    if (!service) next.service = "Izaberite uslugu ili „nisam siguran”."
    setErrors(next)
    if (next.name) {
      nameRef.current?.focus()
      return false
    }
    if (next.service) {
      serviceRef.current?.focus()
      return false
    }
    return true
  }

  const onWhatsAppClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validate()) event.preventDefault()
  }

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <form
      className="border border-line bg-cream p-6 sm:p-8"
      onSubmit={(event) => event.preventDefault()}
      noValidate
      aria-label="Forma za zakazivanje termina"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="eyebrow text-oxblood">Zakažite termin</p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.02] tracking-[-0.02em]">
            Pošaljite upit za nekoliko trenutaka
          </h2>
        </div>
        <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-oxblood sm:inline-flex">
          <WhatsAppIcon className="h-5 w-5" />
        </span>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-name" className="field-label">
            Ime *
          </label>
          <input
            ref={nameRef}
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            className="input"
            placeholder="Vaše ime"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              if (errors.name) setErrors((current) => ({ ...current, name: undefined }))
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
          />
          {errors.name ? (
            <p id="error-name" className="mt-2 text-xs text-[#a32929]" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="booking-service" className="field-label">
            Usluga *
          </label>
          <select
            ref={serviceRef}
            id="booking-service"
            name="service"
            className="input appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' fill='none'%3E%3Cpath d='m3 5 4 4 4-4' stroke='%231A1714' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
            }}
            value={service}
            onChange={(event) => {
              setService(event.target.value)
              if (errors.service) setErrors((current) => ({ ...current, service: undefined }))
            }}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "error-service" : undefined}
          >
            <option value="">Izaberite uslugu</option>
            {services.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
            <option value="konsultacija">Nisam siguran — treba mi savet</option>
          </select>
          {errors.service ? (
            <p id="error-service" className="mt-2 text-xs text-[#a32929]" role="alert">
              {errors.service}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="booking-garment" className="field-label">
            Tip odeće <span className="optional">(opciono)</span>
          </label>
          <input
            id="booking-garment"
            name="garment"
            type="text"
            className="input"
            placeholder="npr. venčanica, sako, pantalone"
            value={garment}
            onChange={(event) => setGarment(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="booking-date" className="field-label">
            Datum događaja ili rok <span className="optional">(opciono)</span>
          </label>
          <input
            id="booking-date"
            name="eventDate"
            type="date"
            className="input"
            value={eventDate}
            onChange={(event) => setEventDate(event.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="booking-message" className="field-label">
            Poruka <span className="optional">(opciono)</span>
          </label>
          <textarea
            id="booking-message"
            name="message"
            className="input min-h-[7rem] resize-y"
            placeholder="Ukratko opišite ideju, stanje komada ili pitanje. Ako nemate tačan datum, napišite okvirno."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </div>
      </div>

      <div className="mt-7 border border-line bg-bone/60 p-4">
        <p className="mono-label text-muted">Pregled poruke</p>
        <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-ink/85">
          {composedMessage}
        </p>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onWhatsAppClick}
          className="btn btn-primary"
        >
          <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
          Otvori WhatsApp sa porukom
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
        </a>
        <button type="button" onClick={copyMessage} className="btn btn-outline">
          {copied ? (
            <Check className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          )}
          {copied ? "Kopirano" : "Kopiraj poruku"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "Poruka je kopirana." : ""}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
        <a
          href={siteConfig.phoneHref}
          className="inline-flex min-h-11 items-center gap-2 no-underline transition-colors hover:text-oxblood"
        >
          <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          Pozovite: {siteConfig.phoneDisplay}
        </a>
        <a
          href={siteConfig.viberHref}
          className="inline-flex min-h-11 items-center gap-2 no-underline transition-colors hover:text-oxblood"
        >
          <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          Viber
        </a>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-muted">
        Podaci iz forme se ne čuvaju na sajtu. Klikom na WhatsApp otvara se vaša
        aplikacija sa gotovom porukom koju šaljete direktno ateljeu. Ako WhatsApp ne
        radi, kopirajte poruku i pošaljite je na telefon ili email.
      </p>
    </form>
  )
}
