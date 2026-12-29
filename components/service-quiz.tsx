"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, RotateCcw } from "lucide-react"
import { getService, quizOptions, type ServiceSlug } from "@/lib/site"

type Step = 0 | 1 | 2 | 3

type QuizQuestion = {
  key: "service" | "deadline" | "fabric"
  title: string
  helper: string
  options: readonly { id: string; label: string; hint: string }[]
}

const questions: QuizQuestion[] = [
  {
    key: "service" as const,
    title: "Šta vam treba?",
    helper: "Izaberite ono što je najbliže vašoj ideji.",
    options: quizOptions.service,
  },
  {
    key: "deadline" as const,
    title: "Kakav vam je rok?",
    helper: "Okvirno je sasvim dovoljno — tačan datum možemo utvrditi na terminu.",
    options: quizOptions.deadline,
  },
  {
    key: "fabric" as const,
    title: "Šta vam je potrebno za početak?",
    helper: "Tkanina ne mora da bude odabrana pre konsultacije.",
    options: quizOptions.fabric,
  },
]

export function ServiceQuiz({ className = "" }: { className?: string }) {
  const [step, setStep] = useState<Step>(0)
  const [service, setService] = useState<ServiceSlug | null>(null)
  const [deadline, setDeadline] = useState<string | null>(null)
  const [fabric, setFabric] = useState<string | null>(null)

  const recommendation = useMemo(() => {
    if (!service) return null
    const item = getService(service)
    const deadlineLabel =
      quizOptions.deadline.find((option) => option.id === deadline)?.label ?? ""
    const fabricLabel =
      quizOptions.fabric.find((option) => option.id === fabric)?.label ?? ""
    const message = `Preporuka iz vodiča: ${item.title}. Rok: ${deadlineLabel}. Tkanina: ${fabricLabel}.`
    return { item, deadlineLabel, fabricLabel, message }
  }, [service, deadline, fabric])

  const choose = (key: "service" | "deadline" | "fabric", value: string) => {
    if (key === "service") setService(value as ServiceSlug)
    if (key === "deadline") setDeadline(value)
    if (key === "fabric") setFabric(value)
    setStep((current) => (current < 3 ? ((current + 1) as Step) : current))
  }

  const reset = () => {
    setStep(0)
    setService(null)
    setDeadline(null)
    setFabric(null)
  }

  return (
    <div
      className={`border border-line bg-cream p-6 sm:p-8 lg:p-10 ${className}`}
      aria-live="polite"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
        <p className="eyebrow text-oxblood">Vodič kroz usluge</p>
        <p className="font-mono text-[0.66rem] tracking-[0.14em] text-muted">
          {step === 3 ? "Preporuka" : `0${step + 1} / 03`}
        </p>
      </div>

      {step < 3 ? (
        <div className="pt-7">
          <h3
            id="quiz-question"
            className="font-display text-[clamp(1.8rem,3.3vw,2.7rem)] leading-[1.03] tracking-[-0.02em]"
          >
            {questions[step].title}
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
            {questions[step].helper}
          </p>

          <div
            className="mt-7 grid gap-3 sm:grid-cols-2"
            role="group"
            aria-labelledby="quiz-question"
          >
            {questions[step].options.map((option) => {
              const selected =
                (step === 0 && service === option.id) ||
                (step === 1 && deadline === option.id) ||
                (step === 2 && fabric === option.id)
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() =>
                    choose(
                      questions[step].key,
                      option.id,
                    )
                  }
                  className={`group flex min-h-[4.6rem] items-center justify-between gap-4 border px-4 py-4 text-left transition-all duration-200 ${
                    selected
                      ? "border-oxblood bg-oxblood text-bone"
                      : "border-line bg-bone/60 text-ink hover:border-oxblood hover:bg-bone"
                  }`}
                >
                  <span>
                    <span className="block text-[0.95rem] font-medium leading-snug">
                      {option.label}
                    </span>
                    <span
                      className={`mt-1 block text-xs leading-relaxed ${
                        selected ? "text-bone/70" : "text-muted"
                      }`}
                    >
                      {option.hint}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </div>

          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((current) => Math.max(0, current - 1) as Step)}
              className="mt-6 inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.13em] text-muted transition-colors hover:text-oxblood"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              Nazad
            </button>
          ) : null}
        </div>
      ) : recommendation ? (
        <div className="pt-7">
          <p className="mono-label text-muted">Za vas preporučujemo</p>
          <h3 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.02em]">
            {recommendation.item.title}
          </h3>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            {recommendation.item.short}
          </p>

          <dl className="mt-7 grid gap-x-8 gap-y-3 border-y border-line py-5 text-sm sm:grid-cols-2">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Rok</dt>
              <dd className="text-right font-medium">{recommendation.deadlineLabel}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Tkanina</dt>
              <dd className="text-right font-medium">{recommendation.fabricLabel}</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={`/kontakt?usluga=${recommendation.item.slug}&poruka=${encodeURIComponent(
                recommendation.message,
              )}`}
              className="btn btn-primary"
            >
              Pošaljite upit za ovu uslugu
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
            <Link
              href={`/usluge#${recommendation.item.slug}`}
              className="btn btn-outline"
            >
              Detalji usluge
            </Link>
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-12 items-center gap-2 px-2 font-mono text-[0.66rem] uppercase tracking-[0.13em] text-muted transition-colors hover:text-oxblood"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              Počni ponovo
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
