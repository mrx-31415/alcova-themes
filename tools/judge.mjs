// Decides about one proposal. It only ever reads the proposed file as text; nothing from a proposal is run.
import { builtIn, check } from './check.mjs'
const PLACE = /^themes\/([a-z0-9]+(?:-[a-z0-9]+)*)\.toml$/, NAME = /^[\p{L}\p{N}][\p{L}\p{M}\p{N} '&.-]{1,39}$/u, MOST = 40
const same = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
/** files: [{ path, status, text, type }]; list: what index.json holds now; blocked: words no name may have. */
export function judge({ files, author, list, blocked = [] }) {
  const no = (...problems) => ({ ok: false, problems })
  if (files.length !== 1) return no('A proposal has exactly one theme file, and nothing else.')
  const f = files[0], slug = PLACE.exec(f.path)?.[1]
  if (!slug || slug.length > 40) return no('The file goes in `themes/`, named with small letters, numbers and dashes, such as `themes/harbour-lights.toml`.')
  const had = list.find(t => t.id === slug)
  if (had && had.by.toLowerCase() !== author.toLowerCase()) return no('A theme with that file name is already here, and only the one who shared it can change it. Pick another file name.')
  if (f.status === 'removed') return had ? { ok: true, slug, removed: true, name: had.name } : no('That theme is not here.')
  if (!['added', 'modified'].includes(f.status)) return no('Files can be added, changed or removed, not renamed.')
  if (f.type !== 'file' || typeof f.text !== 'string') return no('That is not a plain file.')
  if (!had && list.filter(t => t.by.toLowerCase() === author.toLowerCase()).length >= MOST) return no(`One person can share ${MOST} themes. Remove one first.`)
  const r = check(f.text)
  if (!r.ok) return no(...r.problems)
  const name = r.theme.name, problems = []
  if (!NAME.test(name)) problems.push('The name can have letters, numbers, spaces and \' & . - and is 2 to 40 characters long.')
  if ([...builtIn, ...list.filter(t => t.id !== slug).map(t => t.name)].some(n => same(n) === same(name))) problems.push('There is already a theme with that name.')
  if (blocked.some(w => same(name).includes(same(w)) || slug.replace(/-/g, '').includes(same(w)))) problems.push('That name can\'t be used here.')
  return problems.length ? { ok: false, problems } : { ok: true, slug, name, hard: r.hard, changed: !!had }
}
