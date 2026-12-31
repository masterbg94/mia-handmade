import { buildLlmsFull, markdownResponse } from "@/lib/markdown"

export function GET(): Response {
  return markdownResponse(buildLlmsFull())
}
