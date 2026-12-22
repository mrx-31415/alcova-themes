// Whether a name can be shown to everyone.
import { readFileSync } from 'node:fs'
const at = f => new URL(f, import.meta.url)
const { alone, inside } = JSON.parse(Buffer.from(readFileSync(at('words.txt'), 'utf8').split('\n').filter(l => !l.startsWith('#')).join(''), 'base64').toString('utf8'))
const ALONE = new Set([...alone, ...inside]), OWN = readFileSync(at('blocked.txt'), 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'))
const LIKE = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b' }
const plain = s => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
const only = s => s.replace(/[^\p{L}\p{N}]/gu, '')
/** Ways to read a name: as it is, with numbers as the letters they look like, and with drawn-out letters shortened. */
function* readings(name) { for (const a of [plain(name), plain(name).replace(/(?<=\p{L})\d|\d(?=\p{L})/gu, d => LIKE[d] ?? d)]) { yield a; yield a.replace(/(\p{L})\1{2,}/gu, '$1'); yield a.replace(/(\p{L})\1+/gu, '$1') } }
export function rude(name, own = OWN) {
  // Letters of two alphabets in one word are there to look like something else.
  if (name.split(/[^\p{L}\p{M}]+/u).some(w => ['Latin', 'Cyrillic', 'Greek'].filter(s => new RegExp(`\\p{Script=${s}}`, 'u').test(w)).length > 1)) return true
  for (const r of readings(name)) {
    const words = r.split(/[^\p{L}\p{N}]+/u).filter(Boolean), all = only(r)
    // Single letters with spaces or dots between them are read as a word, and so is the whole name.
    const spelled = r.replace(/(?<![\p{L}\p{N}])(?:[\p{L}\p{N}][^\p{L}\p{N}]+)+[\p{L}\p{N}](?![\p{L}\p{N}])/gu, only).split(/[^\p{L}\p{N}]+/u)
    if ([...words, ...spelled, all].some(w => ALONE.has(w) || (w.endsWith('s') && ALONE.has(w.slice(0, -1)))) || inside.some(w => all.includes(w)) || own.some(w => all.includes(only(plain(w))))) return true
  }
  return false
}
