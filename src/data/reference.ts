/**
 * The reference page's content, transcribed from the "Under the hood" sections
 * of the dotfiles README (https://github.com/ryck/dotfiles#readme). The README
 * is the source of truth: when it changes, update this file to match.
 *
 * Strings take `code` and [links](url), rendered by <InlineText>. An entry's
 * `href` links its term.
 */

export type Entry = { term: string; description: string; href?: string }
export type Group = { title?: string; entries: Entry[] }
export type Section = {
  id: string
  title: string
  intro?: string
  groups: Group[]
}

/** A file or folder in the dotfiles repo. */
const repo = (path: string) =>
  `https://github.com/ryck/dotfiles/blob/master/${path}`

/** An Oh My Zsh plugin, as a code-styled link. */
const omz = (name: string) =>
  `[\`${name}\`](https://github.com/ohmyzsh/ohmyzsh/tree/master/plugins/${name})`

/**
 * The macOS version scripts/macos.sh was last tested on. Matches the script's
 * "Last tested" line and the README's "macOS settings" section.
 */
export const macosTested = "macOS 27.3 (26C62), 21 December 2026"

/** Projects referenced more than once. */
const url = {
  atuin: "https://atuin.sh",
  fzf: "https://github.com/junegunn/fzf",
  fzfTab: "https://github.com/Aloxaf/fzf-tab",
  eza: "https://github.com/eza-community/eza",
  lazygit: "https://github.com/jesseduffield/lazygit",
  btop: "https://github.com/aristocratos/btop",
  zoxide: "https://github.com/ajeetdsouza/zoxide",
  bat: "https://github.com/sharkdp/bat",
} as const

