"use client"

import { useMemo, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { AlertCircle, ArrowUpRight, Check, Copy, Phone } from "lucide-react"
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
  const summaryRef = useRef<HTMLDivElement>(null)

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
      `Zdravo! Ja sam ${name.trim() || "…"}.`,
      `Zanima me: ${serviceLabel || "…"}.`,
    ]
    if (garment.trim()) lines.push(`Tip odeće: ${garment.trim()}.`)
    if (eventDate) lines.push(`Datum događaja: ${eventDate}.`)
    if (message.trim()) lines.push(`Poruka: ${message.trim()}`)
    return lines.join("\n")
  }, [name, serviceLabel, garment, eventDate, message])

  const waHref = useMemo(() => whatsappHref(composedMessage), [composedMessage])

  const focusField = (field: "name" | "service") => {
    if (field === "name") nameRef.current?.focus()
    else serviceRef.current?.focus()
  }

  const validate = () => {
    const next: Errors = {}
    if (!name.trim()) next.name = "Upišite vaše ime."
    if (!service) next.service = "Izaberite uslugu ili „nisam siguran”."
    setErrors(next)
    if (next.name || next.service) {
      window.requestAnimationFrame(() => summaryRef.current?.focus())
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
      className="card-surface shadow-soft p-5 sm:p-7 lg:p-8"
      onSubmit={(event) => event.preventDefault()}
      noValidate
      aria-label="Forma za zakazivanje termina"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="pill">
            <span className="pill-dot" aria-hidden="true" />
            Zakažite termin
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,3.3vw,2.8rem)] leading-[0.98] tracking-[-0.015em]">
            Pošaljite upit za <em className="italic text-thread">nekoliko trenutaka</em>
          </h2>
        </div>
        <span
          className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-thread/10 text-thread sm:inline-flex"
          aria-hidden="true"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </span>
      </div>

      {errors.name || errors.service ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="booking-error-title"
          className="mt-6 rounded-2xl border border-[#b3261e]/25 bg-[#b3261e]/[0.06] p-4 outline-none"
        >
          <p
            id="booking-error-title"
            className="flex items-center gap-2 text-sm font-semibold text-[#8f1d16]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
            Proverite označena polja
          </p>
          <ul className="mt-2 space-y-1 pl-6 text-sm text-[#8f1d16]">
            {errors.name ? (
              <li>
                <a
                  href="#booking-name"
                  onClick={(event) => {
                    event.preventDefault()
                    focusField("name")
                  }}
                  className="underline underline-offset-4"
                >
                  {errors.name}
                </a>
              </li>
            ) : null}
            {errors.service ? (
              <li>
                <a
                  href="#booking-service"
                  onClick={(event) => {
                    event.preventDefault()
                    focusField("service")
                  }}
                  className="underline underline-offset-4"
                >
                  {errors.service}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}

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
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
          />
          {errors.name ? (
            <p id="error-name" className="mt-2 text-xs font-medium text-[#8f1d16]" role="alert">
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
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' fill='none'%3E%3Cpath d='m3 5 4 4 4-4' stroke='%23191512' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
            }}
            value={service}
            onChange={(event) => {
              setService(event.target.value)
              if (errors.service) setErrors((current) => ({ ...current, service: undefined }))
            }}
            aria-required="true"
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
            <p id="error-service" className="mt-2 text-xs font-medium text-[#8f1d16]" role="alert">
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
            className="input min-h-[7.5rem] resize-y"
            placeholder="Ukratko opišite ideju, stanje komada ili pitanje. Ako nemate tačan datum, napišite okvirno."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </div>
      </div>

      <div className="mt-6 rounded-2xl rounded-tl-md bg-linen p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="label text-muted">Pregled poruke</p>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <WhatsAppIcon className="h-3.5 w-3.5 text-thread" />
            WhatsApp
          </span>
        </div>
        <p className="mt-2 whitespace-pre-wrap break-words text-[0.95rem] leading-relaxed text-ink/90">
          {composedMessage}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onWhatsAppClick}
          className="btn btn-primary sm:flex-1"
        >
          <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
          Pošalji na WhatsApp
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

      <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={siteConfig.phoneHref}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-ink no-underline transition-colors hover:text-thread"
        >
          <Phone className="h-3.5 w-3.5 text-thread" strokeWidth={1.6} aria-hidden="true" />
          Pozovite: {siteConfig.phoneDisplay}
        </a>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          Podaci iz forme se ne čuvaju na sajtu. Klikom na WhatsApp otvara se vaša
          aplikacija sa gotovom porukom koju šaljete direktno ateljeu.
        </p>
      </div>
    </form>
  )
}
