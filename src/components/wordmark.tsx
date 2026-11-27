import { MarkIcon } from "./mark-icon"
import { site } from "@/lib/site"

/**
 * `dotfiles` with the tail in amber, the way the sibling project sites split
 * their names.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <MarkIcon className="mr-2 inline size-4 align-[-2px]" />
      <span className="font-mono">{site.nameLead}</span>
      <span className="font-mono text-primary">{site.nameAccent}</span>
    </span>
  )
}
