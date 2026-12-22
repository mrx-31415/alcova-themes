import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { asked, judge, slug } from './judge.mjs'
import { rude } from './names.mjs'
import { build } from './list.mjs'
const file = (name = 'Harbour Lights', more = '') => `alcova-theme = 1\nname = "${name}"\nbased-on = "ember"\n${more}[dark]\naccent = "#7fc8ff"\n`
const tidied = file().replace('[dark]', '\n[dark]')
const list = [{ id: 'mine', name: 'Mine', by: 'Ada' }, { id: 'other', name: 'Other', by: 'bea' }]
const ask = (want, more = {}) => judge({ want: typeof want === 'string' ? { file: want } : want, author: 'ada', list, ...more })
test('a form is read, and other issues are left alone', () => {
  assert.deepEqual(asked('### Theme file\r\n\r\n```toml\r\nalcova-theme = 1\r\nname = "A"\r\n```'), { file: 'alcova-theme = 1\nname = "A"\n' })
  assert.deepEqual(asked('### Theme to remove\n\nHarbour Lights'), { remove: 'Harbour Lights' })
  for (const body of [null, '', 'The page is broken', 'See ### Theme file']) assert.equal(asked(body), null)
})
test('a good theme goes in, is changed and is removed by the one who shared it', () => {
  assert.deepEqual(ask(file()), { ok: true, id: 'harbour-lights', name: 'Harbour Lights', file: tidied, hard: [], changed: false })
  assert.equal(ask(file('Mine')).changed, true)
  assert.deepEqual(ask({ remove: 'mine' }), { ok: true, id: 'mine', name: 'Mine', removed: true })
})
test('nobody changes or removes someone else\'s', () => {
  for (const want of [file('Other'), file('o-t-h-e-r'), { remove: 'Other' }, { remove: 'Nothing' }]) assert.equal(ask(want).ok, false)
  assert.equal(ask({ remove: 'Other' }, { keeper: true }).removed, true); assert.equal(ask(file('Other'), { keeper: true }).ok, false)
})
test('files that load something, carry CSS or have unknown settings are refused', () => {
  for (const more of ['[light]\nbg = "url(https://example.com/a.png)"\n', '[light]\nbg = "#000;}body{display:none"\n', '[shape]\nshadow = 1\n', '../../x\n']) assert.equal(ask(file('Fine', more)).ok, false, more)
})
test('names are plain, new, and not blocked', () => {
  for (const name of ['<img src=x>', '[a](http://x)', '@everyone', '# Big', 'x', 'Night drive', 'The Official One', '../../tools/bot']) assert.equal(ask(file(name)).ok, false, name)
  for (const name of ['Älvdröm', 'Rock & roll', '夜の港', "Ada's"]) assert.equal(ask(file(name)).ok, true, name)
})
test('what goes in is only the theme: no comments, and no other name', () => {
  assert.equal(ask('# read me\n' + file('Harbour Lights', 'by = "someone"\n') + '# more\n').file, tidied)
})
test('rude names are seen through, and ordinary ones are not mistaken for them', () => {
  // Stands for any word on the list, so none has to be written here.
  const own = ['zorble']
  for (const n of ['Zorble', 'My zorble theme', 'z0rble', 'Z o r b l e', 'z.o.r.b.l.e', 'zorrrble', 'Zörble', 'megazorbles']) assert.equal(rude(n, own), true, n)
  assert.equal(rude('Zоrble', []), true, 'with a Cyrillic letter in it')
  for (const n of ['Scunthorpe', 'Classic Glass', 'Cockpit', 'Dickens', 'Therapist', 'Night Harbour', 'Sussex', 'Grass & Moss', 'Peacock', 'Assassin', 'Cocktail Hour', 'Basement', '1984', 'Route 66', 'Tokyo Night', 'Älvdröm', '夜の港', 'Полночь', 'Hello Moon', 'Bookkeeper', 'Titanium', 'Passion Fruit', 'Blackcurrant', 'Shiitake', 'A B C']) assert.equal(rude(n), false, n)
})
test('a name can be let through by hand', () => {
  assert.equal(ask(file('The Official One')).ok, false); assert.equal(ask(file('The Official One'), { approved: true }).ok, true)
})
test('a file name has only small letters, numbers and dashes, whatever the name', () => {
  for (const name of ['Älvdröm', '夜の港', '../../tools/bot', 'a'.repeat(80), '---', "Ada's  .toml"]) assert.match(slug(name), /^[a-z0-9]+(-[a-z0-9]+)*$/, name)
  assert.equal(slug('Älvdröm'), 'alvdrom'); assert.notEqual(slug('夜の港'), slug('夜の海'))
})
test('one person can\'t fill the list, but can still change theirs', () => {
  const full = Array.from({ length: 40 }, (_, i) => ({ id: 'theme-' + i, name: 'Theme ' + i, by: 'ada' }))
  assert.equal(ask(file(), { list: full }).ok, false); assert.equal(ask(file('Theme 1'), { list: full }).ok, true)
})
test('the list has every theme with who shared it, and leaves a broken one out', () => {
  const root = mkdtempSync(join(tmpdir(), 'themes-')); mkdirSync(root + '/themes')
  writeFileSync(root + '/themes/harbour.toml', file()); writeFileSync(root + '/themes/broken.toml', 'what'); writeFileSync(root + '/themes/faint.toml', file('Faint') + 'ink = "#222222"\n')
  writeFileSync(root + '/authors.json', '{"harbour":{"by":"ada","added":"2026-01-02"},"deleted":{"by":"eve","added":"2026-01-02"}}'); writeFileSync(root + '/README.md', 'x\n<!-- themes -->\nold\n<!-- /themes -->\n')
  build(root)
  const { themes } = JSON.parse(readFileSync(root + '/index.json', 'utf8'))
  assert.deepEqual(themes.map(t => [t.id, t.by, !!t.hard]), [['faint', 'alcova', true], ['harbour', 'ada', false]])
  assert.deepEqual(Object.keys(JSON.parse(readFileSync(root + '/authors.json', 'utf8'))), ['harbour'])
  assert.match(readFileSync(root + '/pictures/harbour.svg', 'utf8'), /#7fc8ff/)
  assert.match(readFileSync(root + '/README.md', 'utf8'), /### Harbour Lights\nBy ada/); assert.doesNotMatch(readFileSync(root + '/README.md', 'utf8'), /old/)
})
