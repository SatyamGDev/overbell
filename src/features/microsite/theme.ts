import type { Theme } from './types'

/** Turns a site's theme into CSS variables. Components only ever read the variables. */
export function themeCss(theme: Theme): string {
  const vars: string[] = [
    `--font-display:${theme.fonts.display}`,
    `--font-body:${theme.fonts.body}`,
    `--display-weight:${theme.display.weight}`,
    `--display-tracking:${theme.display.tracking}`,
    `--display-leading:${theme.display.leading}`,
    `--action-bg:${theme.action.bg}`,
    `--action-fg:${theme.action.fg}`,
    `--focus:${theme.focus}`,
    `--button-radius:${theme.buttonRadius}`,
  ]
  for (const [name, tone] of Object.entries(theme.tones)) {
    vars.push(`--${name}-bg:${tone.bg}`, `--${name}-fg:${tone.fg}`)
  }
  return `:root{${vars.join(';')}}`
}
