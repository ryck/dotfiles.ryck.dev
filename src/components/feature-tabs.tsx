import * as React from "react"
import { Tabs } from "@base-ui/react/tabs"

import { FeatureClip } from "@/components/feature-clip"
import { FeatureWords } from "@/components/feature-words"
import type { Feature } from "@/data/features"

// Below this the tabs are a row that scrolls sideways: Tailwind's `lg`
const WIDE = "(min-width: 64rem)"

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(WIDE)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

const hashId = () => window.location.hash.slice(1)

/** Features behind tabs, one recording at a time. */
export function FeatureTabs({
  features,
  label,
}: {
  features: Feature[]
  label: string
}) {
  const [value, setValue] = React.useState(features[0]?.id)
  const wide = React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => true
  )

  // A link to a feature (`/features#bat`) opens its tab. Its panel may still be
  // hidden, with nowhere to scroll to, so scroll once it shows.
  React.useEffect(() => {
    let observer: ResizeObserver | undefined
    const openFromHash = () => {
      const id = hashId()
      const panel = document.getElementById(id)
      if (!panel || !features.some((feature) => feature.id === id)) return
      setValue(id)
      observer?.disconnect()
      observer = new ResizeObserver(() => {
        if (panel.offsetHeight === 0) return
        observer?.disconnect()
        panel.scrollIntoView()
      })
      observer.observe(panel)
    }
    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    return () => {
      observer?.disconnect()
      window.removeEventListener("hashchange", openFromHash)
    }
  }, [features])

  return (
    <Tabs.Root
      value={value}
      onValueChange={setValue}
      orientation={wide ? "vertical" : "horizontal"}
      className="grid gap-4 lg:grid-cols-[13rem_minmax(0,1fr)] lg:items-start lg:gap-8"
    >
      <Tabs.List
        aria-label={label}
        activateOnFocus
        className="-mx-6 flex [scrollbar-width:none] gap-0.5 overflow-x-auto px-6 py-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:p-0"
      >
        {features.map((feature) => (
          <Tabs.Tab
            key={feature.id}
            value={feature.id}
            className="group flex min-h-11 shrink-0 items-center justify-between gap-2 rounded-lg px-3 text-start whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-active:bg-muted data-active:text-foreground"
          >
            <span className="text-sm">{feature.tab?.label}</span>
            <code className="font-mono text-xs group-data-active:text-primary">
              {feature.tab?.command}
            </code>
          </Tabs.Tab>
        ))}
      </Tabs.List>
      <div className="min-w-0">
        {features.map((feature) => (
          // Kept mounted, so every feature is in the page's HTML
          <Tabs.Panel
            key={feature.id}
            id={feature.id}
            value={feature.id}
            keepMounted
          >
            <FeatureClip feature={feature} />
            <FeatureWords feature={feature} className="mt-5" />
          </Tabs.Panel>
        ))}
      </div>
    </Tabs.Root>
  )
}
