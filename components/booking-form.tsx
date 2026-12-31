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
  const serviceParam = searchParams.get("usluga")
  const messageParam = searchParams.get("poruka")

  const [name, setName] = useState("")
  const [service, setService] = useState(() => {
    if (
      serviceParam &&
      (serviceParam === "konsultacija" ||
        services.some((item) => item.slug === serviceParam))
    ) {
      return serviceParam
    }
    return ""
  })
  const [eventDate, setEventDate] = useState("")
  const [message, setMessage] = useState(() => messageParam ?? "")
  const [errors, setErrors] = useState<Errors>({})
  const [copied, setCopied] = useState(false)
  const [failedMessage, setFailedMessage] = useState<string | null>(null)
  const [lastServiceParam, setLastServiceParam] = useState(serviceParam)
  const [lastMessageParam, setLastMessageParam] = useState(messageParam)
  const nameRef = useRef<HTMLInputElement>(null)
  const serviceRef = useRef<HTMLSelectElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)

  if (lastServiceParam !== serviceParam) {
    setLastServiceParam(serviceParam)
    if (
      serviceParam &&
      (serviceParam === "konsultacija" ||
        services.some((item) => item.slug === serviceParam))
    ) {
      setService(serviceParam)
    }
  }

  if (lastMessageParam !== messageParam) {
    setLastMessageParam(messageParam)
    if (messageParam !== null) setMessage(messageParam)
  }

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
    if (eventDate.trim()) lines.push(`Datum događaja ili rok: ${eventDate.trim()}.`)
    if (message.trim()) lines.push(`Poruka: ${message.trim()}`)
    return lines.join("\n")
  }, [name, serviceLabel, eventDate, message])

  const waHref = useMemo(() => whatsappHref(composedMessage), [composedMessage])
  const showDirectLink = failedMessage === composedMessage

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

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return
    const opened = window.open(waHref, "_blank")
    if (!opened) {
      setFailedMessage(composedMessage)
      return
    }
    setFailedMessage(null)
    opened.opener = null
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
      className="card-surface p-5 sm:p-7 lg:p-8"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Forma za zakazivanje termina"
    >
      <div className="border-b border-line pb-5">
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1] tracking-[-0.02em] [font-weight:540]">
          Pošaljite upit za nekoliko trenutaka
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Popunite osnovne podatke i pošaljite gotovu poruku na WhatsApp.
        </p>
      </div>

      {errors.name || errors.service ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="booking-error-title"
          className="error-summary mt-5 p-4 outline-none"
        >
          <p
            id="booking-error-title"
            className="flex items-center gap-2 text-sm font-semibold text-error"
          >
            <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
            Proverite označena polja
          </p>
          <ul className="mt-2 space-y-1 pl-6 text-sm text-error">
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
            <p id="error-name" className="mt-2 text-xs font-medium text-error" role="alert">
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
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' fill='none'%3E%3Cpath d='m3 5 4 4 4-4' stroke='%23181B19' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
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
            <p id="error-service" className="mt-2 text-xs font-medium text-error" role="alert">
              {errors.service}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="booking-date" className="field-label">
            Datum događaja ili rok <span className="optional">(opciono)</span>
          </label>
          <input
            id="booking-date"
            name="eventDate"
            type="text"
            className="input"
            placeholder="npr. 20. jun ili kraj juna"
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
            placeholder="Ukratko opišite komad, šta treba da se menja ili šta želite da sašijete."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </div>
      </div>

      <div className="mt-6 border-l-2 border-baize bg-stone p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="label text-muted">Pregled WhatsApp poruke</p>
          <WhatsAppIcon className="h-4 w-4 text-baize" />
        </div>
        <p className="mt-2 whitespace-pre-wrap break-words text-[0.95rem] leading-relaxed text-graphite">
          {composedMessage}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button type="submit" className="btn btn-primary sm:flex-1">
          <WhatsAppIcon className="h-4 w-4" />
          Pošalji na WhatsApp
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </button>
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
        {showDirectLink ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-baize"
          >
            Otvori WhatsApp poruku
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          </a>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={siteConfig.phoneHref}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-graphite no-underline transition-colors hover:text-baize"
        >
          <Phone className="h-3.5 w-3.5 text-baize" strokeWidth={1.6} aria-hidden="true" />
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