export const reference: Section[] = [
  {
    id: "keyboard-shortcuts",
    title: "Keyboard shortcuts",
    groups: [
      {
        entries: [
          {
            term: "Ctrl-R",
            description: `Search history with [Atuin](${url.atuin}). Press \`Ctrl-R\` again to switch between all history, this machine, this session, and this folder.`,
          },
          {
            term: "↑ / ↓",
            description: `Search history for commands starting with what you’ve typed (${omz("history-substring-search")}).`,
          },
          {
            term: "Tab",
            description: `Completion menu you can fuzzy-search ([fzf-tab](${url.fzfTab})); after \`cd\`, it previews each folder's contents.`,
          },
          {
            term: "Ctrl-T",
            description: `Pick a file with [fzf](${url.fzf}), previewed with \`bat\` (\`glow\` for Markdown), and insert its path (listed by [fd](https://github.com/sharkdp/fd): dotfiles included, \`.gitignore\`d files left out).`,
          },
          {
            term: "Esc then C",
            description: `Pick a folder with [fzf](${url.fzf}), previewed as an \`eza\` tree, and \`cd\` into it (\`Option-C\` if your terminal sends Option as Alt).`,
          },
          {
            term: "Esc Esc",
            description: `Re-run the current or previous command with \`sudo\` (${omz("sudo")}).`,
          },
          {
            term: "Ctrl-O",
            description: `Copy what you’ve typed to the clipboard without running it (${omz("copybuffer")}).`,
          },
          {
            term: "Ctrl-Z",
            description: `Return to the app you suspended with \`Ctrl-Z\`. With text typed, set it aside until after the next command (${omz("fancy-ctrl-z")}).`,
          },
          {
            term: "Enter",
            description: `On an empty prompt: run \`gst -u .\` (\`git status\`) in a repo, \`ls -lh\` elsewhere (${omz("magic-enter")}).`,
          },
          {
            term: "Option-← / →",
            description: `Back / forward through folders you’ve visited (${omz("dirhistory")}).`,
          },
          {
            term: "Option-↑ / ↓",
            description: "Go to the parent folder / into the first subfolder.",
          },
          { term: "Ctrl-← / →", description: "Jump one word back / forward." },
          {
            term: "...",
            description: `Typing dots expands them: \`...\` → \`../..\` ([\`smartdots\`](${repo("lib/smartdots.zsh")})).`,
          },
        ],
      },
    ],
  },
  {
    id: "aliases",
    title: "Aliases",
    intro: `Defined in [\`lib/aliases.zsh\`](${repo("lib/aliases.zsh")}), on top of the Oh My Zsh aliases. Depending on installed tools, \`ls\` uses [\`eza\`](${url.eza}), \`cat\` uses [\`bat\`](${url.bat}), \`cd\` uses [\`zoxide\`](${url.zoxide}), and \`top\` uses [\`btop\`](${url.btop}). \`rm\`, \`cp\` and \`mv\` ask before deleting or overwriting (${omz("common-aliases")}).`,
    groups: [
      {
        title: "Navigation",
        entries: [
          { term: "..", description: "`cd ..`" },
          { term: "...", description: "`cd ../..`" },
          { term: "....", description: "`cd ../../..`" },
          { term: ".....", description: "`cd ../../../..`" },
          { term: "~", description: "`cd ~`" },
          { term: "-", description: "`cd -`" },
        ],
      },
      {
        title: "Folder shortcuts",
        entries: [
          { term: "dl", description: "`cd ~/Downloads`" },
          { term: "dt", description: "`cd ~/Desktop`" },
          { term: "pj", description: "`cd ~/Projects`" },
          { term: "pjr", description: "`cd ~/Projects/Repos`" },
          { term: "pjf", description: "`cd ~/Projects/Forks`" },
          { term: "pjj", description: "`cd ~/Projects/Job`" },
          { term: "pjl", description: "`cd ~/Projects/Playground`" },
        ],
      },
      {
        title: "Commands",
        entries: [
          {
            term: "e",
            description: "Open in `$EDITOR` without waiting (VS Code).",
          },
          { term: "+x / x+", description: "`chmod +x`" },
          { term: "reload", description: "Reload `~/.zshrc`." },
          { term: "clr", description: "`clear`" },
          { term: "q", description: "Go home and clear the screen." },
          {
            term: "open / o <file>",
            description: "Open a file from the terminal.",
          },
          { term: "oo", description: "Open the current folder." },
          { term: "term", description: "Open Ghostty." },
        ],
      },
      {
        title: "macOS",
        entries: [
          {
            term: "show / hide",
            description: "Show or hide hidden files in Finder.",
          },
          {
            term: "cleanup",
            description: "Recursively delete `.DS_Store` files.",
          },
          {
            term: "cdf",
            description: `\`cd\` into the folder open in the front Finder window (${omz("macos")}).`,
          },
          {
            term: "copypath",
            description: `Copy the current folder’s path (${omz("copypath")}).`,
          },
          {
            term: "copyfile <file>",
            description: `Copy a file’s contents (${omz("copyfile")}).`,
          },
        ],
      },
      {
        title: "Misc",
        entries: [
          {
            term: "update",
            description: `Update dotfiles, Zsh plugins, brew, mise runtimes and apt packages without asking, then list which steps passed or failed ([\`scripts/update.sh\`](${repo("scripts/update.sh")})).`,
          },
          {
            term: "bootstrap",
            description: `Run the machine bootstrap ([\`scripts/bootstrap.sh\`](${repo("scripts/bootstrap.sh")})). It asks before applying the optional macOS settings in [\`scripts/macos.sh\`](${repo("scripts/macos.sh")}).`,
          },
          { term: "dotfiles", description: "Jump into the dotfiles folder." },
          { term: "myip", description: "My local IP address." },
          {
            term: "password",
            description: "Generate a random password, copy it and print it.",
          },
          { term: "path", description: "Print `$PATH` one entry per line." },
          {
            term: "getpage",
            description: "Download a web page with all its assets.",
          },
          {
            term: "get",
            description: "Download a file with its original filename.",
          },
          {
            term: "git-root / cdgr",
            description: "Jump to the current repo root.",
          },
          {
            term: "mkd <dir>",
            description: "Create a folder and `cd` into it.",
          },
          {
            term: "extract <file>",
            description: `Unpack any archive (${omz("extract")}).`,
          },
        ],
      },
      {
        title: "Tools (only when installed)",
        entries: [
          {
            term: "help",
            description:
              "[`tldr`](https://github.com/tealdeer-rs/tealdeer) (tealdeer)",
          },
          { term: "lg", description: `[\`lazygit\`](${url.lazygit})` },
          {
            term: "md <file>",
            description:
              "Render Markdown with [`glow`](https://github.com/charmbracelet/glow).",
          },
          { term: "top", description: `[\`btop\`](${url.btop})` },
          {
            term: "l / la / lt",
            description: `Long list / including hidden files / tree view, with [\`eza\`](${url.eza}).`,
          },
          {
            term: "cc / ccx",
            description:
              "[`claude`](https://github.com/anthropics/claude-code) / Claude Code in `~/Projects/Playground` with auto permissions.",
          },
          {
            term: "cx / cxx",
            description:
              "[`codex`](https://github.com/openai/codex) / Codex in `~/Projects/Playground` with `--full-auto`.",
          },
        ],
      },
    ],
  },
  {
    id: "git",
    title: "Git aliases",
    intro: `Set in [\`home/.gitconfig\`](${repo("home/.gitconfig")}). Your name, email and machine-specific settings go in \`~/.gitlocal\`. Diffs use [delta](https://github.com/dandavison/delta), pulls rebase, and new branches push to a same-named remote branch.`,
    groups: [
      {
        entries: [
          { term: "git a / ap", description: "`git add` / `git add -p`" },
          { term: "git ua", description: "`git reset HEAD`: unstage files." },
          { term: "git b", description: "`git branch`" },
          {
            term: "git c / cm / ca / cam",
            description: "`git commit`, with `-m`, `-a` or `-am`.",
          },
          {
            term: "git co / cb",
            description: "`git checkout` / `git checkout -b`",
          },
          {
            term: "git sw / swc",
            description: "`git switch` / `git switch -c`",
          },
          {
            term: "git m / mc",
            description: "`git merge` / `git merge --continue`",
          },
          { term: "git s", description: "`git status -sb`" },
          {
            term: "git main / master / develop",
            description: "Go to that branch and pull.",
          },
          {
            term: "git memain / memaster",
            description:
              "Fetch `main` / `master` and merge it into the current branch.",
          },
          {
            term: "git remain / remaster",
            description:
              "Fetch `main` / `master` and rebase onto it (with autostash).",
          },
          {
            term: "git l / ll",
            description: "One-line log / log with changed files.",
          },
          { term: "git ignore", description: "Append files to `.gitignore`." },
          { term: "git this", description: "Init, add everything and commit." },
          {
            term: "git amend / redo",
            description: "Amend the last commit / keeping its message.",
          },
          { term: "git undo", description: "`reset --mixed HEAD^`" },
          { term: "git discard", description: "`checkout --`" },
          {
            term: "git contrib",
            description: "Contributors and their commit counts.",
          },
          {
            term: "git today",
            description: "Lines of code you’ve written today.",
          },
          { term: "git sync", description: "Pull, then push." },
          {
            term: "git lazy",
            description: `Open [\`lazygit\`](${url.lazygit}).`,
          },
          { term: "git git", description: "Don’t complain about `git git`." },
        ],
      },
    ],
  },
  {
    id: "bin",
    title: "Bin",
    intro: `Small scripts in [\`bin/\`](https://github.com/ryck/dotfiles/tree/master/bin), on your \`PATH\`.`,
    groups: [
      {
        entries: [
          {
            term: "brew-usage",
            href: repo("bin/brew-usage"),
            description:
              "List Homebrew formulae and apps by when you last used them, to spot ones to remove.",
          },
          {
            term: "emptytrash",
            href: repo("bin/emptytrash"),
            description: "Empty the Trash on all mounted volumes.",
          },
          {
            term: "fzf-preview <file>",
            href: repo("bin/fzf-preview"),
            description:
              "Preview a file for fzf: Markdown rendered with `glow`, the rest with `bat`. Used by `Ctrl-T`.",
          },
          {
            term: "git-cleanup [--force]",
            href: repo("bin/git-cleanup"),
            description: "Remove old Git branches.",
          },
          {
            term: "git-fork <author>",
            href: repo("bin/git-fork"),
            description: "Add an `upstream` remote.",
          },
          {
            term: "git-upstream [branch]",
            href: repo("bin/git-upstream"),
            description: "Sync a branch with upstream (defaults to `master`).",
          },
          {
            term: "gz <file>",
            href: repo("bin/gz"),
            description: "Get a file’s gzipped size.",
          },
          {
            term: "n <cmd>",
            href: repo("bin/n"),
            description: "Run a binary from the project’s `node_modules/.bin`.",
          },
          {
            term: "nyan",
            href: repo("bin/nyan"),
            description: "Print nyan cat.",
          },
          {
            term: "password",
            href: repo("bin/password"),
            description: "Generate a random password and copy it.",
          },
        ],
      },
    ],
  },
  {
    id: "plugins",
    title: "Zsh plugins",
    intro: `Loaded with [zgenom](https://github.com/jandamm/zgenom) from [\`home/.zshrc\`](${repo("home/.zshrc")}).`,
    groups: [
      {
        title: "Oh My Zsh",
        entries: [
          {
            term: "Git & GitHub",
            description: [
              omz("git"),
              omz("git-commit"),
              omz("gh"),
              omz("gitignore"),
            ].join(", "),
          },
          {
            term: "History & navigation",
            description: [
              omz("history-substring-search"),
              omz("fzf"),
              omz("zoxide"),
              omz("dirhistory"),
            ].join(", "),
          },
          {
            term: "Runtimes & packages",
            description: [
              omz("mise"),
              omz("npm"),
              omz("uv"),
              omz("brew"),
              omz("direnv"),
            ].join(", "),
          },
          {
            term: "Containers & terminal",
            description: [
              omz("docker"),
              omz("docker-compose"),
              omz("tmux"),
            ].join(", "),
          },
          {
            term: "Helpers",
            description: [
              omz("sudo"),
              omz("extract"),
              omz("copypath"),
              omz("copyfile"),
              omz("copybuffer"),
              omz("magic-enter"),
              omz("fancy-ctrl-z"),
              omz("aliases"),
              omz("common-aliases"),
              omz("command-not-found"),
              omz("tldr"),
              omz("macos"),
              omz("vscode"),
            ].join(", "),
          },
        ],
      },
      {
        title: "Other",
        entries: [
          {
            term: "Starship",
            href: "https://starship.rs",
            description: `The prompt, configured in [\`config/starship\`](${repo("config/starship/starship.toml")}).`,
          },
          {
            term: "fast-syntax-highlighting",
            href: "https://github.com/zdharma-continuum/fast-syntax-highlighting",
            description: "Commands are coloured as you type; typos turn red.",
          },
          {
            term: "zsh-autosuggestions",
            href: "https://github.com/zsh-users/zsh-autosuggestions",
            description: "Fish-like suggestions from history.",
          },
          {
            term: "fzf-tab",
            href: url.fzfTab,
            description:
              "Fuzzy `Tab` completion, plus [zsh-completions](https://github.com/zsh-users/zsh-completions).",
          },
          {
            term: "zsh-you-should-use",
            href: "https://github.com/MichaelAquilina/zsh-you-should-use",
            description: "Reminds you when an alias exists for what you typed.",
          },
          {
            term: "zsh-autopair",
            href: "https://github.com/hlissner/zsh-autopair",
            description: "Closes quotes and brackets.",
          },
          {
            term: "omz-plugin-pnpm",
            href: "https://github.com/ntnyq/omz-plugin-pnpm",
            description:
              "pnpm aliases (`p`, `pa`, `pr`, `pd`…) and `PNPM_HOME` on `PATH`.",
          },
          {
            term: "tinted-shell",
            href: "https://github.com/tinted-theming/tinted-shell",
            description: "base16 terminal colour schemes.",
          },
        ],
      },
    ],
  },
  {
    id: "fzf",
    title: "Fuzzy finding (fzf)",
    intro: `[fzf](${url.fzf}) takes any list, lets you type a few letters to narrow it, and pastes what you pick. Files and folders come from [fd](https://github.com/sharkdp/fd), so dotfiles show up and \`.git\` and anything \`.gitignore\` excludes stay out. Set up in [\`lib/tools.zsh\`](${repo("lib/tools.zsh")}).`,
    groups: [
      {
        title: "Shortcuts",
        entries: [
          {
            term: "Ctrl-T",
            description: `Pick files and paste their paths, with a preview: \`glow\` for Markdown, \`bat\` for the rest ([\`fzf-preview\`](${repo("bin/fzf-preview")})).`,
          },
          {
            term: "Esc then C",
            description:
              "Pick a folder below this one and `cd` into it, previewed as an `eza` tree (`Option-C` if your terminal sends Option as Alt).",
          },
          {
            term: "Tab",
            description: `Fuzzy completion menu ([fzf-tab](${url.fzfTab})). After \`cd\`, it previews each folder’s contents.`,
          },
          {
            term: "** then Tab",
            description:
              "fzf completion for what goes there: `vim src/**`, `cd ~/Projects/**`, `kill -9 **` (processes), `ssh **` (hosts), `export **` (variables).",
          },
          {
            term: "Ctrl-R",
            description:
              "History search, but that’s [Atuin](https://atuin.sh), not fzf.",
          },
        ],
      },
      {
        title: "Inside the picker",
        entries: [
          {
            term: "↑ ↓, Ctrl-J Ctrl-K",
            description: "Move through the list.",
          },
          { term: "Tab", description: "Mark several items." },
          { term: "Enter / Esc", description: "Accept, or cancel." },
          { term: "Ctrl-/", description: "Hide or show the preview." },
          {
            term: "Search syntax",
            description:
              "`src test` matches both words, `'exact` matches literally, `^start` and `end$` anchor, `!skip` excludes, `a | b` matches either.",
          },
        ],
      },
      {
        title: "In your own commands",
        entries: [
          {
            term: "rg -l TODO | fzf --preview 'fzf-preview {}'",
            description: "Files with TODOs, previewed.",
          },
          {
            term: "git branch | fzf | xargs git switch",
            description: "Switch branch.",
          },
          {
            term: "brew list | fzf -m | xargs brew uninstall",
            description: "Uninstall several packages.",
          },
        ],
      },
    ],
  },
  {
    id: "mise",
    title: "Runtimes (mise)",
    intro: `[mise](https://mise.jdx.dev) installs and switches Node, Python, Go and pnpm, replacing nvm, fnm and pyenv. The global versions are set in [\`config/mise/config.toml\`](${repo("config/mise/config.toml")}), linked to \`~/.config/mise/config.toml\`. Globally, every tool follows its newest stable release. Staying on an older or pinned version is each project’s call, in its own files.`,
    groups: [
      {
        title: "Global versions",
        entries: [
          {
            term: 'node, python, go, pnpm = "latest"',
            description:
              "The newest stable release of each, skipping betas, alphas and release candidates.",
          },
        ],
      },
      {
        title: "How it fits in",
        entries: [
          {
            term: "Per project",
            description:
              'A project’s `mise.toml` or `.tool-versions` wins inside its folder, and so do `.nvmrc`, `.node-version` and `.python-version`. They take rules too: `"24"` for the newest 24.x, or `"24.11.1"` to pin one.',
          },
          {
            term: "Shell",
            description: `The ${omz("mise")} plugin switches versions as you \`cd\` between projects. [\`.zprofile\`](${repo("home/.zprofile")}) puts mise’s shims on \`PATH\` for login shells that don’t load \`.zshrc\`.`,
          },
          {
            term: "bootstrap",
            description: "Runs `mise install` on a new Mac.",
          },
          {
            term: "update",
            description:
              'Runs `mise upgrade`, which installs the newest version each rule allows. A project’s `"24"` never jumps to 26: it edits its own rule for that.',
          },
          {
            term: "Old versions",
            description: "Stay until nothing uses them, then mise prunes them.",
          },
        ],
      },
      {
        title: "Handy commands",
        entries: [
          {
            term: "mise ls",
            description:
              "Installed and active versions, and which file set each one.",
          },
          {
            term: "mise outdated",
            description: "What `update` would upgrade.",
          },
          {
            term: "mise use node@26",
            description: "Set a version for the current project.",
          },
        ],
      },
    ],
  },
  {
    id: "macos",
    title: "macOS settings",
    intro: `Optional: \`bootstrap\` asks before applying them, and [\`scripts/macos.sh\`](${repo("scripts/macos.sh")}) applies them again any time, with every line explained. No \`sudo\`, nothing deleted, nothing that weakens security. Last tested on ${macosTested}. Apple renames and drops these settings between releases.`,
    groups: [
      {
        title: "Keyboard and typing",
        entries: [
          {
            term: "Globe (fn) key",
            description:
              "Does nothing, so [tinycast](https://tinycast.dev) can use it for hold-to-talk dictation.",
          },
          {
            term: "Key repeat",
            description:
              "The fastest the Settings slider allows. Press-and-hold stays on, so holding a letter still offers á, é, ñ.",
          },
          {
            term: "Keyboard navigation",
            description: "`Tab` moves through every control in dialogs.",
          },
          {
            term: "Smart quotes, dashes and autocorrect",
            description: "Off, so pasted code and commands stay as typed.",
          },
        ],
      },
      {
        title: "Shortcuts",
        entries: [
          {
            term: "⌘Space / ⌥⌘Space",
            description:
              "Spotlight’s shortcuts are off, leaving `⌘Space` to tinycast’s launcher. Spotlight’s index stays on.",
          },
          {
            term: "Dictation shortcut",
            description:
              "Off, so only tinycast starts dictation. macOS Dictation stays enabled.",
          },
        ],
      },
      {
        title: "Dock, Spaces and hot corners",
        entries: [
          {
            term: "Dock",
            description: "Hides itself, at icon size 35.",
          },
          {
            term: "Spaces",
            description: "Stay in a fixed order instead of rearranging.",
          },
          {
            term: "Top-right corner",
            description:
              "Starts the screen saver, which asks for the password straight away (`sysadminctl` asks for yours the first time).",
          },
        ],
      },
      {
        title: "Finder",
        entries: [
          {
            term: "View",
            description:
              "List view, every file extension, path and status bars, folders first.",
          },
          {
            term: "Sidebar",
            description:
              "Shown, with Tags collapsed. Favourites are set by hand: macOS has no command for them.",
          },
          {
            term: "Desktop",
            description:
              "Icons for external drives and removable media, not the internal disk.",
          },
          {
            term: "Search",
            description: "Looks in the current folder, not the whole Mac.",
          },
          {
            term: "Extensions",
            description: "No warning when changing one.",
          },
          { term: "~/Library", description: "Shown." },
          {
            term: ".DS_Store",
            description: "Not written to network or USB drives.",
          },
        ],
      },
      {
        title: "Everything else",
        entries: [
          { term: "Trackpad", description: "Tap to click is off." },
          {
            term: "Dialogs",
            description:
              "Save and print dialogs open expanded, and new documents save to disk rather than iCloud.",
          },
          { term: "TextEdit", description: "Starts in plain text." },
          {
            term: "Screenshots",
            description:
              "Saved to `~/Pictures/Screenshots`, without the window shadow.",
          },
          {
            term: "Time Machine",
            description: "Stops offering every new disk for backups.",
          },
          {
            term: "Photos",
            description: "Doesn’t open when a phone is plugged in.",
          },
        ],
      },
    ],
  },
]
