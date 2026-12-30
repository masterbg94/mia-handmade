"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { processSteps } from "@/lib/site"

export function ProcessSection() {
  const [active, setActive] = useState(0)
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

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = Number((entry.target as HTMLElement).dataset.step)
          if (!Number.isNaN(index)) setActive(index)
        })
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 },
    )
    list.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
      observer.observe(step)
    })

    return () => {
      observer.disconnect()
      context.revert()
    }
  }, [])

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
      <div className="process-sticky-media lg:col-span-5">
        <div className="sticky top-[calc(var(--header-h)+1.5rem)]">
          <div className="relative aspect-[3/4] overflow-hidden bg-stone">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                aria-hidden={index !== active}
                className={`absolute inset-0 transition-opacity duration-[260ms] ease-out ${
                  index === active ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={step.image}
                  alt={index === active ? step.imageAlt : ""}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={`object-cover ${step.imageClass ?? ""}`}
                />
              </div>
            ))}
          </div>
        </div>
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
                stroke="var(--color-baize)"
                strokeWidth="1.25"
                strokeDasharray="5 4"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>

        <ol ref={listRef} className="relative pl-7 lg:pl-8">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              data-step={index}
              className="relative border-t border-line py-7 last:border-b"
            >
              <span
                ref={(node) => {
                  markerRefs.current[index] = node
                }}
                className="process-notch absolute -left-6 top-10 motion-reduce:bg-baize lg:-left-7"
                aria-hidden="true"
              />
              <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.75rem)] leading-[1] tracking-[-0.025em] [font-weight:540]">
                {step.title}
              </h2>
              <p className="mt-3 max-w-xl text-[1rem] leading-relaxed text-muted">
                {step.description}
              </p>
              <div className="process-inline-media relative mt-5 aspect-[3/4] overflow-hidden bg-stone sm:max-w-md">
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={`object-cover ${step.imageClass ?? ""}`}
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
