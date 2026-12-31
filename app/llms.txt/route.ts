import { buildLlmsIndex, markdownResponse } from "@/lib/markdown"

export function GET(): Response {
  return markdownResponse(buildLlmsIndex())
}
