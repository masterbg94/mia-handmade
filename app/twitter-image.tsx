import { ImageResponse } from "next/og"
import { OgCard } from "./og-card"

export const alt = "Mia handmade — Atelje za šivenje i krojenje po meri"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(<OgCard />, size)
}
