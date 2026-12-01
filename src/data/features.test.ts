import { existsSync } from "node:fs"

import { describe, expect, it } from "vitest"

import { features } from "./features"

const all = features.flatMap((section) => section.features)

describe("features data", () => {
  it("has unique ids, used as page anchors", () => {
    const ids = [...features, ...all].map((item) => item.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it("has a recording, a poster and a tape for every feature", () => {
    for (const { id } of all) {
      expect(existsSync(`public/features/${id}.mp4`), id).toBe(true)
      expect(existsSync(`public/features/${id}.webp`), id).toBe(true)
      expect(existsSync(`tapes/${id}.tape`), id).toBe(true)
    }
  })

  it("has a tab for every feature in a tabbed section, and nowhere else", () => {
    for (const section of features) {
      for (const feature of section.features) {
        expect(Boolean(feature.tab), feature.id).toBe(section.layout === "tabs")
      }
    }
  })
})
