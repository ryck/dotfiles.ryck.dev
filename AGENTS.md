# Agents guidelines

Website for https://github.com/ryck/dotfiles, served at https://dotfiles.ryck.dev.

- Stack: TanStack Start (prerendered, static `dist/client`), React 19, Tailwind v4, shadcn/ui `base-nova` on Base UI. pnpm.
- Keep the chrome in step with the sibling sites (shadcn-family-tree, rtk-query-devtools): `src/lib/link.ts`, `src/components/theme-toggle.tsx`, `site-header.tsx`, `site-footer.tsx` and the palette in `src/styles/globals.css`.
- Navigating elements are links: use `buttonVariants` on `<Link>`/`<a>`, or `Button` with `nativeButton={false}` and `render`.
- Content lives in TS modules (`src/data`, `src/lib/site.ts`), not fetched at runtime. `src/data/reference.ts` mirrors the dotfiles README. `src/data/changelog.md` is a copy of the dotfiles `CHANGELOG.md`: run `pnpm sync:changelog` when that changes.
- Before committing: `pnpm lint && pnpm format:check && pnpm typecheck && pnpm test && pnpm build`.
- Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
