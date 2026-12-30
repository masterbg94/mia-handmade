"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Eyebrow } from "@/components/shared"
import { processSteps } from "@/lib/site"

export function HomeProcess() {
  const listRef = useRef<HTMLOListElement>(null)
  const clipRef = useRef<HTMLDivElement>(null)
  const markerRefs = useRef<Array<HTMLSpanElement | null>>([])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const list = listRef.current
    const clip = clipRef.current
    if (!list || !clip) return

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      const state = { progress: 0 }
      const steps = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"))

      const apply = () => {
        clip.style.clipPath = `inset(0 0 ${Math.max(0, (1 - state.progress) * 100)}% 0)`
        const height = list.offsetHeight || 1
        steps.forEach((step, index) => {
          const marker = markerRefs.current[index]
          if (!marker) return
          const stepProgress = step.offsetTop / height
          marker.classList.toggle("is-lit", state.progress >= stepProgress - 0.02)
        })
      }

      gsap.to(state, {
        progress: 1,
        ease: "none",
        onUpdate: apply,
        scrollTrigger: {
          trigger: list,
          start: "top 72%",
          end: "bottom 62%",
          scrub: 0.5,
        },
      })

      apply()
    }, list)

    return () => context.revert()
  }, [])

  return (
    <section className="dark-section bg-graphite">
      <div className="wrap section grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Eyebrow>Proces</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.75rem)] leading-[1] tracking-[-0.025em] text-chalk [font-weight:540]">
            Od mere do poslednjeg šava.
          </h2>
          <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-chalk">
            Bez prečica i bez iznenađenja. Znate gde ste u svakom trenutku i šta
            sledi.
          </p>
          <Link href="/proces" className="text-link mt-7 text-chalk">
            Ceo proces i rokovi
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>

        <div className="relative lg:col-span-7">
          <div
            className="pointer-events-none absolute bottom-0 left-0 top-0 w-4"
            aria-hidden="true"
          >
            <div ref={clipRef} className="absolute inset-0">
              <svg
                className="h-full w-full overflow-visible"
                viewBox="0 0 16 100"
                preserveAspectRatio="none"
              >
                <path
                  d="M8 0 V100"
                  fill="none"
                  stroke="var(--color-brass)"
                  strokeWidth="1.25"
                  strokeDasharray="5 4"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </div>
          <ol ref={listRef} className="relative border-t border-chalk/15 pl-7">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                data-step
                className="relative border-b border-chalk/15 py-5 sm:py-6"
              >
                <span
                  ref={(node) => {
                    markerRefs.current[index] = node
                  }}
                  className="process-notch absolute -left-6 top-7 motion-reduce:bg-brass"
                  aria-hidden="true"
                />
                <h3 className="font-display text-[1.5rem] leading-[1.05] text-chalk [font-weight:540] sm:text-[1.75rem]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-chalk">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
