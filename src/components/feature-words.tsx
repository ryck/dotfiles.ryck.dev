import { InlineText } from "@/components/inline-text"
import { commands, type Feature } from "@/data/features"
import { textLink } from "@/lib/link"
import { cn } from "@/lib/utils"

/** What a feature is, in plain words, and something to try. */
export function FeatureWords({
  feature,
  fullWidth = false,
  className,
}: {
  feature: Feature
  /** As wide as its container, rather than a comfortable line length. */
  fullWidth?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="font-heading text-lg font-medium text-balance text-primary">
          {feature.title}
        </h3>
        {feature.tool ? (
          <a
            href={feature.tool.href}
            target="_blank"
            rel="noreferrer"
            className={cn(
              textLink,
              "rounded-md bg-muted px-2 py-0.5 font-mono text-sm font-medium text-foreground decoration-muted-foreground"
            )}
          >
            {feature.tool.name}
          </a>
        ) : null}
      </div>
      <div className={cn("mt-2 text-sm", !fullWidth && "max-w-[65ch]")}>
        <p className="text-pretty text-muted-foreground">
          <InlineText text={feature.body} />
        </p>
        <p className="mt-3 flex items-baseline gap-2.5 text-pretty">
          <span className="shrink-0 font-mono text-xs text-muted-foreground">
            Try it
          </span>
          <span>
            <InlineText text={feature.tryIt} commands={commands} />
          </span>
        </p>
      </div>
    </div>
  )
}
