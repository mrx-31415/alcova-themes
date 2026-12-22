// Goes through the open requests: adds, changes or removes the theme, or says what to change. The workflow commits what is left in the folder.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { asked, judge } from './judge.mjs'
import { build } from './list.mjs'
const { REPO, MANUAL } = process.env, gh = (...a) => execFileSync('gh', a, { encoding: 'utf8', maxBuffer: 5e7 })
const blocked = readFileSync('tools/blocked.txt', 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'))
// All of them, not only the one that started this: runs that wait for each other can be skipped.
const git = (...a) => execFileSync('git', a, { stdio: 'inherit' })
/** Commits the folder as it is now, if that is any different. */
function keep(message) {
  git('add', '-A', 'themes', 'authors.json', 'index.json', 'pictures', 'README.md')
  try { execFileSync('git', ['diff', '--cached', '--quiet']); return } catch { /* there is something */ }
  git('commit', '-qm', message); git('push', '-q', 'origin', 'HEAD:main')
}
// Themes can also be added, changed or deleted right here, by whoever looks after them.
build('.'); keep('Update the list')
const open = JSON.parse(gh('api', `repos/${REPO}/issues?state=open&sort=created&direction=asc&per_page=100`)), after = []
for (const i of open) {
  const want = i.pull_request ? null : asked(i.body), has = l => i.labels.some(x => x.name === l), n = String(i.number)
  if (!want) continue
  // An answer carries a mark of what it was about, so the same thing isn't answered twice and a change is never missed.
  const mark = `<!-- seen ${createHash('sha256').update(i.body).digest('hex').slice(0, 16)} -->`
  if (has('needs a change') && JSON.parse(gh('api', `repos/${REPO}/issues/${n}/comments?per_page=100`)).some(c => c.user.login === 'github-actions[bot]' && c.body.includes(mark))) continue
  const authors = JSON.parse(readFileSync('authors.json', 'utf8')), r = judge({ want, author: i.user.login, list: JSON.parse(readFileSync('index.json', 'utf8')).themes, blocked, keeper: i.author_association === 'OWNER' })
  const say = body => gh('issue', 'comment', n, '-R', REPO, '--body', body), label = (...a) => gh('issue', 'edit', n, '-R', REPO, ...a)
  if (!r.ok) {
    say(`Thanks! This isn't ready yet:\n\n${r.problems.map(p => `- ${p.replace(/[<>@`]/g, '')}`).join('\n')}\n\nEdit what you wrote above and it is looked at again.\n${mark}`)
    label('--add-label', 'needs a change'); continue
  }
  if (MANUAL === 'true' && !r.removed && !has('approved')) { if (!has('waiting')) { say('This passes the checks. Someone will have a look and add it.'); label('--add-label', 'waiting') } continue }
  if (has('needs a change')) label('--remove-label', 'needs a change')
  const path = `themes/${r.id}.toml`
  if (r.removed) { rmSync(path); delete authors[r.id] } else { writeFileSync(path, want.file); authors[r.id] ??= { by: i.user.login, added: new Date().toISOString().slice(0, 10) } }
  writeFileSync('authors.json', JSON.stringify(authors, null, 1) + '\n'); build('.')
  after.push({ n, body: r.removed ? `**${r.name}** is removed.` : `**${r.name}** is ${r.changed ? 'changed' : 'in'}. Alcova shows it under More themes within a few minutes.${r.hard.length ? `\n\nSome of it is hard to read, so its card says so:\n${r.hard.map(h => `- ${h}`).join('\n')}` : ''}` })
}
// Only said once it is true.
if (after.length) {
  keep(`Themes: ${after.map(a => '#' + a.n).join(', ')}`)
  for (const a of after) { gh('issue', 'comment', a.n, '-R', REPO, '--body', a.body); gh('issue', 'close', a.n, '-R', REPO) }
}
console.log(`${open.length} open, ${after.length} done`)
