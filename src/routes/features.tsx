import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

import { CopyCode } from "@/components/copy-code"
import { Eyebrow } from "@/components/eyebrow"
import { FeatureClip } from "@/components/feature-clip"
import { FeatureTabs } from "@/components/feature-tabs"
import { FeatureWords } from "@/components/feature-words"
import { InlineText } from "@/components/inline-text"
import { MarkIcon } from "@/components/mark-icon"
import {
  PageContentsBar,
  PageContentsBody,
  usePageContents,
} from "@/components/page-contents"
import { SiteShell } from "@/components/site-shell"
import {
  commands,
  features,
  type Feature,
  type FeatureSection,
} from "@/data/features"
import type { TableOfContentsItem } from "@/hooks/use-table-of-contents"
import { codeClass } from "@/lib/code"
import { textLink } from "@/lib/link"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const TITLE = "Features — ryck’s dotfiles"
const DESCRIPTION =
  "What you get with ryck’s dotfiles, one thing at a time: a plain explanation, something to try and a short recording of each feature."
const URL = `${site.url}/features`

export const Route = createFileRoute("/features")({
  // Overrides the root's page-specific tags; the rest carry over.
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { property: "og:image", content: `${site.url}/og-features.png` },
      { property: "og:image:alt", content: TITLE },
      { name: "twitter:image", content: `${site.url}/og-features.png` },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: Features,
})

const toc: TableOfContentsItem[] = features.map((section) => ({
  id: section.id,
  title: section.title,
  depth: 2,
}))

function Features() {
  const contents = usePageContents(toc)

  return (
    <SiteShell>
      <main className="mx-auto w-full max-w-5xl px-6 pt-16 pb-24">
        <Eyebrow>Features</Eyebrow>
        <div className="mt-4 flex items-start justify-between gap-6">
          <h1 className="max-w-2xl font-heading text-4xl font-medium tracking-tight text-balance sm:text-5xl">
            What you get,{" "}
            <span className="text-primary sm:block">one thing at a time.</span>
          </h1>
          {/* Decorative, as on the homepage */}
          <MarkIcon className="size-16 shrink-0 text-foreground sm:size-28" />
        </div>
        <p className="mt-4 max-w-xl text-lg text-pretty text-muted-foreground">
          New to the terminal? Start here. Each feature has a plain explanation,
          something to try, and a short recording. The full list of shortcuts is
          in the{" "}
          <Link to="/reference" className={textLink}>
            reference
          </Link>
          .
        </p>

        <PageContentsBar {...contents} />
        <PageContentsBody {...contents}>
          {features.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="mt-20 first:mt-16 sm:mt-28"
            >
              <h2 className="mb-10 font-heading text-2xl font-medium tracking-tight">
                {section.title}
              </h2>
              <SectionFeatures section={section} />
              <SectionMore section={section} />
            </section>
          ))}

          <div className="mt-28 flex flex-col items-start gap-4 border-t pt-12">
            <h2 className="font-heading text-2xl font-medium tracking-tight">
              Ready to try it?
            </h2>
            <p className="text-muted-foreground">
              One command installs it, and it’s on the homepage.
            </p>
            <Link to="/" className={buttonVariants({ variant: "outline" })}>
              Get the install command
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </div>
        </PageContentsBody>
      </main>
    </SiteShell>
  )
}

function SectionFeatures({ section }: { section: FeatureSection }) {
  const [first, ...rest] = section.features
  if (!first) return null

  switch (section.layout) {
    case "lead":
      return (
        <>
          <article id={first.id}>
            <FeatureClip feature={first} />
            <FeatureWords feature={first} fullWidth className="mt-5" />
          </article>
          <FeatureGrid items={rest} className="mt-16" />
        </>
      )
    case "rows":
      return section.features.map((feature) => (
        <article
          key={feature.id}
          id={feature.id}
          className="flex flex-col-reverse gap-4 border-t py-8 first-of-type:border-t-0 first-of-type:pt-0 lg:grid lg:grid-cols-[1fr_1.5fr] lg:items-start lg:gap-12"
        >
          <FeatureWords feature={feature} />
          <FeatureClip feature={feature} />
        </article>
      ))
    case "tabs":
      return <FeatureTabs features={section.features} label={section.title} />
    default:
      return <FeatureGrid items={section.features} />
  }
}

/** Two columns, where an odd one out takes the last row to itself. */
function FeatureGrid({
  items,
  className,
}: {
  items: Feature[]
  className?: string
}) {
  return (
    <div className={cn("grid gap-x-8 gap-y-14 sm:grid-cols-2", className)}>
      {items.map((feature) => (
        <article
          key={feature.id}
          id={feature.id}
          className="sm:last:odd:col-span-2 sm:last:odd:grid sm:last:odd:grid-cols-subgrid sm:last:odd:items-center"
        >
          <FeatureClip feature={feature} />
          <FeatureWords feature={feature} className="mt-4" />
        </article>
      ))}
    </div>
  )
}

function SectionMore({ section }: { section: FeatureSection }) {
  if (!section.more) return null
  const { title, entries } = section.more

  if (section.layout === "notes") {
    return (
      <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {entries.map((entry) => (
          <div key={entry.term} className="first:col-span-full">
            <dt className="font-heading font-medium">{entry.term}</dt>
            <dd className="mt-1.5 max-w-[65ch] text-sm text-pretty text-muted-foreground">
              <InlineText text={entry.description} commands={commands} />
            </dd>
          </div>
        ))}
      </dl>
    )
  }

  return (
    <>
      <h3 className="mt-16 mb-4 font-heading font-medium">{title}</h3>
      <dl className="grid gap-x-8 lg:grid-cols-2">
        {entries.map((entry) => (
          <div
            key={entry.term}
            className="grid grid-cols-[8.5rem_minmax(0,1fr)] items-baseline gap-4 border-t py-3 sm:grid-cols-[10.5rem_minmax(0,1fr)]"
          >
            <dt>
              <Term term={entry.term} />
            </dt>
            <dd className="text-sm text-pretty text-muted-foreground">
              <InlineText text={entry.description} commands={commands} />
            </dd>
          </div>
        ))}
      </dl>
    </>
  )
}

/** Shortcuts or commands, such as `dl, dt, pj`. Commands copy when clicked. */
function Term({ term }: { term: string }) {
  return (
    <span className="flex flex-wrap gap-1.5 text-sm">
      {term.split(", ").map((part) =>
        commands.has(part) ? (
          <CopyCode key={part} command={part} />
        ) : (
          <code key={part} className={codeClass}>
            {part}
          </code>
        )
      )}
    </span>
  )
}
