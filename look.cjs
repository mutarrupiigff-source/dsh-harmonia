const fs = require('fs'),
  path = require('path'),
  { chromium } = require('playwright-core'),
  sharp = require('sharp'),
  esbuild = require('esbuild')
process.chdir(__dirname)
fs.mkdirSync('check', { recursive: true })
;(async () => {
  let code = esbuild.buildSync({
    absWorkingDir: __dirname,
    entryPoints: ['src/studio.js'],
    bundle: true,
    format: 'iife',
    globalName: 'studio',
    write: false,
  }).outputFiles[0].text
  let b = await chromium.launch({
      channel: 'msedge',
      headless: true,
      args: ['--enable-unsafe-swiftshader'],
    }),
    p = await b.newPage({ viewport: { width: 1250, height: 720 } })
  try {
    p.on('console', (m) => console.log(m.type(), m.text().slice(0, 130)))
    await p.setContent(
      '<body style="margin:0;background:#eee"><canvas></canvas><img hidden src="data:image/webp;base64,' +
        fs.readFileSync('art/silk.webp', 'base64') +
        '">',
    )
    await p.addScriptTag({ content: code })
    console.log(
      await p.evaluate(async () => {
        const c = document.querySelector('canvas'),
          art = document.querySelector('img')
        await art.decode()
        window.test = studio.rig(c, art)
        test.paint(640, 720)
        return [test.stats(), test.hit(0, 0)]
      }),
    )
    let scenes = [
      {},
      { s: -1, p: 1, x: -0.125, y: -0.94, z: 0.131 },
      { s: 2, p: 0, x: -0.37, y: -0.622, z: -0.13, d: 1 },
      { s: 4, d: 1 },
      { s: 5, d: 1, x: -0.39, y: -0.6 },
      { s: 10, d: 0.9 },
      { s: 9, d: 0, x: 0, y: Math.PI, z: 0 },
      { s: 1, x: 0.22, y: -0.47, z: -0.22 },
      { s: 6 },
      { s: 7 },
      { s: 3 },
      { s: 0 },
      { s: 8 },
    ]
    for (let [i, a] of scenes.entries()) {
      let [url, info] = await p.evaluate(
        ([a, i]) => {
          Object.assign(test.state, a)
          test.paint(i === 1 ? 1260 : 686, 730, 1.34)
          return [document.querySelector('canvas').toDataURL(), test.stats()]
        },
        [a, i],
      )
      let data = Buffer.from(url.split(',')[1], 'base64')
      await sharp(data)
        .webp({ quality: 94 })
        .toFile('art/p' + i + '.webp')
      await sharp(data)
        .resize(i === 1 ? 910 : 478)
        .flatten({ background: '#e6e6e6' })
        .png()
        .toFile('check/a' + i + '.png')
      console.log(i, info.calls, info.triangles)
    }
  } finally {
    await b.close()
  }
})()
