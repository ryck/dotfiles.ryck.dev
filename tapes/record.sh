#!/usr/bin/env bash

# Records the features page's clips into public/features:
#   pnpm record              # all of them
#   pnpm record bat delta    # just these
#
# Needs vhs, cwebp, and the dotfiles repo next to this one with everything in
# its Brewfile. Each tape runs in a throwaway home folder with the dotfiles
# installed and made-up projects, so nothing of yours shows up: no history,
# folders, git identity or tmux sessions.

set -euo pipefail
cd "$(dirname "$0")/.."

# Short, and without symlinks: the prompt shortens it to ~ only if it matches.
# The same path is in _start.tape.
SANDBOX=/private/tmp/dotfiles-tapes
DOTFILES_REPO="$(cd ../dotfiles && pwd)"
REAL_HOME=$HOME
REPOS="$SANDBOX/Projects/Repos"
PLAYGROUND="$SANDBOX/Projects/Playground"

# Run something as the tapes' shell does
sandboxed() {
  env -i HOME="$SANDBOX" USER=ryck SHELL=/bin/zsh TERM=xterm-256color \
    LANG=en_US.UTF-8 TMPDIR="$SANDBOX/.tmp" TMUX_TMPDIR="$SANDBOX/.tmp" \
    PATH=/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin "$@"
}

cleanup() {
  sandboxed tmux kill-server 2>/dev/null || true
  rm -rf "$SANDBOX"
}

make_home() {
  cleanup
  mkdir -p "$SANDBOX/.tmp" "$SANDBOX/.local/share/mise" "$SANDBOX/Library/Application Support/lazygit"
  ln -s "$DOTFILES_REPO" "$SANDBOX/.dotfiles"
  sandboxed "$DOTFILES_REPO/install" --except shell >/dev/null

  # Borrow what's slow to download. zgenom is copied, as its saved init script
  # has the home folder's path in it.
  mkdir -p "$SANDBOX/.zgenom"
  cp -R "$REAL_HOME/.zgenom/." "$SANDBOX/.zgenom"
  rm -f "$SANDBOX/.zgenom/sources/init.zsh"*
  ln -s "$REAL_HOME/.local/share/mise/installs" "$SANDBOX/.local/share/mise/installs"

  printf '[user]\n  name = ryck\n  email = ryck@example.com\n' >"$SANDBOX/.gitlocal"
  touch "$SANDBOX/.hushlogin"
  # What the tapes run: a login shell with nothing inherited from your own
  cat >"$SANDBOX/.start" <<START
#!/bin/sh
cd "$SANDBOX" && exec env -i HOME="$SANDBOX" USER=ryck SHELL=/bin/zsh \\
  TERM=xterm-256color COLORTERM=truecolor LANG=en_US.UTF-8 \\
  TMPDIR="$SANDBOX/.tmp" TMUX_TMPDIR="$SANDBOX/.tmp" \\
  PATH=/usr/bin:/bin:/usr/sbin:/sbin zsh -l
START
  chmod +x "$SANDBOX/.start"
  # Its reminders would distract from everything but should-use.tape
  echo disable_you_should_use >"$SANDBOX/.zshlocal"
  # No welcome, no release notes
  printf 'startuppopupversion: 99\nlastversion: 99.0.0\n' >"$SANDBOX/Library/Application Support/lazygit/state.yml"
  mkdir -p "$SANDBOX/.config/btop"
  printf 'shown_boxes = "cpu mem"\nshow_disks = False\nshow_battery = False\nupdate_ms = 250\ntheme_background = False\n' \
    >"$SANDBOX/.config/btop/btop.conf"

  sandboxed tldr --update >/dev/null
  # Only the theme: the other plugins take minutes to install and don't show
  mkdir -p "$SANDBOX/.tmux/plugins"
  git clone -q --depth 1 https://github.com/tmux-plugins/tpm "$SANDBOX/.tmux/plugins/tpm"
  git clone -q --depth 1 https://github.com/denysdovhan/tmux-lean "$SANDBOX/.tmux/plugins/tmux-lean"

  # First start: zgenom saves its init script, starship caches its own
  sandboxed zsh -l -i -c exit >/dev/null 2>&1
}

commit() {
  sandboxed GIT_AUTHOR_DATE="$2" GIT_COMMITTER_DATE="$2" \
    git -C "$1" commit -qam "$3"
}

