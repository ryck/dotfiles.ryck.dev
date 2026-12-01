import * as React from "react"

import type { Feature } from "@/data/features"
import { cn } from "@/lib/utils"

/**
 * A feature's recording. It loads and plays only while on screen, as a page of
 * autoplaying videos would download them all. With reduced motion it waits to
 * be played instead.
 */
export function FeatureClip({
  feature,
  className,
}: {
  feature: Feature
  className?: string
}) {
  const ref = React.useRef<HTMLVideoElement>(null)

  React.useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          // Autoplay blocked: the poster stays up.
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={`/features/${feature.id}.mp4`}
      poster={`/features/${feature.id}.webp`}
      width={feature.clip.width}
      height={feature.clip.height}
      muted
      loop
      playsInline
      preload="none"
      aria-label={feature.clip.label}
      className={cn(
        "block h-auto w-full rounded-xl border bg-muted/30",
        className
      )}
    />
  )
}
