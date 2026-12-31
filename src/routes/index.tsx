import { createFileRoute, Link } from "@tanstack/react-router"
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  TriangleAlertIcon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

import { Eyebrow } from "@/components/eyebrow"
import { InlineText } from "@/components/inline-text"
import { MarkIcon } from "@/components/mark-icon"
import { SiteShell } from "@/components/site-shell"
import { useCopy } from "@/hooks/use-copy"
import { bootstrapCommand, homeUrl, installCommand } from "@/lib/site"

// Canonical per page, not in __root: links don't dedupe across routes, so a
// root canonical would also land on /reference, pointing it at the homepage.
export const Route = createFileRoute("/")({
  head: () => ({ links: [{ rel: "canonical", href: homeUrl }] }),
  component: Home,
})

/** From the README's "Highlights" section. */
const HIGHLIGHTS = [
  {
    title: "Starts in ~0.2s",
    body: "About 4× faster than where it began, with more features. Most of it came from dropping `gpg-agent`, `yarn` and the nvm/fnm/pyenv trio for [mise](https://mise.jdx.dev).",
  },
  {
    title: "`git pull` never gets blocked",
    body: "`~/.config` is a real folder with only this repo’s apps linked in, app-owned configs are seeded once, and `update` refuses to pull over local edits.",
  },
  {
    title: "A prompt that keeps up",
    body: "[Starship](https://starship.rs) shows git state, lines changed, failed commands and the Node, Go or Python version [mise](https://mise.jdx.dev) picked for the folder. Its init is cached.",
  },
  {
    title: "Modern CLI tools",
    body: "[`eza`](https://github.com/eza-community/eza), [`bat`](https://github.com/sharkdp/bat), [`zoxide`](https://github.com/ajeetdsouza/zoxide), [`delta`](https://github.com/dandavison/delta), [`lazygit`](https://github.com/jesseduffield/lazygit), [`ripgrep`](https://github.com/BurntSushi/ripgrep), [`fd`](https://github.com/sharkdp/fd), [`btop`](https://github.com/aristocratos/btop), [Atuin](https://atuin.sh) history on `Ctrl-R` and [fzf](https://github.com/junegunn/fzf) pickers, all from one [Brewfile](https://github.com/ryck/dotfiles/blob/master/Brewfile.md).",
  },
]

function Home() {
  return (
    <SiteShell>
      <main>
        <section className="mx-auto w-full max-w-5xl px-6 pt-16 pb-10">
          <Eyebrow>zsh · starship · mise</Eyebrow>

          <div className="mt-4 flex items-start justify-between gap-6">
            <h1 className="max-w-2xl font-heading text-4xl font-medium tracking-tight text-balance sm:text-5xl">
              A shell that starts fast and{" "}
              <span className="text-primary">stays out of the way.</span>
            </h1>
            {/* Decorative: the wordmark in the header already names the site */}
            <MarkIcon className="hidden size-28 shrink-0 text-foreground md:block" />
          </div>

          <p className="mt-4 max-w-xl text-lg text-pretty text-muted-foreground">
            <InlineText text="My macOS dotfiles: zsh with [Oh My Zsh](https://ohmyz.sh) plugins, a [Starship](https://starship.rs) prompt, [mise](https://mise.jdx.dev) for runtimes, and a [Brewfile](https://github.com/ryck/dotfiles/blob/master/Brewfile.md) that sets up a new Mac in one go." />
          </p>

          <div className="mt-8 flex flex-col items-start gap-3">
            <CopyableCommand
              command={installCommand}
              label="Copy install command"
            />
            <p className="text-sm text-muted-foreground">
              <InlineText
                text={`On a new Mac, then run \`${bootstrapCommand}\` to install [Homebrew](https://brew.sh), the Brewfile, pnpm and the Node, Python and Go runtimes.`}
              />
            </p>
            {/* cn merges this over the alert's own text-current icon colour */}
            <Alert className="*:[svg]:text-primary">
              <TriangleAlertIcon />
              <AlertTitle>Read the Brewfile before you run it</AlertTitle>
              <AlertDescription>
                <InlineText text="`bootstrap.sh` installs everything in it, about 80 apps and tools picked for my Mac, and trusts its third-party taps." />
                <br />
                <InlineText text="Check the [list](https://github.com/ryck/dotfiles/blob/master/Brewfile.md) and remove what you don't want first." />
              </AlertDescription>
            </Alert>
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
                <InlineText text={item.title} />
              </h2>
              <p className="text-sm text-pretty text-muted-foreground">
                <InlineText text={item.body} />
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
  const { copied, copy } = useCopy(command)

  return (
    // Truncates below lg rather than scrolling: a sideways-scrolling box must
    // be keyboard-focusable (axe: scrollable-region-focusable), and the copy
    // button gives the exact line either way. From lg up it wraps if it must,
    // at spaces first and inside a long path only when it has to.
    <div className="flex max-w-full items-center gap-2 rounded-lg border bg-muted/50 py-1 pr-1 pl-3">
      <code className="min-w-0 truncate font-mono text-sm lg:overflow-visible lg:[overflow-wrap:anywhere] lg:whitespace-normal">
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