# Fresh before every tape, so one can't affect the next
make_projects() {
  rm -rf "$SANDBOX/Projects" "$SANDBOX/Downloads" "$SANDBOX/.local/share/atuin" \
    "$SANDBOX/.atuin" "$SANDBOX/.zsh_history" "$SANDBOX/Library/Application Support/zoxide"
  mkdir -p "$REPOS/weather-app/"{docs,public,src} "$REPOS/blog" "$REPOS/recipes" \
    "$PLAYGROUND/"{legacy-app,new-app,api,ml,shop} "$SANDBOX/Downloads/road-trip"

  local app="$REPOS/weather-app"
  echo 22 >"$app/.nvmrc"
  echo node_modules >"$app/.gitignore"
  echo '{ "name": "weather-app", "version": "1.0.0", "type": "module" }' >"$app/package.json"
  # shellcheck disable=SC2016 # backticks are Markdown
  printf '# Weather app\n\nTells you **what to wear** today.\n\n## Getting started\n\n1. Install it with `pnpm install`\n2. Start it with `pnpm dev`\n\n> Works offline too.\n' >"$app/README.md"
  echo '# Notes' >"$app/docs/notes.md"
  echo '<svg xmlns="http://www.w3.org/2000/svg"/>' >"$app/public/sun.svg"
  printf 'import { forecast } from "./forecast.js"\n\nconsole.log(forecast(21))\n' >"$app/src/index.js"
  forecast "Wear sunscreen" "> 15" "Take a coat" >"$app/src/forecast.js"
  sandboxed git -C "$app" init -q
  sandboxed git -C "$app" add .
  commit "$app" 2026-11-28T10:00:00Z "feat: first forecast"
  forecast "Wear sunscreen" "> 15" "Take a coat and a scarf" >"$app/src/forecast.js"
  commit "$app" 2026-11-29T10:00:00Z "feat: suggest a scarf"
  forecast "Wear sunscreen and a hat" ">= 15" "Take a coat and a scarf" >"$app/src/forecast.js"
  echo '- [ ] Ask about the rain' >"$app/TODO.md"

  local repo
  for repo in blog recipes; do
    echo "# $repo" >"$REPOS/$repo/README.md"
    sandboxed git -C "$REPOS/$repo" init -q
    sandboxed git -C "$REPOS/$repo" add .
    commit "$REPOS/$repo" 2026-11-28T10:00:00Z "docs: add a README"
  done
  echo 'Hello' >"$REPOS/blog/draft.md"

  echo 22 >"$PLAYGROUND/legacy-app/.nvmrc"
  echo '{}' | tee "$PLAYGROUND/"{legacy-app,new-app,shop}/package.json >/dev/null
  echo 'module api' >"$PLAYGROUND/api/go.mod"
  touch "$PLAYGROUND/ml/requirements.txt"

  touch "$SANDBOX/Downloads/road-trip/"{beach,picnic,sunset}.txt
  tar -czf "$SANDBOX/Downloads/road-trip.tar.gz" -C "$SANDBOX/Downloads/road-trip" beach.txt picnic.txt sunset.txt
  rm -r "$SANDBOX/Downloads/road-trip"

  # Commands "typed" over the last day, oldest first
  local now cmd i=0
  now=$(date +%s)
  while IFS= read -r cmd; do
    i=$((i + 1))
    echo ": $((now - 90000 + i * 600)):1;$cmd"
  done >"$SANDBOX/.zsh_history" <<'HISTORY'
pnpm install
pnpm dev
git pull
pnpm add date-fns
pnpm build
git log --oneline
docker compose up -d
open README.md
git commit -m "feat: suggest a scarf"
pnpm test --watch
brew upgrade
pnpm lint
git switch -c new-idea
git status
pnpm test forecast
HISTORY
  sandboxed HISTFILE="$SANDBOX/.zsh_history" atuin import zsh >/dev/null 2>&1
  for repo in weather-app blog recipes; do
    sandboxed zoxide add "$REPOS/$repo"
  done
}

# weather-app's src/forecast.js, at different points in its life
forecast() {
  cat <<JS
export function forecast(celsius) {
  if (celsius > 25) {
    return "$1";
  }
  if (celsius $2) {
    return "Nice out, no coat needed";
  }
  return "$3";
}
JS
}

record() {
  echo "Recording $1"
  make_projects
  vhs --quiet "tapes/$1.tape"
  # Each tape takes its own poster, at its most telling moment
  cwebp -quiet -q 80 "public/features/$1.png" -o "public/features/$1.webp"
  rm "public/features/$1.png"
}

trap cleanup EXIT
make_home

if (($# == 0)); then
  for tape in tapes/[!_]*.tape; do
    record "$(basename "$tape" .tape)"
  done
else
  for id in "$@"; do
    record "$id"
  done
fi
