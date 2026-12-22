// Looks at one pull request, answers it, and merges it if it is fine. Runs from main, never from the proposal.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { judge } from './judge.mjs'
const { REPO, PR, MANUAL } = process.env, gh = (...a) => execFileSync('gh', a, { encoding: 'utf8', maxBuffer: 1e7 })
if (!/^\d+$/.test(PR ?? '')) throw Error('PR is not a number')
const pr = JSON.parse(gh('api', `repos/${REPO}/pulls/${PR}`)), sha = pr.head.sha, author = pr.user.login
if (pr.state !== 'open' || pr.draft || pr.base.ref !== 'main') process.exit(0)
const files = JSON.parse(gh('api', `repos/${REPO}/pulls/${PR}/files?per_page=5`)).map(f => ({ path: f.filename, status: f.status }))
if (files.length === 1 && files[0].status !== 'removed' && /^themes\/[a-z0-9-]+\.toml$/.test(files[0].path)) {
  const c = JSON.parse(gh('api', `repos/${REPO}/contents/${files[0].path}?ref=${sha}`))
  files[0].type = c.type; if (c.type === 'file' && c.size <= 20000) files[0].text = Buffer.from(c.content, 'base64').toString('utf8')
}
const blocked = readFileSync('tools/blocked.txt', 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'))
const r = judge({ files, author, list: JSON.parse(readFileSync('index.json', 'utf8')).themes, blocked })
const say = body => gh('pr', 'comment', PR, '-R', REPO, '--body', body)
if (!r.ok) {
  say(`Thanks for sharing! This isn't ready yet:\n\n${r.problems.map(p => `- ${p.replace(/[<>@`]/g, '')}`).join('\n')}\n\nEdit the file in this pull request and it is looked at again.`)
  process.exit(0)
}
if (MANUAL === 'true') { say('This passes the checks. Someone will have a look and merge it.'); process.exit(0) }
// Exactly what was looked at, or nothing.
gh('pr', 'merge', PR, '-R', REPO, '--squash', '--match-head-commit', sha, '--subject', r.removed ? `Remove ${r.slug}` : `${r.changed ? 'Change' : 'Add'} ${r.slug}`, '--body', '')
const authors = JSON.parse(readFileSync('authors.json', 'utf8'))
if (r.removed) delete authors[r.slug]; else authors[r.slug] ??= { by: author, added: new Date().toISOString().slice(0, 10) }
writeFileSync('/tmp/authors.json', JSON.stringify(authors, null, 1) + '\n')
say(r.removed ? `**${r.name}** is removed.` : `**${r.name}** is in. It shows under More themes in Alcova within a few minutes.${r.hard.length ? `\n\nSome of it is hard to read, so its card says so:\n${r.hard.map(h => `- ${h}`).join('\n')}` : ''}`)
writeFileSync(process.env.GITHUB_OUTPUT, 'merged=true\n', { flag: 'a' })
// a change that must be refused
