import { createFileRoute } from "@tanstack/react-router"

import { Eyebrow } from "@/components/eyebrow"
import { InlineCode } from "@/components/inline-code"
import { SiteShell } from "@/components/site-shell"
import { reference } from "@/data/reference"
import { textLink } from "@/lib/link"
import { site } from "@/lib/site"

export const Route = createFileRoute("/reference")({
  head: () => ({
    meta: [{ title: "Reference — ryck’s dotfiles" }],
    links: [{ rel: "canonical", href: `${site.url}/reference` }],
  }),
  component: Reference,
})

function Reference() {
  return (
    <SiteShell>
      <main className="mx-auto w-full max-w-5xl px-6 pt-16 pb-24">
        <Eyebrow>Reference</Eyebrow>
        <h1 className="mt-4 font-heading text-4xl font-medium tracking-tight">
          Shortcuts, aliases and plugins
        </h1>
        <p className="mt-4 max-w-xl text-pretty text-muted-foreground">
          Everything you can type once the dotfiles are installed. The full
          story, including why each choice was made, is in the{" "}
          <a
            href={site.readme}
            target="_blank"
            rel="noreferrer"
            className={textLink}
          >
            README
          </a>
          .
        </p>

        <nav
          aria-label="Sections"
          className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-muted-foreground"
        >
          {reference.map((section) => (
            <a key={section.id} href={`#${section.id}`} className={textLink}>
              {section.title}
            </a>
          ))}
        </nav>

        {reference.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="mt-16 scroll-mt-24"
          >
            <h2 className="font-heading text-2xl font-medium">
              {section.title}
            </h2>
            {section.intro ? (
              <p className="mt-2 max-w-2xl text-sm text-pretty text-muted-foreground">
                <InlineCode text={section.intro} />
              </p>
            ) : null}

            {section.groups.map((group, i) => (
              <div key={group.title ?? i} className="mt-6">
                {group.title ? (
                  <h3 className="mb-2 font-mono text-xs tracking-[0.2em] text-primary uppercase">
                    {group.title}
                  </h3>
                ) : null}
                <dl className="divide-y rounded-xl border">
                  {group.entries.map((entry) => (
                    <div
                      key={entry.term}
                      className="grid gap-1 px-4 py-3 sm:grid-cols-[14rem_1fr] sm:gap-6"
                    >
                      <dt className="font-mono text-sm text-foreground">
                        {entry.term}
                      </dt>
                      <dd className="text-sm text-pretty text-muted-foreground">
                        <InlineCode text={entry.description} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </section>
        ))}
      </main>
    </SiteShell>
  )
}
