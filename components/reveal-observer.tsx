"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export function RevealObserver() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    gsap.registerPlugin(ScrollTrigger)

    let ctx: gsap.Context | undefined
    let refreshId: number | undefined

    const frame = window.requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("main [data-reveal]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            },
          )
        })

        gsap.utils.toArray<HTMLElement>("main [data-reveal-group]").forEach((group) => {
          const children = Array.from(group.children) as HTMLElement[]
          if (children.length === 0) return
          gsap.fromTo(
            children,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              stagger: 0.08,
              scrollTrigger: {
                trigger: group,
                start: "top 86%",
                once: true,
              },
            },
          )
        })
      })

      refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 120)
    })

    return () => {
      window.cancelAnimationFrame(frame)
      if (refreshId) window.clearTimeout(refreshId)
      ctx?.revert()
    }
  }, [pathname])

  return null
}
