// npm ci first. This never connects to a model or an existing DSH instance.
const { chromium } = require('playwright-core'),
  fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict')
const url = require('url').pathToFileURL(path.join(__dirname, 'dist/HARMONIA-1214.html')).href
const dir = path.join(__dirname, 'check')
fs.mkdirSync(dir, { recursive: true })
async function run(disable) {
  const b = await chromium.launch({
    channel: 'msedge',
    headless: true,
    args: [disable ? '--disable-webgl' : '--enable-unsafe-swiftshader'],
  })
  try {
    let p = await b.newPage({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' })
    let errors = []
    p.setDefaultTimeout(7000)
    p.on('pageerror', (e) => errors.push(e.message))
    await p.route(/^https?:/, (r) => {
      errors.push('Unexpected network request')
      return r.abort()
    })
    await p.goto(url)
    const l = (s) => p.locator(s).first(),
      hit = (a) =>
        p
          .locator(
            'body:has(.ha-sheet[open]) .ha-sheet [data-ha="' +
              a +
              '"]:visible,body:not(:has(.ha-sheet[open])) [data-ha="' +
              a +
              '"]:visible',
          )
          .last()
          .click()
    await l(disable ? '.ha-space[data-fallback]' : '.ha-space[data-live]').waitFor()
    await p.waitForTimeout(960)
    await p.screenshot({ path: path.join(dir, disable ? 'fallback.png' : 'day.png') })
    await l('.ha-paper textarea').fill('明早 06:15，山顶见。')
    await hit('noteQR')
    assert.equal(await l('.ha-sheet textarea').inputValue(), '明早 06:15，山顶见。')
    assert(await l('.ha-code canvas').isVisible())
    await hit('tips')
    await hit('g2')
    await hit('put')
    assert((await l('.ha-paper textarea').inputValue()).includes('ArkUI'))
    await hit('theme')
    await hit('unfold')
    await p.waitForTimeout(2000)
    await p.screenshot({ path: path.join(dir, disable ? 'fallback-open.png' : 'open.png') })
    for (let i of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
      await hit('part' + i)
      assert.equal(await l('[data-ha=part' + i + ']').getAttribute('aria-pressed'), 'true')
    }
    await hit('part-1')
    if (!disable) {
      await l('.ha-progress input').fill('100')
      await p.waitForTimeout(280)
      await hit('play')
      await p.waitForTimeout(2300)
      assert.equal(await l('.ha-progress input').inputValue(), '0')
    }
    await hit('close')
    await p.setViewportSize({ width: 390, height: 844 })
    await hit('wall')
    await hit('sign')
    await l('.ha-sentence').fill('今天，出发。')
    await p.waitForFunction(() => !document.querySelector('[data-ha=saveLock]').disabled)
    assert.deepEqual(await l('.ha-lock').evaluate((e) => [e.width, e.height]), [1320, 2848])
    await hit('close')
    assert.deepEqual(errors, [])
    console.log(disable ? 'Poster OK' : 'WebGL OK')
  } finally {
    await b.close()
  }
}
run(false)
  .then(() => run(true))
  .catch((e) => {
    console.error(e.message)
    process.exitCode = 1
  })
