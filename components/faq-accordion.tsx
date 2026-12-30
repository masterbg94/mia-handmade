"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { flushSync } from "react-dom"
import { ArrowUpRight } from "lucide-react"

type FaqItem = {
  question: string
  answer: string
  link?: { href: string; label: string }
}

type FaqAccordionProps = {
  items: FaqItem[]
  openFirst?: boolean
  openAll?: boolean
  className?: string
}

type Phase = "opening" | "closing"

export function FaqAccordion({
  items,
  openFirst = false,
  openAll = false,
  className = "",
}: FaqAccordionProps) {
  const [openItems, setOpenItems] = useState<Set<string>>(() => {
    if (openAll) return new Set(items.map((item) => item.question))
    if (openFirst && items[0]) return new Set([items[0].question])
    return new Set<string>()
  })

  const panels = useRef(new Map<string, HTMLDivElement>())
  const animations = useRef(new Map<string, Animation>())
  const phases = useRef(new Map<string, Phase>())

  const setPanelRef = (question: string) => (node: HTMLDivElement | null) => {
    if (node) panels.current.set(question, node)
    else panels.current.delete(question)
  }

  const clearPanelStyles = (panel: HTMLDivElement) => {
    panel.style.height = ""
    panel.style.opacity = ""
    panel.style.overflow = ""
  }

  const toggle = (question: string) => {
    const panel = panels.current.get(question)
    const phase = phases.current.get(question)
    const running = animations.current.get(question)

    if (phase && running && panel) {
      running.cancel()
      animations.current.delete(question)
      phases.current.delete(question)
      clearPanelStyles(panel)
      if (phase === "opening") {
        flushSync(() => {
          setOpenItems((previous) => {
            const next = new Set(previous)
            next.delete(question)
            return next
          })
        })
      }
      return
    }

    const isOpen = openItems.has(question)
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!panel || reducedMotion || typeof panel.animate !== "function") {
      setOpenItems((previous) => {
        const next = new Set(previous)
        if (isOpen) next.delete(question)
        else next.add(question)
        return next
      })
      return
    }

    if (isOpen) {
      const from = panel.scrollHeight
      panel.style.overflow = "hidden"
      const animation = panel.animate(
        [
          { height: `${from}px`, opacity: 1 },
          { height: "0px", opacity: 0 },
        ],
        { duration: 240, easing: "cubic-bezier(0.2, 0, 0, 1)", fill: "both" },
      )
      animations.current.set(question, animation)
      phases.current.set(question, "closing")
      animation.onfinish = () => {
        if (phases.current.get(question) !== "closing") return
        phases.current.delete(question)
        animations.current.delete(question)
        clearPanelStyles(panel)
        flushSync(() => {
          setOpenItems((previous) => {
            const next = new Set(previous)
            next.delete(question)
            return next
          })
        })
      }
      return
    }

    flushSync(() => {
      setOpenItems((previous) => {
        const next = new Set(previous)
        next.add(question)
        return next
      })
    })

    const openedPanel = panels.current.get(question)
    if (!openedPanel || typeof openedPanel.animate !== "function") return
    const to = openedPanel.scrollHeight
    openedPanel.style.height = "0px"
    openedPanel.style.opacity = "0"
    openedPanel.style.overflow = "hidden"
    const animation = openedPanel.animate(
      [
        { height: "0px", opacity: 0 },
        { height: `${to}px`, opacity: 1 },
      ],
      { duration: 240, easing: "cubic-bezier(0.2, 0, 0, 1)", fill: "both" },
    )
    animations.current.set(question, animation)
    phases.current.set(question, "opening")
    animation.onfinish = () => {
      if (phases.current.get(question) !== "opening") return
      phases.current.delete(question)
      animations.current.delete(question)
      clearPanelStyles(openedPanel)
    }
  }

  return (
    <div className={`border-t border-line ${className}`}>
      {items.map((item) => {
        const isOpen = openItems.has(item.question)
        return (
          <details
            key={item.question}
            className="group border-b border-line"
            open={isOpen}
          >
            <summary
              className="flex min-h-[3.75rem] list-none items-start justify-between gap-4 py-4 text-left font-display text-[1.3rem] leading-snug tracking-[-0.01em] text-graphite transition-colors hover:text-baize sm:gap-6 sm:py-5 sm:text-[1.5rem]"
              onClick={(event) => {
                event.preventDefault()
                toggle(item.question)
              }}
            >
              <span className="pr-2 [font-weight:500]">{item.question}</span>
              <span
                className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-line-control text-graphite transition-colors group-open:border-baize group-open:bg-baize group-open:text-chalk"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-open:rotate-45"
                  fill="none"
                >
                  <path
                    d="M8 2v12M2 8h12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </summary>
            <div ref={setPanelRef(item.question)} className="faq-panel">
              <div className="max-w-3xl pb-6 pr-10 text-[0.98rem] leading-relaxed text-muted">
                <p>{item.answer}</p>
                {item.link ? (
                  <Link
                    href={item.link.href}
                    className="text-link mt-3 text-graphite"
                  >
                    {item.link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </div>
          </details>
        )
      })}
    </div>
  )
}
