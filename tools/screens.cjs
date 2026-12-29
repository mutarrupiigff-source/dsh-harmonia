// Package screenshots from the isolated lab only. Inspect them before redistribution.
const fs = require('node:fs'),
  path = require('node:path'),
  sharp = require('sharp')
async function run() {
  const dir = process.argv[2],
    out = path.resolve(__dirname, '../docs/screens')
  if (!dir) throw Error('Provide the directory with isolated screenshots')
  fs.mkdirSync(out, { recursive: true })
  for (const name of [
    'sunrise',
    'clear',
    'glow',
    'moon',
    'morningHome',
    'noonHome',
    'reading',
    'settings',
    'time',
    'select',
    'transfer',
    'card',
    'narrowTools',
  ]) {
    await sharp(path.join(dir, name + '.png'))
      .webp({ quality: 93 })
      .toFile(path.join(out, name + '.webp'))
  }
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
