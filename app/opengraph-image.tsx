import { ImageResponse } from "next/og"
import { OgCard } from "./og-card"
import { shareImageAlt, shareImageSize } from "@/lib/seo"

export const alt = shareImageAlt
export const size = shareImageSize
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(<OgCard />, size)
}
