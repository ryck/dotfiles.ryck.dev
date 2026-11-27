import { splitInlineCode } from "@/lib/inline-code"

/** Renders `backticked` spans of a plain string as <code>, the rest as text. */
export function InlineCode({ text }: { text: string }) {
  return (
    <>
      {splitInlineCode(text).map((part, i) =>
        part.code ? (
          <code
            key={i}
            // nowrap: a command split across lines (`gpg-` / `agent`) reads as
            // two words.
            className="rounded bg-muted px-1 py-0.5 font-mono text-[0.9em] whitespace-nowrap text-foreground"
          >
            {part.text}
          </code>
        ) : (
          <span key={i}>{part.text}</span>
        )
      )}
    </>
  )
}
