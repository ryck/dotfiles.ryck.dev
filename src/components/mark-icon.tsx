import type { SVGProps } from "react"

/**
 * The project mark: a terminal tile with a prompt and a cursor. The same shape
 * as `assets/logo.svg` in the dotfiles repo, kept in sync with
 * `public/favicon.svg` and `public/logo.svg`.
 */
export function MarkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="6" y="10" width="52" height="44" rx="10" />
        <path d="M18 25 L26 32 L18 39" />
      </g>
      {/* The cursor carries the accent, as in public/logo.svg. */}
      <rect
        x="31"
        y="36"
        width="14"
        height="5"
        rx="2.5"
        fill="var(--primary)"
      />
    </svg>
  )
}
