const { chromium } = require('playwright-core')
const path = require('node:path')
const assert = require('node:assert/strict')
const url = process.argv[2] || 'http://localhost/phone/'
async function run(fallback) {
  const browser = await chromium.launch({
    channel: 'msedge',
    args: [fallback ? '--disable-webgl' : '--enable-unsafe-swiftshader'],
  })
  try {
    for (const width of fallback ? [390] : [1440, 390]) {
      const p = await browser.newPage({ viewport: { width, height: 880 }, locale: 'zh-CN' })
      p.setDefaultTimeout(15000)
      const errors = []
      p.on('pageerror', (e) => errors.push(e.message))
      p.on('response', (r) => { if (r.status() >= 400) errors.push(r.url()) })
      if (!process.argv[2]) {
        await p.route('http://localhost/**', (route) => {
          const pathname = new URL(route.request().url()).pathname
          return route.fulfill({ path: path.join('docs', pathname.endsWith('/') ? pathname+'index.html' : pathname) })
        })
      }
      await p.goto(url + '#unfold')
      const shot = async (name) => {
        if (process.env.PREVIEW_DIR)
          await p.screenshot({ path: path.join(process.env.PREVIEW_DIR, name + width + (fallback ? 'static' : '') + '.png') })
      }
      await p.locator(fallback ? '.ha-space[data-fallback]' : '.ha-space[data-live]').waitFor()
      await p.locator('dialog[open] .ha-status').waitFor()
      await p.waitForTimeout(2100)
      await shot('detail')
      if (!fallback) {
        const range = p.locator('.ha-progress input')
        assert.equal(await range.inputValue(), '100')
        await range.fill('37')
        assert.equal(await range.inputValue(), '37')
      }
      for (const [n, label] of [[2, '影像镜组'], [5, '麒麟芯片'], [10, '昇腾 950DT']]) {
        await p.locator('[data-ha=part' + n + ']').click()
        await p.waitForFunction((s) => document.querySelector('.ha-status').textContent === s, label)
      }
      await p.locator('.ha-modalbar [data-ha=close]').click()
      await p.waitForTimeout(450)
      await shot('home')
      assert(await p.locator('.ha-home [data-ha=unfold]').isVisible())
      assert.equal(await p.locator('.ha-legal a').count(), 3)
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      assert.deepEqual(errors, [])
      console.log('Showroom OK', width, fallback ? 'static' : 'WebGL')
      await p.close()
    }
  } finally {
    await browser.close()
  }
}
run(false).then(() => run(true)).catch((e) => {
  console.error(e.message.slice(0, 600))
  process.exitCode = 1
})
