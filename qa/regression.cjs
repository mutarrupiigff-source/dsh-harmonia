const { main } = require('./lab.cjs'),
  assert = require('node:assert/strict')
main(async ({ p, L, hit, snap, wait, send, settings, editor, dir, answer, errors, remote, fresh }) => {
  const cd = await p.context().newCDPSession(p)
  await cd.send('DOM.enable')
  await cd.send('CSS.enable')
  const fonts = async (selector) => {
    const { root } = await cd.send('DOM.getDocument')
    const { nodeId } = await cd.send('DOM.querySelector', { nodeId: root.nodeId, selector })
    assert(nodeId, 'Target missing ' + selector)
    return (await cd.send('CSS.getPlatformFontsForNode', { nodeId })).fonts.map((f) => f.familyName)
  }
  const widthReport = async () => {
    const v = await p.evaluate(() => {
      let el = document.querySelector('[class*="_brandIdentity"]'),
        r = el?.getBoundingClientRect(),
        p = el?.parentElement.getBoundingClientRect()
      if (!el) return 'rail'
      const tip = document.querySelector('[class*="_newSessionShortcut"]')?.getBoundingClientRect()
      const caption = document
        .querySelector('[class*="_newSessionLabel"][class*="_wide"]')
        ?.getBoundingClientRect()
      const action = document
        .querySelector('[data-slot="sidebar.session.action"] button')
        .getBoundingClientRect()
      return {
        brand: r.width,
        space: p.width,
        overflow: r.right - p.right,
        tip: tip?.left - caption?.right,
        end: action.right - tip?.right,
      }
    })
    console.log(v)
    if (v !== 'rail') {
      assert(v.overflow < 1.5, 'mark clipped')
      assert(!(v.tip < 0), 'caption overlaps hotkey')
      assert(!(v.end < 0))
    }
  }
  await p.waitForFunction(() => ['ready', 'system'].includes(document.body.dataset.hrType))
  await widthReport()
  const esc = () => p.keyboard.press('Escape'),
    view = (width, height) => p.setViewportSize({ width, height })
  const panel = async () => {
    await hit('.hr-tools [aria-label="万象外观"]')
    await wait(270)
  }
  const attr = (k) => p.evaluate((key) => document.body.getAttribute('data-hr-' + key), k)
  const choose = (key) => hit('[data-hr="' + key + '"]')
  const chat = L('[data-conversation-scroll]')
  let box = await L('[class*="_handle"][data-side=sidebar]').boundingBox()
  if (box) {
    const drag = async (x, to) => {
      await p.mouse.move(x, 390)
      await p.mouse.down()
      await p.mouse.move(to, 390, { steps: 22 })
      await p.mouse.up()
      await wait(480)
    }
    await drag(box.x + 4, 420)
    await widthReport()
    await snap('wideSide')
    await drag((await L('[class*="_handle"][data-side=sidebar]').boundingBox()).x + 4, 200)
    await widthReport()
    await drag((await L('[class*="_handle"][data-side=sidebar]').boundingBox()).x + 4, 280)
  }
  await send()
  assert.equal(await p.locator('.ha-space canvas').count(), 0)
  assert.equal(await L('[data-hr-page]').count(), 1)
  let bodyFonts = await fonts('[data-chat-flow-kind=assistant-step] p'),
    codeFonts = await fonts('pre.shiki code span span')
  console.log('Fonts', bodyFonts, codeFonts, await fonts('[data-conversation-tabs] button'))
  if (await L('body[data-hr-type=ready]').count()) assert(bodyFonts.includes('HarmonyOS Sans SC'))
  assert(codeFonts.length && !codeFonts.some((f) => f.includes('HarmonyOS')))
  const copy = L('[data-code-block-banner] button[aria-label*="复制"]')
  if (await copy.count()) {
    await copy.click()
    let text = await p.evaluate(() => navigator.clipboard.readText())
    assert(text.includes('const shots'))
    console.log('code copied')
  }
  const scratch = '保留这句草稿，暂不发送。'
  await editor.fill(scratch)
  await panel()
  await choose('ribbon')
  assert.equal(await attr('mode'), 'ribbon')
  const slider = L('[aria-label="底图浓度"]')
  await slider.fill('42')
  assert.equal(await L('.hr-config output').textContent(), '42%')
  await choose('type')
  await wait(280)
  assert.equal(await attr('font'), 'system')
  await choose('type')
  await choose('loose')
  await choose('paper')
  assert(await slider.isDisabled())
  await esc()
  await snap('plain')
  await settings()
  await p.getByText('万象外观', { exact: true }).first().click()
  await wait(280)
  assert.equal(await L('[data-hr=paper]').getAttribute('aria-pressed'), 'true')
  assert.equal(await L('[data-hr=loose]').getAttribute('aria-pressed'), 'true')
  await choose('reset')
  await wait(180)
  assert.equal(await slider.inputValue(), '92')
  assert.equal(await attr('mode'), 'mist')
  await p.getByText('通用设置', { exact: true }).first().click()
  await wait(200)
  await L('[class*="_cubeRow"] button:nth-child(2)').click()
  await wait(420)
  assert(await L('body[data-ds-dark-theme]').count())
  await esc()
  await wait(250)
  await hit('.hr-tools [aria-label="切换浅色"]')
  await wait(500)
  assert(!(await L('body[data-ds-dark-theme]').count()))
  assert.equal((await editor.innerText()).trim(), scratch)
  await hit('.ha-pocket')
  await hit('[data-ha=take]')
  assert.equal(await L('.ha-sheet textarea').inputValue(), scratch)
  await esc()
  await hit('[data-conversation-tabs] button:nth-child(2)')
  await wait(430)
  await snap('trace')
  await hit('[data-conversation-tabs] button:first-child')
  await wait(440)
  assert(await L('[data-hr-page]').count())
  await send('再写一份完整的分镜备忘。', (answer + '\n\n').repeat(4) + '\n请记得提前确认天气。')
  // Recreate long replies with a sticky composer at four scroll positions. The painted
  // reply has to end above the input, even if the input grows from one to six lines.
  const boundary = async () => {
    const result = await p.evaluate(() => {
      const scroll = document.querySelector('[data-conversation-scroll]'),
        f = document.querySelector('[data-chat-flow]')?.parentElement
      const a = document.querySelector('[data-composer-seat]').getBoundingClientRect(),
        b = f.getBoundingClientRect()
      const data = {
        mask: f.style.clipPath,
        scroll: scroll.scrollTop,
        base: a.top,
        documentWidth: document.documentElement.scrollWidth - window.innerWidth,
      }
      const p = document.querySelector('[data-hr-page]'),
        s = p?.getBoundingClientRect()
      const width = parseFloat(p?.style.getPropertyValue('--hr-width'))
      const left = parseFloat(p?.style.getPropertyValue('--hr-left'))
      const flow = f.firstElementChild?.getBoundingClientRect()
      const clip = (f.style.clipPath.match(/inset\((-?[.0-9]+)px/) || [])[1]
      return {
        ...data,
        starting: Math.round(b.y + Number(clip) - s.y),
        width,
        left,
        expected: Math.round(a.top - s.y + scroll.scrollTop - 10),
        rightGap: Math.round(s.right - flow.right),
        tail: (f.style.clipPath.match(/100%\s*-\s*([.0-9]+)px/) || [])[1],
      }
    })
    if (
      result.documentWidth > 1 ||
      Math.abs(result.starting - 6) > 2 ||
      !result.mask ||
      Math.abs(Number(result.tail) - result.expected) > 3
    )
      console.log(result)
    assert(result.mask && !Number.isNaN(result.starting) && Math.abs(result.starting - 6) <= 2)
    assert(result.documentWidth <= 1 && result.width >= 190 && result.left >= 0)
    assert(Math.abs(Number(result.tail) - result.expected) <= 3)
  }
  for (const [w, h] of [
    [2046, 1184],
    [1440, 900],
    [1280, 720],
    [920, 740],
    [390, 844],
  ]) {
    await view(w, h)
    await wait(480)
    if (w === 2046 && box) {
      box = await L('[class*="_handle"][data-side=sidebar]').boundingBox()
      await p.mouse.move(box.x + 4, 386)
      await p.mouse.down()
      await p.mouse.move(420, 386, { steps: 12 })
      await p.mouse.up()
      await wait(480)
    }
    for (const x of [0, 0.18, 0.54, 1]) {
      await chat.evaluate((e, x) => (e.scrollTop = (e.scrollHeight - e.clientHeight) * x), x)
      await wait(210)
      await boundary()
      if (x === 0.54 && [2046, 390].includes(w)) await snap('read' + w)
    }
    console.log('scroll bounds OK', w, h)
  }
  await view(1600, 1000)
  await wait(500)
  await editor.fill('一个长草稿\n'.repeat(6))
  await wait(700)
  await boundary()
  await editor.fill('')
  await wait(620)
  if (await L('[data-sidebar-right-expand]').isVisible()) {
    await L('[data-sidebar-right-expand]').click()
    await wait(620)
    await snap('drawer')
    const b = L('[data-sidebar-right-toggle]')
    if (await b.isVisible()) await b.click()
  }
  await wait(600)
  await fresh()
  assert(await L('.ha-space[data-live]').count())
  await hit('.ha-nav [data-ha=room]')
  await choose('loose')
  await esc()
  await p.reload()
  await wait(2300)
  assert.equal(await attr('lines'), 'loose')
  if (!(await L('.ha-nav [data-ha=room]').isVisible())) await fresh()
  await hit('.ha-nav [data-ha=room]')
  await choose('reset')
  await esc()
  assert.deepEqual(errors, [])
  assert.deepEqual(remote, [])
  console.log('End-to-end regression OK')
})
