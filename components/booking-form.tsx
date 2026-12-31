"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { AlertCircle, ArrowUpRight, Check, ChevronDown, Copy, Phone } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons"
import { services, siteConfig, whatsappHref, type ServiceSlug } from "@/lib/site"

type Errors = {
  name?: string
  service?: string
}

const serviceOptions = [
  ...services.map((item) => ({ value: item.slug as string, label: item.title })),
  { value: "konsultacija", label: "Nisam siguran — treba mi savet" },
]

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
  const [serviceOpen, setServiceOpen] = useState(false)
  const [activeOption, setActiveOption] = useState(0)
  const nameRef = useRef<HTMLInputElement>(null)
  const serviceRef = useRef<HTMLButtonElement>(null)
  const serviceWrapperRef = useRef<HTMLDivElement>(null)
  const listboxRef = useRef<HTMLUListElement>(null)
  const typeaheadRef = useRef({ query: "", timer: 0 })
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

  const selectedOptionIndex = serviceOptions.findIndex(
    (option) => option.value === service,
  )

  useEffect(() => {
    if (!serviceOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (!serviceWrapperRef.current?.contains(event.target as Node)) {
        setServiceOpen(false)
      }
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [serviceOpen])

  useEffect(() => {
    if (!serviceOpen) return
    const list = listboxRef.current
    const option = list?.children[activeOption] as HTMLElement | undefined
    if (!list || !option) return
    const optionRect = option.getBoundingClientRect()
    const listRect = list.getBoundingClientRect()
    if (optionRect.top < listRect.top) {
      list.scrollTop -= listRect.top - optionRect.top
    } else if (optionRect.bottom > listRect.bottom) {
      list.scrollTop += optionRect.bottom - listRect.bottom
    }
  }, [serviceOpen, activeOption])

  useEffect(() => {
    const typeahead = typeaheadRef.current
    return () => window.clearTimeout(typeahead.timer)
  }, [])

  const selectService = (value: string) => {
    setService(value)
    setServiceOpen(false)
    typeaheadRef.current.query = ""
    if (errors.service) setErrors((current) => ({ ...current, service: undefined }))
    serviceRef.current?.focus()
  }

  const handleServiceKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const key = event.key
    if (key === "Tab") {
      if (serviceOpen) setServiceOpen(false)
      return
    }
    if (!serviceOpen) {
      if (key === "ArrowDown" || key === "Enter" || key === " ") {
        event.preventDefault()
        setActiveOption(selectedOptionIndex >= 0 ? selectedOptionIndex : 0)
        setServiceOpen(true)
      } else if (key === "ArrowUp") {
        event.preventDefault()
        setActiveOption(
          selectedOptionIndex >= 0 ? selectedOptionIndex : serviceOptions.length - 1,
        )
        setServiceOpen(true)
      }
      return
    }
    if (key === "Escape") {
      event.preventDefault()
      setServiceOpen(false)
      return
    }
    if (key === "ArrowDown") {
      event.preventDefault()
      setActiveOption((index) =>
        index >= serviceOptions.length - 1 ? 0 : index + 1,
      )
      return
    }
    if (key === "ArrowUp") {
      event.preventDefault()
      setActiveOption((index) =>
        index <= 0 ? serviceOptions.length - 1 : index - 1,
      )
      return
    }
    if (key === "Home") {
      event.preventDefault()
      setActiveOption(0)
      return
    }
    if (key === "End") {
      event.preventDefault()
      setActiveOption(serviceOptions.length - 1)
      return
    }
    if (key === "Enter" || key === " ") {
      event.preventDefault()
      const option = serviceOptions[activeOption]
      if (option) selectService(option.value)
      return
    }
    if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const query = (typeaheadRef.current.query + key).toLowerCase()
      typeaheadRef.current.query = query
      window.clearTimeout(typeaheadRef.current.timer)
      typeaheadRef.current.timer = window.setTimeout(() => {
        typeaheadRef.current.query = ""
      }, 700)
      const start = (activeOption + 1) % serviceOptions.length
      let match = -1
      for (let offset = 0; offset < serviceOptions.length; offset += 1) {
        const index = (start + offset) % serviceOptions.length
        if (serviceOptions[index].label.toLowerCase().startsWith(query)) {
          match = index
          break
        }
      }
      if (match === -1) {
        for (let index = 0; index < serviceOptions.length; index += 1) {
          if (serviceOptions[index].label.toLowerCase().startsWith(key.toLowerCase())) {
            match = index
            break
          }
        }
      }
      if (match >= 0) setActiveOption(match)
    }
  }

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
          <label htmlFor="booking-service" id="booking-service-label" className="field-label">
            Usluga *
          </label>
          <div ref={serviceWrapperRef} className="relative">
            <button
              ref={serviceRef}
              type="button"
              id="booking-service"
              role="combobox"
              aria-haspopup="listbox"
              aria-expanded={serviceOpen}
              aria-controls="booking-service-listbox"
              aria-labelledby="booking-service-label booking-service-value"
              aria-required="true"
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "error-service" : undefined}
              aria-activedescendant={
                serviceOpen ? `booking-service-option-${activeOption}` : undefined
              }
              className="input flex cursor-pointer items-center justify-between gap-3 text-left"
              onClick={() => {
                if (serviceOpen) {
                  setServiceOpen(false)
                  return
                }
                setActiveOption(selectedOptionIndex >= 0 ? selectedOptionIndex : 0)
                setServiceOpen(true)
              }}
              onKeyDown={handleServiceKeyDown}
            >
              <span
                id="booking-service-value"
                className={`truncate ${serviceLabel ? "" : "text-muted"}`}
              >
                {serviceLabel || "Izaberite uslugu"}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-graphite transition-transform duration-200 ${
                  serviceOpen ? "rotate-180" : ""
                }`}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </button>

            {serviceOpen ? (
              <ul
                ref={listboxRef}
                id="booking-service-listbox"
                role="listbox"
                aria-labelledby="booking-service-label"
                tabIndex={-1}
                className="card-surface absolute left-0 right-0 top-[calc(100%+0.375rem)] z-30 max-h-72 overflow-y-auto border-line-control py-1"
              >
                {serviceOptions.map((option, index) => {
                  const isSelected = option.value === service
                  const isActive = index === activeOption
                  return (
                    <li
                      key={option.value}
                      id={`booking-service-option-${index}`}
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => selectService(option.value)}
                      onMouseEnter={() => setActiveOption(index)}
                      className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 py-1.5 text-[0.95rem] leading-snug transition-colors ${
                        isActive ? "bg-stone text-graphite" : "text-graphite"
                      } ${isSelected ? "font-semibold" : ""}`}
                    >
                      <span>{option.label}</span>
                      {isSelected ? (
                        <Check
                          className="h-4 w-4 shrink-0 text-baize"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            ) : null}
          </div>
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
