import { describe, expect, it } from "vitest"

import { reference } from "./reference"

describe("reference data", () => {
  it("has unique section ids, used as page anchors", () => {
    const ids = reference.map((section) => section.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it("has no empty groups", () => {
    for (const section of reference) {
      for (const group of section.groups) {
        expect(group.entries.length).toBeGreaterThan(0)
      }
    }
  })
})
