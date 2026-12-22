// Decides about one request. It only ever reads what was sent as text; nothing from it is run.
import { createHash } from 'node:crypto'
import { builtIn, check, tidy } from './check.mjs'
import { rude } from './names.mjs'
const NAME = /^[\p{L}\p{N}][\p{L}\p{M}\p{N} '&.-]{1,39}$/u, MOST = 40
const same = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
/** A file name from a theme's name. One without any plain letters gets a number that stays the same. */
export const slug = name => name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '') || 't-' + createHash('sha256').update(name.normalize('NFKC')).digest('hex').slice(0, 10)
/** What a filled-in form asks for, or null when the issue is about something else. */
export function asked(body) {
  const text = (body ?? '').replace(/\r\n/g, '\n'), file = /^### Theme file\n+```[a-z]*\n([^]*?)\n```\s*$/m.exec(text), gone = /^### Theme to remove\n+([^\n]+)$/m.exec(text)
  return file ? { file: file[1] + '\n' } : gone ? { remove: gone[1].trim() } : null
}
/** list: what index.json holds now; approved: whoever looks after this repo let the name through; keeper: the request is from whoever looks after this repo, who may remove any theme. */
export function judge({ want, author, list, approved = false, keeper = false }) {
  const no = (...problems) => ({ ok: false, problems }), mine = t => t.by.toLowerCase() === author.toLowerCase()
  if (want.remove !== undefined) {
    const t = list.find(t => same(t.name) === same(want.remove))
    return !t ? no('There is no theme with that name here.') : !mine(t) && !keeper ? no('Only the one who shared a theme can remove it.') : { ok: true, id: t.id, name: t.name, removed: true }
  }
  const r = check(want.file)
  if (!r.ok) return no(...r.problems)
  const name = r.theme.name, id = slug(name), had = list.find(t => t.id === id || same(t.name) === same(name)), problems = []
  if (!NAME.test(name)) problems.push('The name can have letters, numbers, spaces and \' & . - and is 2 to 40 characters long.')
  if (builtIn.some(n => same(n) === same(name)) || (had && !mine(had))) problems.push('There is already a theme with that name. Pick another one.')
  if (!approved && rude(name)) problems.push('That name can\'t be used here. Pick another one, or say so in a comment if this is a mistake.')
  if (!had && list.filter(mine).length >= MOST) problems.push(`One person can share ${MOST} themes. Remove one first.`)
  return problems.length ? { ok: false, problems } : { ok: true, id: had?.id ?? id, name, file: tidy(r.theme), hard: r.hard, changed: !!had }
}
