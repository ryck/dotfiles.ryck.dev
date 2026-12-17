# dotfiles.ryck.dev

The website for [ryck/dotfiles](https://github.com/ryck/dotfiles): a landing page with the install commands and demo, a tour of the features, a reference of shortcuts, aliases and plugins, and the changelog.

Built like the other ryck.dev project sites ([shadcn-family-tree](https://shadcn-family-tree.ryck.dev), [rtk-query-devtools](https://rtk-query-devtools.ryck.dev)): TanStack Start prerendered to static HTML, Tailwind v4 and shadcn/ui (`base-nova`), deployed on Vercel.

## Development

```sh
pnpm install
pnpm dev        # https://dotfiles.localhost
pnpm build      # static site in dist/client
pnpm preview
```

The dev URL comes from [portless](https://portless.sh). The first run asks for your password, to use port 443 and trust a local certificate. `PORTLESS=0 pnpm dev` skips it and uses Vite's own port.

Checks (also run in CI): `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`.

## Content

- **Features page:** [`src/data/features.ts`](./src/data/features.ts) explains each feature to someone new to the terminal. The README of the dotfiles is the source of truth here too. Each feature has a recording and a poster in `public/features`, made by the tape named after its id in [`tapes`](./tapes). To record them again (needs [vhs](https://github.com/charmbracelet/vhs), `cwebp` and the dotfiles repo next to this one with its Brewfile installed):

  ```sh
  pnpm record              # all of them, about 10 minutes
  pnpm record bat delta    # just these
  ```

  They run in a throwaway home folder with made-up projects, so nothing of yours shows up. `startup` shows a time that the page's text repeats.

- **Reference page:** [`src/data/reference.ts`](./src/data/reference.ts) is transcribed from the dotfiles README. The README is the source of truth; update this file when it changes.
- **Changelog page:** [`src/data/changelog.md`](./src/data/changelog.md) is a copy of `CHANGELOG.md` from the dotfiles repo, so don't edit it here. After that file changes, sync and commit it:

  ```sh
  pnpm sync:changelog
  ```

- **Demo:** `public/demo.mp4` is a copy of `assets/demo.mp4` from the dotfiles repo. After re-recording it there, copy it over and refresh the poster:

  ```sh
  cp ../dotfiles/assets/demo.mp4 public/
  ffmpeg -y -ss 4 -i public/demo.mp4 -frames:v 1 public/demo-poster.png
  ```

- **Logo:** `public/logo.svg` and `public/favicon.svg` match `assets/logo.svg` in the dotfiles repo; `src/components/mark-icon.tsx` draws the same mark.
- **Images:** the OG cards (`og.gif` for `/`, which types out the install command, with `og.mp4` beside it for Telegram, `og-features.png` for `/features`, `og-reference.png` for `/reference`, `og-changelog.png` for `/changelog`; text in `CARDS`), the PNG icons and `favicon.ico` are rendered by `scripts/images.mjs` (needs Playwright's Chromium and ffmpeg):

  ```sh
  pnpm build && pnpm images
  ```
