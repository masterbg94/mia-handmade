import { markdownResponse, pageMarkdown } from "@/lib/markdown"

export function GET(): Response {
  return markdownResponse(pageMarkdown("/galerija"))
}
