/**
 * The features page: every feature explained for someone new to the terminal.
 * The dotfiles README is the source of truth for what each one does.
 *
 * Strings take `code` and [links](url), rendered by <InlineText>. A feature's
 * id is its anchor and the name of its recording and poster:
 * `public/features/<id>.mp4` and `.webp`.
 */

export type Feature = {
  id: string
  title: string
  body: string
  tryIt: string
  /** The recording's size in pixels, and what it shows. */
  clip: { width: number; height: number; label: string }
  /** The program behind it, linked beside the title. */
  tool?: { name: string; href: string }
  /** Its tab, in a section laid out as tabs. */
  tab?: { label: string; command: string }
}

export type FeatureSection = {
  id: string
  title: string
  layout: "lead" | "grid" | "rows" | "tabs" | "notes"
  features: Feature[]
  /** Things to know that have no recording. */
  more?: { title?: string; entries: { term: string; description: string }[] }
}

/**
 * What can be pasted into a terminal, so it copies when clicked. Not keys, and
 * not the examples that only work typed, like `cd ....`.
 */
export const commands: ReadonlySet<string> = new Set(
  `time zsh -i -c exit|cd|gti|git|git branch|als clone|vim|cat|z|rg coat|fd md|ls|lt|git diff|lg|help mkdir|md README.md|top|extract|mkd|tmux|git s|git l|gi node > .gitignore|cdf|dl|dt|pj|copypath|copyfile|password|o|oo|show|hide|term|git undo|git amend|git remain|git feat "message"|git-cleanup|update|brew-usage`.split(
    "|"
  )
)

