import { describe, expect, it } from "vitest"

import { splitInlineCode } from "./inline-code"

describe("splitInlineCode", () => {
  it("splits text and backticked code", () => {
    expect(splitInlineCode("run `gst -u .` in a repo")).toEqual([
      { text: "run ", code: false },
      { text: "gst -u .", code: true },
      { text: " in a repo", code: false },
    ])
  })

  it("returns plain text untouched", () => {
    expect(splitInlineCode("no code here")).toEqual([
      { text: "no code here", code: false },
    ])
  })

  it("keeps an unmatched backtick as text", () => {
    expect(splitInlineCode("a `b")).toEqual([{ text: "a `b", code: false }])
  })
})
