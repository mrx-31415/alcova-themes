// Bundled into check.mjs by update-checker.sh, from Alcova's own code, so a theme is judged here exactly as it is in the app.
import { COLOURS, parse, rules, write, type Mode, type Palette } from 'alcova/custom'
import { THEMES } from 'alcova/themes'
declare const CSS: string
const palette = (id: string, mode: Mode): Palette => {
  const out: Record<string, string> = {}
  const take = (sel: RegExp) => { for (const m of CSS.matchAll(sel)) for (const [, k, x] of m[1].matchAll(/--([a-z0-9]+):([^;}]+)/g)) if (k in COLOURS) out[k] = x }
  take(/:root,\[data-theme=alcova\]\{([^}]*)\}/g)
  if (mode === 'light') take(/\[data-mode=light\],\[data-theme=alcova\]\[data-mode=light\]\{([^}]*)\}/g)
  if (id !== 'alcova') { take(new RegExp(`(?:^|\\})\\[data-theme=${id}\\]\\{([^}]*)\\}`, 'gm')); if (mode === 'light') take(new RegExp(`\\[data-theme=${id}\\]\\[data-mode=light\\]\\{([^}]*)\\}`, 'g')) }
  for (const k of Object.keys(COLOURS)) if (!/^#[0-9a-f]{3,8}$/i.test(out[k] ?? '')) out[k] = '#0000'
  return out as Palette
}
/** The file as Alcova itself writes it: without comments or anything else that isn't the theme. */
export const tidy = (theme: Parameters<typeof write>[0]) => write({ ...theme, by: undefined })
export const builtIn = THEMES.map(t => t.name)
/** The theme, what is wrong with its file, and what is hard to read; with all its colours, for its picture. */
export function check(text: string) {
  const r = parse(text)
  if (!r.ok) return { ok: false as const, problems: r.problems }
  if (r.skipped.length) return { ok: false as const, problems: r.skipped.map(s => `${s} is not something a theme has`) }
  const base = { dark: palette(r.theme.base, 'dark'), light: palette(r.theme.base, 'light') }
  return { ok: true as const, theme: r.theme, hard: rules(r.theme, base, {}).warnings, colours: { dark: { ...base.dark, ...r.theme.dark }, light: { ...base.light, ...r.theme.light } } }
}