export const features: FeatureSection[] = [
  {
    id: "start",
    title: "The basics",
    layout: "lead",
    features: [
      {
        id: "prompt",
        title: "A prompt that tells you where you are",
        body: "The prompt is the text before your cursor. Think of it as a car dashboard: which folder you are in, which version of your project you are on, and how many lines you have changed. If a command fails, the arrow turns red. If one is slow, the time it took appears on the right. It is drawn by [Starship](https://starship.rs).",
        tryIt: "Nothing to do. Just look at the line above your cursor.",
        clip: {
          width: 1200,
          height: 440,
          label:
            "The prompt showing git changes, a red arrow after a failure and the time taken",
        },
      },
      {
        id: "startup",
        title: "It opens almost instantly",
        body: "Every new terminal window has to load its settings first. If that takes a second, you feel it dozens of times a day. Here, the slow parts were removed and the rest is saved and reused. I measured about 0.2 seconds on my Mac, around four times faster than before. The recording took 0.25, as it was also busy recording.",
        tryIt:
          "Type `time zsh -i -c exit` to start a shell, close it, and see how long that took.",
        clip: {
          width: 800,
          height: 420,
          label: "Timing how long the shell takes to start",
        },
      },
      {
        id: "runtimes",
        title: "The right version for every project",
        body: "Projects are built with languages such as Node, Python or Go, and an older project may need an older version. [mise](https://mise.jdx.dev) reads what each project asks for and switches for you, like a toolbox that hands you the right size spanner. The prompt shows which one you got.",
        tryIt: "Walk into a project folder with `cd` and look at the prompt.",
        clip: {
          width: 800,
          height: 420,
          label:
            "The Node, Go and Python versions changing from folder to folder",
        },
      },
    ],
  },
  {
    id: "typing",
    title: "Less typing",
    layout: "grid",
    features: [
      {
        id: "suggestions",
        title: "It finishes your sentences",
        body: "Like the grey text your phone suggests while you write a message. As you type, the shell shows a command you used before that starts the same way. Take it or ignore it.",
        tryIt:
          "Start typing something you have run before, then press `→` to accept.",
        clip: {
          width: 800,
          height: 300,
          label: "Grey suggestions being accepted with the right arrow",
        },
      },
      {
        id: "highlight",
        title: "Typos turn red before you press Enter",
        body: "A spell checker for commands. Commands that exist turn green and ones that don’t turn red, so you spot `gti` before it fails.",
        tryIt: "Type `gti`, then fix it to `git`, and watch the colour.",
        clip: {
          width: 800,
          height: 300,
          label: "A mistyped command in red, then corrected",
        },
      },
      {
        id: "autopair",
        title: "Quotes and brackets close themselves",
        body: "Open a quote or a bracket and its partner appears after the cursor. No more errors because you forgot the last one.",
        tryIt: 'Type `echo "hello (world` and look at what follows the cursor.',
        clip: {
          width: 800,
          height: 300,
          label: "Closing quotes and brackets appearing on their own",
        },
      },
      {
        id: "smartdots",
        title: "Dots take you up",
        body: "In a terminal, `..` means “the folder above this one”. To climb several, you normally write `../../..`. Here you just keep pressing the dot.",
        tryIt: "Type `cd ....` and watch it expand as you go.",
        clip: {
          width: 800,
          height: 300,
          label: "Dots expanding into a longer path",
        },
      },
      {
        id: "sudo",
        title: "Forgot to ask for permission? Esc Esc",
        body: "Some commands need administrator permission, which you give by putting `sudo` in front. When you forget, you do not have to go back to the start of the line.",
        tryIt: "Type a command, then press `Esc` twice.",
        clip: {
          width: 800,
          height: 300,
          label: "Pressing Esc twice adds sudo to the front",
        },
      },
      {
        id: "magic-enter",
        title: "Enter on an empty line does something useful",
        body: "Pressing Enter with nothing typed usually gives you a blank line. Here it answers the question you probably had: inside a git project it lists what you changed, anywhere else it lists the files.",
        tryIt: "Go to a project folder and press `Enter`.",
        clip: {
          width: 800,
          height: 300,
          label: "Pressing Enter on an empty line shows the git status",
        },
      },
      {
        id: "should-use",
        title: "It teaches you the shortcuts",
        body: "An alias is a nickname for a longer command. There are hundreds, and nobody memorises them. So when you type the long version, it tells you the short one.",
        tryIt: "Type `git branch` and read the line in yellow.",
        clip: {
          width: 800,
          height: 300,
          label: "A reminder that git branch has a shorter alias",
        },
      },
      {
        id: "als",
        title: "Search all the shortcuts",
        body: "A phone book for those nicknames. Give it a word and it lists every shortcut that mentions it.",
        tryIt: "Type `als clone` to see the ones about cloning.",
        clip: {
          width: 800,
          height: 300,
          label: "Searching the aliases for the word clone",
        },
      },
      {
        id: "ctrl-z",
        title: "Pause something and come back",
        body: "Say you are editing a file and need to run one quick command. `Ctrl-Z` minimises the editor and gives you the prompt back. The same keys bring it back where you left it.",
        tryIt: "Open a file with `vim`, press `Ctrl-Z`, then press it again.",
        clip: {
          width: 800,
          height: 300,
          label: "Suspending vim and returning to it with the same key",
        },
      },
    ],
  },
  {
    id: "finding",
    title: "Finding things",
    layout: "rows",
    features: [
      {
        id: "atuin",
        title: "Search everything you ever typed",
        body: "Browser history, for your terminal. [Atuin](https://atuin.sh) remembers your commands, and commands that look like they contain a password are left out. Your history stays on your Mac unless you sign up for its sync.",
        tryIt:
          "Press `Ctrl-R`, type a few letters, then `Tab` to put the result on your line.",
        clip: {
          width: 900,
          height: 600,
          label: "Searching command history with Atuin",
        },
      },
      {
        id: "up-arrow",
        title: "The up arrow, but smarter",
        body: "Normally `↑` walks back through every command. Here, type part of a command first and it only stops at the ones that contain it.",
        tryIt: "Type `git`, then press `↑` a few times.",
        clip: {
          width: 900,
          height: 300,
          label: "Stepping through past commands that contain git",
        },
      },
      {
        id: "fzf-tab",
        title: "Tab opens a menu",
        body: "`Tab` completes what you are typing. When there is more than one answer you get a menu, and typing narrows it down.",
        tryIt: "Type `cat`, a space, then press `Tab` and type part of a name.",
        clip: {
          width: 900,
          height: 420,
          label: "A completion menu being filtered",
        },
      },
      {
        id: "ctrl-t",
        title: "Pick a file without knowing where it is",
        body: "A search box for every file under the folder you are in. Choose one and its full path lands on your line.",
        tryIt: "Press `Ctrl-T`, type part of the name, press `Enter`.",
        clip: {
          width: 900,
          height: 420,
          label: "Picking a file with fzf",
        },
      },
      {
        id: "zoxide",
        title: "Jump to a folder by name",
        body: "Speed dial for folders. [zoxide](https://github.com/ajeetdsouza/zoxide) remembers where you have been, so part of a name takes you there from anywhere. Plain `cd` does it too.",
        tryIt: "Type `z` and part of a folder you have visited.",
        clip: {
          width: 900,
          height: 420,
          label: "Jumping between projects by partial name",
        },
      },
      {
        id: "search",
        title: "Search inside files, or by file name",
        body: "Two fast searchers. [ripgrep](https://github.com/BurntSushi/ripgrep) (`rg`) looks for words inside your files. [fd](https://github.com/sharkdp/fd) looks for files by name. Both skip what your project ignores.",
        tryIt: "Type `rg coat` to find a word, or `fd md` to find a file.",
        clip: {
          width: 900,
          height: 420,
          label: "Searching text with ripgrep and file names with fd",
        },
      },
    ],
    more: {
      title: "More ways to get around",
      entries: [
        {
          term: "Option-← / →",
          description:
            "Back and forward through the folders you visited, like a browser.",
        },
        {
          term: "Option-↑ / ↓",
          description:
            "Up to the parent folder, or down into the first folder inside.",
        },
        {
          term: "Esc then C",
          description: "Pick a folder from a searchable list and go into it.",
        },
        {
          term: "cdf",
          description: "Go to the folder open in the front Finder window.",
        },
        {
          term: "dl, dt, pj",
          description: "Go to Downloads, Desktop or Projects.",
        },
      ],
    },
  },
  {
    id: "tools",
    title: "Nicer versions of everyday tools",
    layout: "tabs",
    features: [
      {
        id: "eza",
        title: "File lists with icons",
        tool: { name: "eza", href: "https://github.com/eza-community/eza" },
        body: "Type `ls` as always and `eza` answers with colours and an icon for each kind of file. `lt` draws the folders as a tree.",
        tryIt: "Type `ls`, then `lt`.",
        clip: {
          width: 1000,
          height: 600,
          label: "Listing files with icons, then as a tree",
        },
        tab: {
          label: "List files",
          command: "ls",
        },
      },
      {
        id: "bat",
        title: "Read files in colour",
        tool: { name: "bat", href: "https://github.com/sharkdp/bat" },
        body: "`cat` prints a file on screen. With `bat` it comes with line numbers, colours, and a mark next to lines you changed.",
        tryIt: "Type `cat` and a file name.",
        clip: {
          width: 1000,
          height: 600,
          label: "Showing a file with syntax highlighting",
        },
        tab: {
          label: "Read a file",
          command: "cat",
        },
      },
      {
        id: "delta",
        title: "See what changed",
        tool: { name: "delta", href: "https://github.com/dandavison/delta" },
        body: "Tracked changes, like in a word processor. `delta` shows old lines in red and new ones in green, and highlights the exact words that differ.",
        tryIt: "Change a file in a project and type `git diff`.",
        clip: {
          width: 1000,
          height: 600,
          label: "A git diff with word-level highlighting",
        },
        tab: {
          label: "See changes",
          command: "git diff",
        },
      },
      {
        id: "lazygit",
        title: "Git without memorising commands",
        tool: {
          name: "lazygit",
          href: "https://github.com/jesseduffield/lazygit",
        },
        body: "Git keeps the history of your project, and it has a lot of commands. `lazygit` puts your changes, branches and history on one screen you move around with the arrow keys.",
        tryIt: "Inside a project, type `lg`. Press `q` to leave.",
        clip: {
          width: 1000,
          height: 600,
          label: "Moving through changes and commits in lazygit",
        },
        tab: {
          label: "Use git",
          command: "lg",
        },
      },
      {
        id: "tldr",
        title: "Help you can actually read",
        tool: {
          name: "tealdeer",
          href: "https://github.com/tealdeer-rs/tealdeer",
        },
        body: "The built-in manuals are long. `help` shows a short page with the examples people really use.",
        tryIt: "Type `help mkdir`.",
        clip: {
          width: 1000,
          height: 600,
          label: "Short practical examples for the mkdir command",
        },
        tab: {
          label: "Get help",
          command: "help",
        },
      },
      {
        id: "glow",
        title: "Read notes nicely formatted",
        tool: { name: "glow", href: "https://github.com/charmbracelet/glow" },
        body: "Many projects explain themselves in a README file, written in Markdown. `glow` shows it with headings and lists instead of raw symbols.",
        tryIt: "Type `md README.md`. Press `q` to leave.",
        clip: {
          width: 1000,
          height: 600,
          label: "A README rendered in the terminal",
        },
        tab: {
          label: "Read notes",
          command: "md",
        },
      },
      {
        id: "btop",
        title: "Activity Monitor in the terminal",
        tool: { name: "btop", href: "https://github.com/aristocratos/btop" },
        body: "See how busy your Mac is with live graphs. `btop` takes over the old `top`. It also lists running programs, disks and network, which are hidden in this clip.",
        tryIt: "Type `top`. Press `q` to leave.",
        clip: {
          width: 1000,
          height: 600,
          label: "Live processor and memory graphs",
        },
        tab: {
          label: "Check your Mac",
          command: "top",
        },
      },
      {
        id: "extract",
        title: "Unpack any archive",
        body: "Zip, tar, gz, 7z: each has its own command with its own odd options. `extract` looks at the file and picks for you.",
        tryIt: "Type `extract` and the file name.",
        clip: {
          width: 1000,
          height: 600,
          label: "Unpacking an archive and listing what was inside",
        },
        tab: {
          label: "Unpack files",
          command: "extract",
        },
      },
      {
        id: "mkd",
        title: "Make a folder and go in",
        body: "Two steps you always do together, in one.",
        tryIt: "Type `mkd` and a name.",
        clip: {
          width: 1000,
          height: 600,
          label: "Creating a folder and entering it",
        },
        tab: {
          label: "Make a folder",
          command: "mkd",
        },
      },
      {
        id: "tmux",
        title: "Split one window into many",
        tool: { name: "tmux", href: "https://github.com/tmux/tmux" },
        body: "`tmux` divides a terminal into panes, so you can run something on one side and type on the other. It can also restore your layout after a restart.",
        tryIt:
          "Type `tmux`, then `Ctrl-A` followed by `Ctrl-V` to split sideways, or `Ctrl-H` to split downwards.",
        clip: {
          width: 1200,
          height: 600,
          label: "Splitting a terminal into panes",
        },
        tab: {
          label: "Split the window",
          command: "tmux",
        },
      },
    ],
    more: {
      title: "Handy one-word commands",
      entries: [
        {
          term: "Ctrl-O",
          description: "Copy what you have typed to the clipboard.",
        },
        {
          term: "copypath, copyfile",
          description:
            "Copy the current folder’s path, or the contents of a file.",
        },
        {
          term: "password",
          description: "Make a random password and copy it.",
        },
        {
          term: "o, oo",
          description: "Open a file, or the current folder in Finder.",
        },
        {
          term: "show, hide",
          description: "Show or hide hidden files in Finder.",
        },
        {
          term: "term",
          description:
            "Open Ghostty, the terminal app these settings are made for.",
        },
        {
          term: "direnv",
          description:
            "Load settings that belong to one folder when you enter it, and unload them when you leave.",
        },
      ],
    },
  },
  {
    id: "git",
    title: "Git, shortened",
    layout: "grid",
    features: [
      {
        id: "git-aliases",
        title: "Short names for common commands",
        body: "`git s` is a short status and `git l` draws your history as a graph. There are more for saving, switching, undoing and tidying up.",
        tryIt: "Inside a project, type `git s`, then `git l`.",
        clip: {
          width: 800,
          height: 420,
          label: "A short status followed by a history graph",
        },
      },
      {
        id: "gitignore",
        title: "A ready-made ignore list",
        body: "Some files should never be saved in git, such as downloaded packages. A `.gitignore` file lists them, and `gi` writes one for whatever you are using.",
        tryIt: "In a new project, type `gi node > .gitignore`.",
        clip: {
          width: 800,
          height: 420,
          label: "Generating a gitignore file for Node",
        },
      },
    ],
    more: {
      title: "More git shortcuts",
      entries: [
        {
          term: "git undo",
          description: "Undo your last commit but keep the changes.",
        },
        {
          term: "git amend",
          description: "Change the last commit instead of making a new one.",
        },
        {
          term: "git remain",
          description: "Put your work on top of the latest main branch.",
        },
        {
          term: 'git feat "message"',
          description: "Write a commit in the Conventional Commits style.",
        },
        {
          term: "git-cleanup",
          description:
            "List local branches that are gone online. Add `--force` to delete them.",
        },
      ],
    },
  },
  {
    id: "upkeep",
    title: "Setup and upkeep",
    layout: "notes",
    features: [],
    more: {
      entries: [
        {
          term: "One command to set up",
          description:
            "A [Brewfile](https://github.com/ryck/dotfiles/blob/master/Brewfile.md) is a shopping list of apps and tools. On a new Mac, `bootstrap.sh` installs everything on it, plus Node, Python, Go and pnpm.",
        },
        {
          term: "Optional Mac settings",
          description:
            "`bootstrap.sh` can also set up macOS the way I like it: faster keys, no smart quotes or autocorrect, Finder showing extensions and the path bar, a hidden Dock, a top-right corner that locks the screen, and the Globe key, `⌘Space` and Dictation shortcut freed for [tinycast](https://tinycast.dev). It asks first, and [`scripts/macos.sh`](https://github.com/ryck/dotfiles/blob/master/scripts/macos.sh) explains every line and applies them again any time. The [reference](/reference#macos) lists them all.",
        },
        {
          term: "One command to update",
          description:
            "`update` refreshes the dotfiles, plugins, apps and languages, then shows a ✓ or ✗ for each step. It asks for your password first.",
        },
        {
          term: "Updates that do not get stuck",
          description:
            "Apps like to write in their own settings files, which can block an update. Here only the files that belong to the dotfiles are linked, and `update` stops if you have edits you have not saved.",
        },
        {
          term: "Room for your own settings",
          description:
            "Put yours in `~/.zshlocal`, your name and email in `~/.gitlocal`, and extra zsh files in `custom/`. Updates leave them alone.",
        },
        {
          term: "One set of rules for AI tools",
          description:
            "A single instructions file is shared with Claude Code, Codex, Cursor, GitHub Copilot and opencode, if you have them.",
        },
        {
          term: "Desktop notifications",
          description:
            "Ghostty tells you when a command that took more than 10 seconds finishes while you are in another window.",
        },
        {
          term: "Which apps do I still use?",
          description:
            "`brew-usage` lists your Homebrew packages by when you last used them.",
        },
      ],
    },
  },
]
