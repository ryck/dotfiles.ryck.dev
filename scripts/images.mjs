/**
 * Renders the site's raster images into `public/`:
 *   og.gif (and og.mp4, for Telegram) and the other OG cards (1200×630 from og-image.html), icon-192.png, icon-512.png,
 *   apple-touch-icon.png and favicon.ico (from the terminal-tile mark).
 *
 * Run after changing the template or the mark:
 *   pnpm build && pnpm images
 *
 * Adapted from rtk-query-devtools' og-image.mjs: the template's @font-face
 * rules point at the woff2 files the build ships, so the card uses the real
 * brand typefaces. It fails loudly if they are missing rather than rendering
 * in a fallback font. favicon.ico needs ffmpeg on PATH.
 */
import { execFileSync } from "node:child_process"
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"

const HERE = dirname(fileURLToPath(import.meta.url))
const ASSETS = resolve(HERE, "../dist/client/assets")
const PUBLIC = resolve(HERE, "../public")
const TEMPLATE = resolve(HERE, "og-image.html")
const RESOLVED = resolve(HERE, "og-image.resolved.html")

function findFont(prefix) {
  if (!existsSync(ASSETS)) {
    throw new Error(`No build output at ${ASSETS}. Run \`pnpm build\` first.`)
  }
  // Filenames carry a content hash, so match on the stable prefix.
  const match = readdirSync(ASSETS).find(
    (f) => f.startsWith(prefix) && f.endsWith(".woff2")
  )
  if (!match) {
    throw new Error(`Could not find "${prefix}*.woff2" in ${ASSETS}`)
  }
  return `file://${ASSETS}/${match}`
}

/** The mark on the dark tile, padded for maskable icons' safe zone. */
const ICON_HTML = `<!doctype html><html><body style="margin:0;background:#0a0a0a">
<svg width="100%" height="100%" viewBox="-14 -14 92 92" style="display:block;width:100vw;height:100vh">
<g fill="none" stroke="#fafafa" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
<rect x="6" y="10" width="52" height="44" rx="10"/><path d="M18 25 L26 32 L18 39"/></g>
<rect x="31" y="36" width="14" height="5" rx="2.5" fill="#d08700"/></svg></body></html>`

const html = readFileSync(TEMPLATE, "utf8")
  .replace("FONT_INTER", findFont("inter-latin-wght-normal"))
  .replace("FONT_MONO", findFont("jetbrains-mono-latin-wght-normal"))

/**
 * One OG card per page. Values are HTML, so escape `&` as `&amp;`. A card with
 * `output` is a GIF: its command is typed out, then the output lines appear.
 */
const CARDS = [
  {
    file: "og.gif",
    title: "A shell that starts in 0.2s.",
    subtitle: "zsh, Starship and mise for macOS.",
    command: "git clone ryck/dotfiles &amp;&amp; ./install",
    // Shortened from what ./install prints
    output: [
      "Cloning into '~/.dotfiles'...",
      "Creating symlink ~/.zshrc -&gt; ~/.dotfiles/home/.zshrc",
      "Installing zgenom [./scripts/zgenom.sh]",
    ],
    url: "dotfiles.ryck.dev",
  },
  {
    file: "og-features.png",
    title: "What you get, one thing at a time.",
    subtitle: "Plain words and a short recording each.",
    command: "z dotfiles",
    url: "dotfiles.ryck.dev/features",
  },
  {
    file: "og-reference.png",
    title: "Shortcuts, aliases and plugins.",
    subtitle: "Everything you can type, linked.",
    command: "als git",
    url: "dotfiles.ryck.dev/reference",
  },
  {
    file: "og-changelog.png",
    title: "What changed, and when.",
    subtitle: "Day by day, linked to the commits.",
    command: "update",
    url: "dotfiles.ryck.dev/changelog",
  },
]

/**
 * Records the card on `page` as a looping GIF at `path`, and the same frames as
 * an MP4 next to it, for apps that only animate `og:video`, like Telegram. The
 * first frame is the finished card, as X and some other sites show only the
 * first frame.
 */
