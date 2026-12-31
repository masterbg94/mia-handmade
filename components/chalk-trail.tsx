"use client"

import { useEffect, useRef, useState } from "react"

const MAX_POINTS = 24
const TRAIL_LIFE_MS = 500
const IDLE_STOP_MS = 500

export function ChalkTrail() {
  const [enabled, setEnabled] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)")
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setEnabled(hoverQuery.matches && !motionQuery.matches)
    update()
    hoverQuery.addEventListener("change", update)
    motionQuery.addEventListener("change", update)
    return () => {
      hoverQuery.removeEventListener("change", update)
      motionQuery.removeEventListener("change", update)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    if (!canvas || !parent) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = 0
    let height = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const points: { x: number; y: number; t: number }[] = []

    const resize = () => {
      const rect = parent.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    let raf = 0
    let lastMove = 0

    const draw = () => {
      const now = performance.now()
      while (points.length > 0 && now - points[0].t > TRAIL_LIFE_MS) points.shift()
      ctx.clearRect(0, 0, width, height)

      for (let i = 1; i < points.length; i += 1) {
        const previous = points[i - 1]
        const current = points[i]
        const age = now - previous.t
        const life = Math.max(0, 1 - age / TRAIL_LIFE_MS)
        if (life <= 0) continue
        ctx.strokeStyle = `rgba(245, 244, 239, ${(0.2 * life).toFixed(3)})`
        ctx.lineWidth = 1.5
        ctx.lineCap = "round"
        ctx.beginPath()
        ctx.moveTo(previous.x, previous.y)
        ctx.lineTo(current.x, current.y)
        ctx.stroke()
      }

      if (points.length > 0 && now - lastMove < IDLE_STOP_MS) {
        raf = window.requestAnimationFrame(draw)
      } else {
        points.length = 0
        ctx.clearRect(0, 0, width, height)
        raf = 0
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = parent.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return
      points.push({ x, y, t: performance.now() })
      if (points.length > MAX_POINTS) points.shift()
      lastMove = performance.now()
      if (!raf) raf = window.requestAnimationFrame(draw)
    }

    const onPointerLeave = () => {
      lastMove = 0
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(parent)
    parent.addEventListener("pointermove", onPointerMove, { passive: true })
    parent.addEventListener("pointerleave", onPointerLeave, { passive: true })

    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      parent.removeEventListener("pointermove", onPointerMove)
      parent.removeEventListener("pointerleave", onPointerLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  )
}
