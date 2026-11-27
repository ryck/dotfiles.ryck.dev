export type InlinePart = { text: string; code: boolean }

/**
 * Splits "run `gst` in a repo" into text and code parts, the way Markdown
 * treats backticks. An unmatched trailing backtick stays literal text.
 */
export function splitInlineCode(text: string): InlinePart[] {
  const parts: InlinePart[] = []
  const pattern = /`([^`]+)`/g
  let last = 0
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0
    if (start > last) parts.push({ text: text.slice(last, start), code: false })
    parts.push({ text: match[1] ?? "", code: true })
    last = start + match[0].length
  }
  if (last < text.length) parts.push({ text: text.slice(last), code: false })
  return parts
}
