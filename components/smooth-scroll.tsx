"use client"

import { useEffect } from "react"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const progress = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const value = max > 0 ? window.scrollY / max : 0
      doc.style.setProperty("--scroll-progress", String(Math.min(1, Math.max(0, value))))
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    progress()
    window.addEventListener("scroll", progress, { passive: true })
    window.addEventListener("resize", progress)

    if (reduced) {
      return () => {
        window.removeEventListener("scroll", progress)
        window.removeEventListener("resize", progress)
      }
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
    })

    lenis.on("scroll", ScrollTrigger.update)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      window.removeEventListener("scroll", progress)
      window.removeEventListener("resize", progress)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  return null
}
