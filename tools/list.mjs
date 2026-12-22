// Writes index.json, which Alcova reads, and a picture of each theme and the gallery, for people. Themes come from the files; who shared them from authors.json.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { check } from './check.mjs'
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.codePointAt(0)};`)
export function picture({ theme, colours }) {
  const half = (c, x) => `<g transform="translate(${x})"><rect width="200" height="150" fill="${c.bg}"/><rect x="12" y="12" width="176" height="20" rx="8" fill="${c.bg2}"/><circle cx="24" cy="22" r="5" fill="${c.accent}"/><rect x="36" y="19" width="40" height="6" rx="3" fill="${c.ink}"/><rect x="128" y="17" width="50" height="10" rx="5" fill="${c.up}"/>`
    + [0, 1].map(i => `<g transform="translate(${12 + i * 90} 42)"><rect width="86" height="72" rx="7" fill="${c.bg2}"/><path d="M0 7a7 7 0 0 1 7-7h72a7 7 0 0 1 7 7v37H0z" fill="${i ? c.accent2 : c.accent}" opacity=".55"/><rect x="8" y="51" width="52" height="6" rx="3" fill="${c.ink}"/><rect x="8" y="61" width="34" height="5" rx="2.5" fill="${c.dim}"/></g>`).join('')
    + `<rect x="12" y="124" width="58" height="16" rx="7" fill="${c.accent}"/><rect x="24" y="129.500" width="34" height="5" rx="2.5" fill="${c.on}"/><circle cx="84" cy="132" r="5" fill="${c.accent2}"/><circle cx="98" cy="132" r="5" fill="${c.accent3}"/></g>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 150" role="img" aria-label="${esc(theme.name)}, dark and light">${half(colours.dark, 0)}${half(colours.light, 200)}</svg>\n`
}
export function build(root) {
  const authors = JSON.parse(readFileSync(root + '/authors.json', 'utf8')), themes = [], pictures = root + '/pictures', files = readdirSync(root + '/themes').filter(f => f.endsWith('.toml')).sort()
  // Who shared a theme is forgotten with it, so its name is free again.
  const here = Object.fromEntries(Object.entries(authors).filter(([id]) => files.includes(id + '.toml')))
  if (Object.keys(here).length !== Object.keys(authors).length) writeFileSync(root + '/authors.json', JSON.stringify(here, null, 1) + '\n')
  rmSync(pictures, { recursive: true, force: true }); mkdirSync(pictures)
  for (const f of files) {
    const id = f.slice(0, -5), file = readFileSync(`${root}/themes/${f}`, 'utf8'), r = check(file)
    // One that an older checker let in stays out of the list instead of stopping it.
    if (!r.ok) { console.warn(f, r.problems); continue }
    themes.push({ id, name: r.theme.name, by: authors[id]?.by ?? 'alcova', added: authors[id]?.added ?? null, ...(r.hard.length ? { hard: true } : {}), file })
    writeFileSync(`${pictures}/${id}.svg`, picture(r))
  }
  writeFileSync(root + '/index.json', JSON.stringify({ version: 1, themes }, null, 1) + '\n')
  const readme = root + '/README.md'
  if (existsSync(readme)) writeFileSync(readme, readFileSync(readme, 'utf8').replace(/(<!-- themes -->\n)[^]*(<!-- \/themes -->)/, (_, a, b) => a + themes.map(t => `### ${t.name}\nBy ${t.by}\n\n![${t.name}](pictures/${t.id}.svg)\n\n`).join('') + b))
  return themes
}
if (import.meta.url === `file://${process.argv[1]}`) console.log(build(process.argv[2] ?? '.').length, 'themes')
