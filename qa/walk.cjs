// Record a real, isolated DSH Web session. No microphone, account or model.
process.env.HA_MOVIE = 'yes'
const { main } = require('./lab.cjs')
main(
  async ({ p, hit, wait, L, send, editor, errors }) => {
    await p.waitForFunction(() => ['ready', 'system'].includes(document.body.dataset.hrType))
    await p.addStyleTag({ content: '[data-session-panel-project] [class$="_parent"]{visibility:hidden}' })
    const tape = p.video(),
      esc = () => p.keyboard.press('Escape')
    const scene = async (ms) => {
      await p.mouse.move(5, 6)
      await wait(ms)
    }
    await hit('.ha-nav [data-ha=room]')
    await hit('[data-hr=at385]')
    await esc()
    await scene(850)
    console.log('start', Date.now())
    await scene(1550)
    const prompt = '用手机拍一段山里的日出，帮我安排 12 秒的镜头。'
    await editor.pressSequentially(prompt, { delay: 52 })
    await wait(530)
    await send(prompt)
    await scene(1550)
    await hit('.wx-timecard')
    await wait(700)
    const slider = L('[data-wx-time]'),
      r = await slider.boundingBox()
    await p.mouse.move(r.x + 10 + ((r.width - 20) * 385) / 1439, r.y + r.height / 2)
    await p.mouse.down()
    await p.mouse.move(r.x + r.width - 32, r.y + r.height / 2, { steps: 46 })
    await p.mouse.up()
    await wait(580)
    await esc()
    await hit('.hr-tools [aria-label="切换深色"]')
    await scene(1580)
    await hit('.hr-tools [data-wx-focus]')
    await scene(1330)
    await esc()
    await scene(800)
    const el = L('[data-chat-flow-kind=assistant-step] p:has-text("把手机靠近")')
    await el.evaluate((n) => {
      const r = document.createRange()
      r.selectNodeContents(n)
      const s = getSelection()
      s.removeAllRanges()
      s.addRange(r)
    })
    await wait(820)
    await hit('.wx-carry')
    await scene(1800)
    await esc()
    await hit('.hr-tools [aria-label="切换浅色"]')
    await scene(600)
    await hit('.wx-timecard')
    await hit('[data-hr=at1070]')
    await esc()
    await scene(1900)
    console.log('end', Date.now(), errors.length, 'page errors')
  },
  1520,
  950,
)
