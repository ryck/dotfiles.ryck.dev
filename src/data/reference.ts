/**
 * The reference page's content, transcribed from the "Under the hood" sections
 * of the dotfiles README (https://github.com/ryck/dotfiles#readme). The README
 * is the source of truth: when it changes, update this file to match.
 *
 * Backticks mark inline code, rendered by <InlineCode>.
 */

export type Entry = { term: string; description: string }
export type Group = { title?: string; entries: Entry[] }
export type Section = {
  id: string
  title: string
  intro?: string
  groups: Group[]
}

export const reference: Section[] = [
  {
    id: "keyboard-shortcuts",
    title: "Keyboard shortcuts",
    groups: [
      {
        entries: [
          {
            term: "Ctrl-R",
            description:
              "Search history with Atuin. Press `Ctrl-R` again to switch between all history, this machine, this session, and this folder.",
          },
          {
            term: "↑ / ↓",
            description:
              "Search history for commands starting with what you’ve typed.",
          },
          {
            term: "Tab",
            description: "Completion menu you can fuzzy-search (fzf-tab).",
          },
          {
            term: "Ctrl-T",
            description: "Pick a file with fzf and insert its path.",
          },
          {
            term: "Esc then C",
            description:
              "Pick a folder with fzf and `cd` into it (`Option-C` if your terminal sends Option as Alt).",
          },
          {
            term: "Esc Esc",
            description: "Re-run the current or previous command with `sudo`.",
          },
          {
            term: "Ctrl-O",
            description:
              "Copy what you’ve typed to the clipboard without running it.",
          },
          {
            term: "Enter",
            description:
              "On an empty prompt: run `gst -u .` (`git status`) in a repo, `ls -lh` elsewhere (magic-enter).",
          },
          {
            term: "Option-← / →",
            description:
              "Back / forward through folders you’ve visited (dirhistory).",
          },
          {
            term: "Option-↑ / ↓",
            description: "Go to the parent folder / into the first subfolder.",
          },
          { term: "Ctrl-← / →", description: "Jump one word back / forward." },
          {
            term: "...",
            description: "Typing dots expands them: `...` → `../..`.",
          },
        ],
      },
    ],
  },
  {
    id: "aliases",
    title: "Aliases",
    intro:
      "Defined in `lib/aliases.zsh`, on top of the Oh My Zsh aliases. Depending on installed tools, `ls` uses `eza`, `cat` uses `bat`, `cd` uses `zoxide`, and `top` uses `btop`. `rm`, `cp` and `mv` ask before deleting or overwriting.",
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
          { term: "term", description: "Open iTerm." },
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
            description:
              "`cd` into the folder open in the front Finder window.",
          },
          { term: "copypath", description: "Copy the current folder’s path." },
          { term: "copyfile <file>", description: "Copy a file’s contents." },
        ],
      },
      {
        title: "Misc",
        entries: [
          {
            term: "update",
            description:
              "Update dotfiles, Zsh plugins, brew, mise runtimes and apt packages (`scripts/update.sh`).",
          },
          {
            term: "bootstrap",
            description: "Run the machine bootstrap (`scripts/bootstrap.sh`).",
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
          { term: "extract <file>", description: "Unpack any archive." },
        ],
      },
      {
        title: "Tools (only when installed)",
        entries: [
          { term: "help", description: "`tldr`" },
          { term: "lg", description: "`lazygit`" },
          { term: "md <file>", description: "Render Markdown with `glow`." },
          { term: "top", description: "`btop`" },
          {
            term: "l / la / lt",
            description:
              "Long list / including hidden files / tree view, with `eza`.",
          },
          {
            term: "cc / ccx",
            description:
              "`claude` / Claude Code in `~/Projects/Playground` with auto permissions.",
          },
          {
            term: "cx / cxx",
            description:
              "`codex` / Codex in `~/Projects/Playground` with `--full-auto`.",
          },
        ],
      },
    ],
  },
  {
    id: "git",
    title: "Git aliases",
    intro:
      "Set in `home/.gitconfig`. Your name, email and machine-specific settings go in `~/.gitlocal`. Diffs use delta, pulls rebase, and new branches push to a same-named remote branch.",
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
          { term: "git lazy", description: "Open `lazygit`." },
          { term: "git git", description: "Don’t complain about `git git`." },
        ],
      },
    ],
  },
  {
    id: "bin",
    title: "Bin",
    intro: "Small scripts in `bin/`, on your `PATH`.",
    groups: [
      {
        entries: [
          {
            term: "brew-usage",
            description:
              "List Homebrew formulae and apps by when you last used them, to spot ones to remove.",
          },
          {
            term: "emptytrash",
            description: "Empty the Trash on all mounted volumes.",
          },
          {
            term: "git-cleanup [--force]",
            description: "Remove old Git branches.",
          },
          {
            term: "git-fork <author>",
            description: "Add an `upstream` remote.",
          },
          {
            term: "git-upstream [branch]",
            description: "Sync a branch with upstream (defaults to `master`).",
          },
          { term: "gz <file>", description: "Get a file’s gzipped size." },
          {
            term: "n <cmd>",
            description: "Run a binary from the project’s `node_modules/.bin`.",
          },
          { term: "nyan", description: "Print nyan cat." },
          {
            term: "password",
            description: "Generate a random password and copy it.",
          },
        ],
      },
    ],
  },
  {
    id: "plugins",
    title: "Zsh plugins",
    intro: "Loaded with zgenom from `home/.zshrc`.",
    groups: [
      {
        title: "Oh My Zsh",
        entries: [
          { term: "Git & GitHub", description: "`git`, `git-commit`, `gh`" },
          {
            term: "History & navigation",
            description:
              "`history-substring-search`, `fzf`, `zoxide`, `dirhistory`",
          },
          {
            term: "Runtimes & packages",
            description: "`mise`, `npm`, `uv`, `brew`, `direnv`",
          },
          {
            term: "Containers & terminal",
            description: "`docker`, `docker-compose`, `tmux`",
          },
          {
            term: "Helpers",
            description:
              "`sudo`, `extract`, `copypath`, `copyfile`, `copybuffer`, `magic-enter`, `aliases`, `common-aliases`, `command-not-found`, `tldr`, `macos`, `vscode`",
          },
        ],
      },
      {
        title: "Other",
        entries: [
          {
            term: "Starship",
            description: "The prompt, configured in `config/starship`.",
          },
          {
            term: "fast-syntax-highlighting",
            description: "Commands are coloured as you type; typos turn red.",
          },
          {
            term: "zsh-autosuggestions",
            description: "Fish-like suggestions from history.",
          },
          {
            term: "fzf-tab",
            description: "Fuzzy `Tab` completion, plus zsh-completions.",
          },
          {
            term: "zsh-you-should-use",
            description: "Reminds you when an alias exists for what you typed.",
          },
          { term: "zsh-autopair", description: "Closes quotes and brackets." },
          {
            term: "omz-plugin-pnpm",
            description:
              "pnpm aliases (`p`, `pa`, `pr`, `pd`…) and `PNPM_HOME` on `PATH`.",
          },
          {
            term: "tinted-shell",
            description: "base16 terminal colour schemes.",
          },
        ],
      },
    ],
  },
]
