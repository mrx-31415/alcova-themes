import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { judge } from './judge.mjs'
import { build } from './list.mjs'
const file = (name = 'Harbour Lights', more = '') => `alcova-theme = 1\nname = "${name}"\nbased-on = "ember"\n${more}[dark]\naccent = "#7fc8ff"\n`
const one = (over = {}) => ({ path: 'themes/harbour-lights.toml', status: 'added', type: 'file', text: file(), ...over })
const ask = (files, more = {}) => judge({ files, author: 'ada', list: [{ id: 'mine', name: 'Mine', by: 'Ada' }, { id: 'other', name: 'Other', by: 'bea' }], blocked: ['official'], ...more })
test('a good theme goes in, is changed and is removed by the one who shared it', () => {
  assert.deepEqual(ask([one()]), { ok: true, slug: 'harbour-lights', name: 'Harbour Lights', hard: [], changed: false })
  assert.equal(ask([one({ path: 'themes/mine.toml', status: 'modified', text: file('Mine') })]).changed, true)
  assert.equal(ask([{ path: 'themes/mine.toml', status: 'removed' }]).removed, true)
})
test('nobody changes or removes someone else\'s', () => {
  for (const status of ['modified', 'added', 'removed']) assert.equal(ask([one({ path: 'themes/other.toml', status })]).ok, false)
})
test('nothing but one theme file is let in', () => {
  for (const path of ['.github/workflows/proposal.yml', 'tools/bot.mjs', 'index.json', 'authors.json', 'themes/../tools/x.toml', 'themes/a/b.toml', 'themes/A.toml', 'themes/a.toml.js', 'themes/-a.toml', `themes/${'a'.repeat(41)}.toml`]) assert.equal(ask([one({ path })]).ok, false, path)
  assert.equal(ask([one(), one({ path: 'tools/bot.mjs' })]).ok, false)
  assert.equal(ask([]).ok, false)
  assert.equal(ask([one({ type: 'symlink' })]).ok, false)
  assert.equal(ask([one({ text: undefined })]).ok, false)
  assert.equal(ask([one({ status: 'renamed' })]).ok, false)
})
test('files that load something, carry CSS or have unknown settings are refused', () => {
  for (const more of ['[light]\nbg = "url(https://example.com/a.png)"\n', '[light]\nbg = "#000;}body{display:none"\n', '[shape]\nshadow = 1\n']) assert.equal(ask([one({ text: file('Fine', more) })]).ok, false, more)
})
test('names are plain, new, and not blocked', () => {
  for (const name of ['<img src=x>', '[a](http://x)', '@everyone', '# Big', 'x', 'Other', 'o t h e r', 'Night drive', 'The Official One']) assert.equal(ask([one({ text: file(name) })]).ok, false, name)
  for (const name of ['Älvdröm', 'Rock & roll', '夜の港', "Ada's"]) assert.equal(ask([one({ text: file(name) })]).ok, true, name)
})
test('one person can\'t fill the list, but can still change theirs', () => {
  const list = Array.from({ length: 40 }, (_, i) => ({ id: 'a' + i, name: 'Theme ' + i, by: 'ada' }))
  assert.equal(ask([one()], { list }).ok, false)
  assert.equal(ask([one({ path: 'themes/a1.toml', status: 'modified' })], { list }).ok, true)
})
test('the list has every theme with who shared it, and leaves a broken one out', () => {
  const root = mkdtempSync(join(tmpdir(), 'themes-')); mkdirSync(root + '/themes')
  writeFileSync(root + '/themes/harbour.toml', file()); writeFileSync(root + '/themes/broken.toml', 'what'); writeFileSync(root + '/themes/faint.toml', file('Faint') + 'ink = "#222222"\n')
  writeFileSync(root + '/authors.json', '{"harbour":{"by":"ada","added":"2026-01-02"}}'); writeFileSync(root + '/README.md', 'x\n<!-- themes -->\nold\n<!-- /themes -->\n')
  build(root)
  const { themes } = JSON.parse(readFileSync(root + '/index.json', 'utf8'))
  assert.deepEqual(themes.map(t => [t.id, t.by, !!t.hard]), [['faint', 'alcova', true], ['harbour', 'ada', false]])
  assert.match(readFileSync(root + '/pictures/harbour.svg', 'utf8'), /#7fc8ff/)
  assert.match(readFileSync(root + '/README.md', 'utf8'), /### Harbour Lights\nBy ada/); assert.doesNotMatch(readFileSync(root + '/README.md', 'utf8'), /old/)
})
