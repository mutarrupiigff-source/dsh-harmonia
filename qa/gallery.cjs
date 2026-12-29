const { chromium } = require('playwright-core')
const { pathToFileURL } = require('node:url'),
  path = require('node:path'),
  assert = require('node:assert/strict')
async function run() {
  const b = await chromium.launch({ channel: 'msedge', headless: true })
  try {
    for (const width of [1440, 390]) {
      const p = await b.newPage({ viewport: { width, height: 900 }, locale: 'zh-CN' })
      const errors = []
      p.on('pageerror', (e) => errors.push(e.message))
      const url = pathToFileURL(path.resolve(process.argv[2] || 'docs/index.html'))
      await p.goto(url.href)
      const wait = async () => {
        await p.evaluate(() => Promise.all(Array.from(document.images, (im) => im.decode())))
        assert(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
      }
      const rect = await p.locator('figure').boundingBox()
      await p.mouse.move(rect.x + rect.width * 0.5, rect.y + 20)
      await p.mouse.down()
      await p.mouse.move(rect.x + rect.width * 0.76, rect.y + 20, { steps: 5 })
      await p.mouse.up()
      assert(Math.abs((await p.locator('input').inputValue()) - 76) < 3)
      for (const button of await p.locator('nav button,#pairs button,#compare').all()) {
        await button.click()
        await wait()
      }
      assert.deepEqual(errors, [])
      await p.close()
      console.log('Gallery OK', width)
    }
  } finally {
    await b.close()
  }
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
