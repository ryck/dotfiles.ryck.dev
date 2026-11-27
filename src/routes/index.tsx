import * as React from "react"
import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { Eyebrow } from "@/components/eyebrow"
import { InlineCode } from "@/components/inline-code"
import { SiteShell } from "@/components/site-shell"
import { bootstrapCommand, installCommand } from "@/lib/site"

export const Route = createFileRoute("/")({ component: Home })

/** From the README's "Highlights" section. */
const HIGHLIGHTS = [
  {
    title: "Starts in ~0.2s",
    body: "About 4× faster than where it began, with more features. Most of it came from dropping `gpg-agent`, `yarn` and the nvm/fnm/pyenv trio.",
  },
  {
    title: "`git pull` never gets blocked",
    body: "`~/.config` is a real folder with only this repo’s apps linked in, app-owned configs are seeded once, and `update` refuses to pull over local edits.",
  },
  {
    title: "A prompt that keeps up",
    body: "Starship shows git state, lines changed, failed commands and the Node, Go or Python version mise picked for the folder. Its init is cached.",
  },
  {
    title: "Modern CLI tools",
    body: "`eza`, `bat`, `zoxide`, `delta`, `lazygit`, `ripgrep`, `fd`, `btop`, Atuin history on `Ctrl-R` and fzf pickers, all from one Brewfile.",
  },
]

function Home() {
  return (
    <SiteShell>
      <main>
        <section className="mx-auto w-full max-w-5xl px-6 pt-16 pb-10">
          <Eyebrow>zsh · starship · mise</Eyebrow>

          <h1 className="mt-4 max-w-2xl font-heading text-4xl font-medium tracking-tight text-balance sm:text-5xl">
            A shell that starts fast and{" "}
            <span className="text-primary">stays out of the way.</span>
          </h1>

          <p className="mt-4 max-w-xl text-lg text-pretty text-muted-foreground">
            My macOS dotfiles: zsh with Oh My Zsh plugins, a Starship prompt,
            mise for runtimes, and a Brewfile that sets up a new Mac in one go.
          </p>

          <div className="mt-8 flex flex-col items-start gap-3">
            <CopyableCommand
              command={installCommand}
              label="Copy install command"
            />
            <p className="text-sm text-muted-foreground">
              On a new Mac, then run{" "}
              <InlineCode text={`\`${bootstrapCommand}\``} /> to install
              Homebrew, the Brewfile and the Node, Python and Go runtimes.
            </p>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link to="/reference" />}
              className="mt-2"
            >
              Shortcuts, aliases and plugins
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </section>

        {/* The recording is the hero: it shows the tools working rather than
            describing them. Same file as the README's demo. */}
        <section className="mx-auto w-full max-w-5xl px-6 pb-16">
          <video
            src="/demo.mp4"
            poster="/demo-poster.png"
            autoPlay
            muted
            loop
            playsInline
            aria-label="A tour of the shell: zoxide, magic-enter, eza, bat, delta, syntax highlighting, autopair, smartdots, sudo, aliases, autosuggestions, Starship and per-project runtime versions"
            className="aspect-[1200/680] w-full rounded-xl border bg-muted/30"
          />
        </section>

        <section className="mx-auto grid w-full max-w-5xl gap-8 px-6 pb-24 sm:grid-cols-2">
          {HIGHLIGHTS.map((item) => (
            <div key={item.title} className="flex flex-col gap-1.5">
              <h2 className="font-heading font-medium text-primary">
                <InlineCode text={item.title} />
              </h2>
              <p className="text-sm text-pretty text-muted-foreground">
                <InlineCode text={item.body} />
              </p>
            </div>
          ))}
        </section>
      </main>
    </SiteShell>
  )
}

function CopyableCommand({
  command,
  label,
}: {
  command: string
  label: string
}) {
  const [copied, setCopied] = React.useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      // Clipboard blocked; the command is selectable either way.
    }
  }

  return (
    // Scrolls sideways on a phone rather than overflowing the page: the
    // command is one shell line and must not wrap mid-path.
    <div className="flex max-w-full items-center gap-2 rounded-lg border bg-muted/50 py-1 pr-1 pl-3">
      <code className="overflow-x-auto font-mono text-sm whitespace-nowrap">
        {command}
      </code>
      <Button
        variant="ghost"
        size="icon"
        onClick={copy}
        aria-label={copied ? "Copied" : label}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </Button>
    </div>
  )
}
