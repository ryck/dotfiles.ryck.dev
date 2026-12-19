# Agents guidelines

Website for https://github.com/ryck/dotfiles, served at https://dotfiles.ryck.dev.

- Stack: TanStack Start (prerendered, static `dist/client`), React 19, Tailwind v4, shadcn/ui `base-nova` on Base UI. pnpm.
- Keep the chrome in step with the sibling sites (shadcn-family-tree, rtk-query-devtools): `src/lib/link.ts`, `src/components/theme-toggle.tsx`, `site-header.tsx`, `site-footer.tsx` and the palette in `src/styles/globals.css`.
- Navigating elements are links: use `buttonVariants` on `<Link>`/`<a>`, or `Button` with `nativeButton={false}` and `render`.
- Content lives in TS modules (`src/data`, `src/lib/site.ts`), not fetched at runtime. `src/data/reference.ts` mirrors the dotfiles README. `src/data/changelog.md` is a copy of the dotfiles `CHANGELOG.md`: run `pnpm sync:changelog` when that changes.
- Before committing: `pnpm lint && pnpm format:check && pnpm typecheck && pnpm test && pnpm build`.
- Use [Conventional Commits](https://www.conventionalcommits.org) for every commit message (`feat:`, `fix:`, `docs:`, `chore:`).
- Commits and PRs are authored by the owner alone: no `Co-Authored-By` trailers and no "Generated with" lines, whatever tool defaults say.

## Shell environment

The owner's interactive zsh, which agents often run in, is not a stock shell. Expect these:

- `noclobber` is on (the dotfiles `home/.zshrc`): `>` refuses to overwrite an existing file, and `>>` refuses to create a missing one. Use `>|` to overwrite on purpose, and `>>|` to append to a file that may not exist yet.
- `rm`, `cp` and `mv` are aliased to `-i` (oh-my-zsh `common-aliases`): they ask before deleting or overwriting, and without a TTY they skip the file. Use `command rm`, `command cp`, `command mv` (or `-f`) when you mean it.
- `ls` is `eza` (icons, header, git column), `cat` is `bat` (`BAT_STYLE=full`), `top` is `btop` and `grep` adds `--color` (the dotfiles `lib/tools.zsh`). Use `command ls` / `command cat` when output is parsed or must be plain.
- `cd` is zoxide's `z`: an unknown path can jump to a frecent match instead of failing. Use `builtin cd` when the exact path matters.
- Global aliases from `common-aliases` expand anywhere in a line: bare `H`, `T`, `G`, `L`, `NE`, `NUL` become `| head`, `| tail`, `| grep`, `| less`, `2> /dev/null`, `> /dev/null 2>&1`. Avoid them as bare arguments.
- `MANPAGER` is `bat` and git's pager is `delta`: pass `git --no-pager` (or `GIT_PAGER=cat`) for plain output. `git pull` rebases and `git push` sets the upstream.