async function recordGif(page, card, path) {
  // Frames are the command's characters typed so far and the output lines
  // shown, each held for some seconds
  const command = await page.evaluate(() => {
    const cmd = document.getElementById("cmd")
    const text = cmd.textContent
    cmd.textContent = ""
    return text
  })
  const done = [command.length, card.output.length]
  const frames = [
    [...done, 2.5],
    [0, 0, 0.6],
  ]
  for (let typed = 1; typed <= command.length; typed++) {
    frames.push([typed, 0, typed === command.length ? 0.5 : 0.06])
  }
  for (let shown = 1; shown <= card.output.length; shown++) {
    frames.push([
      command.length,
      shown,
      shown === card.output.length ? 0.6 : 0.3,
    ])
  }

  const dir = mkdtempSync(join(tmpdir(), "og-gif-"))
  try {
    const list = []
    for (const [index, [typed, shown, seconds]] of frames.entries()) {
      await page.evaluate(
        (state) => {
          document.getElementById("cmd").textContent = state.command.slice(
            0,
            state.typed
          )
          // The cursor waits after the command until the output starts
          document.getElementById("cursor").hidden = state.shown > 0
          document.getElementById("out").innerHTML = state.output
            .slice(0, state.shown)
            .map((line) => `<div>${line}</div>`)
            .join("")
        },
        { command, output: card.output, typed, shown }
      )
      const file = join(dir, `${index}.png`)
      await page.screenshot({ path: file })
      list.push(`file '${file}'`, `duration ${seconds}`)
    }
    // The concat demuxer ignores the last duration unless the file repeats
    list.push(list.at(-2))
    writeFileSync(join(dir, "frames.txt"), list.join("\n"))
    execFileSync("ffmpeg", [
      "-v",
      "error",
      "-y",
      "-f",
      "concat",
      "-safe",
      "0",
      "-i",
      join(dir, "frames.txt"),
      "-vf",
      "split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=5",
      "-loop",
      "0",
      path,
    ])
    execFileSync("ffmpeg", [
      "-v",
      "error",
      "-y",
      "-f",
      "concat",
      "-safe",
      "0",
      "-i",
      join(dir, "frames.txt"),
      "-fps_mode",
      "cfr",
      "-r",
      "30",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "-an",
      path.replace(/\.gif$/, ".mp4"),
    ])
  } finally {
    rmSync(dir, { recursive: true })
  }
}

const browser = await chromium.launch()
try {
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  for (const card of CARDS) {
    writeFileSync(
      RESOLVED,
      html
        .replace("CARD_TITLE", card.title)
        .replace("CARD_SUBTITLE", card.subtitle)
        .replace("CARD_COMMAND", card.command)
        .replace("CARD_URL", card.url)
    )
    await og.goto(`file://${RESOLVED}`, { waitUntil: "networkidle" })
    await og.evaluate(() => document.fonts.ready)
    if (card.output) {
      await recordGif(og, card, resolve(PUBLIC, card.file))
    } else {
      await og.screenshot({ path: resolve(PUBLIC, card.file) })
    }
  }

  const icons = [
    ["icon-512.png", 512],
    ["icon-192.png", 192],
    ["apple-touch-icon.png", 180],
    ["favicon-48.png", 48],
  ]
  for (const [name, size] of icons) {
    const page = await browser.newPage({
      viewport: { width: size, height: size },
    })
    await page.setContent(ICON_HTML)
    await page.screenshot({ path: resolve(PUBLIC, name) })
    await page.close()
  }

  const png48 = resolve(PUBLIC, "favicon-48.png")
  execFileSync("ffmpeg", [
    "-v",
    "error",
    "-y",
    "-i",
    png48,
    resolve(PUBLIC, "favicon.ico"),
  ])
  unlinkSync(png48)

  console.log(`Wrote the OG cards, icons and favicon.ico to ${PUBLIC}`)
} finally {
  await browser.close()
  unlinkSync(RESOLVED)
}
