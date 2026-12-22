#!/bin/sh
# Makes check.mjs again from a checkout of Alcova: tools/update-checker.sh ../alcova
# Needed when Alcova's theme files get something new.
set -e
here=$(cd "$(dirname "$0")" && pwd); web=$(cd "$1/server/web" && pwd)
cat > "$web/checker.config.tmp.mjs" <<CONFIG
import { readFileSync } from 'node:fs'
const css = ['app', 'themes'].map(f => readFileSync('$web/src/' + f + '.css', 'utf8')).join('\n').replace(/\/\*[^]*?\*\//g, '')
export default { configFile: false, publicDir: false, logLevel: 'warn', define: { CSS: JSON.stringify(css.split('\n').join('').match(/(:root,)?\[data-(theme|mode)[^{}]*\{[^{}]*\}/g).join('\n')) },
  resolve: { alias: { 'alcova/custom': '$web/src/lib/custom.ts', 'alcova/themes': '$web/src/lib/themes.ts' } },
  build: { target: 'node22', minify: false, outDir: '$here', emptyOutDir: false, lib: { entry: '$here/checker.ts', formats: ['es'], fileName: () => 'check.mjs' } } }
CONFIG
(cd "$web" && npx vite build --config checker.config.tmp.mjs); rm "$web/checker.config.tmp.mjs"
