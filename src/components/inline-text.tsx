import { textLink } from "@/lib/link"
import { parseInline } from "@/lib/inline"
import { cn } from "@/lib/utils"

const codeClass =
  // nowrap: a command split across lines (`gpg-` / `agent`) reads as two words.
  "rounded bg-muted px-1 py-0.5 font-mono text-[0.9em] whitespace-nowrap text-foreground"

/** Renders `code` and [links](url) in a plain string; the rest is text. */
export function InlineText({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((part, i) => {
        const content = part.code ? (
          <code
            className={cn(
              codeClass,
              // The link's own hairline vanishes against the code chip, which
              // left linked code looking like plain code.
              part.href &&
                "underline decoration-muted-foreground underline-offset-2"
            )}
          >
            {part.text}
          </code>
        ) : (
          part.text
        )
        return part.href ? (
          <a
            key={i}
            href={part.href}
            target="_blank"
            rel="noreferrer"
            className={textLink}
          >
            {content}
          </a>
        ) : (
          <span key={i}>{content}</span>
        )
      })}
    </>
  )
}
