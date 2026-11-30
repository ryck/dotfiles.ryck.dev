/** Canonical links and the install commands, so nothing drifts between pages. */
export const site = {
  name: "ryck’s dotfiles",
  /** Split for the wordmark: the tail takes the brand colour. */
  nameLead: "dot",
  nameAccent: "files",
  url: "https://dotfiles.ryck.dev",
  github: "https://github.com/ryck/dotfiles",
  readme: "https://github.com/ryck/dotfiles#readme",
  changelog: "https://github.com/ryck/dotfiles/blob/master/CHANGELOG.md",
} as const

/** Clone into ~/.dotfiles and link everything, as the repo README does. */
export const installCommand =
  "git clone https://github.com/ryck/dotfiles.git ~/.dotfiles && ~/.dotfiles/install"

/** A new Mac then installs Homebrew, the Brewfile and mise runtimes. */
export const bootstrapCommand = "~/.dotfiles/scripts/bootstrap.sh"
