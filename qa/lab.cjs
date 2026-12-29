const http = require('node:http'),
  fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict')
const { chromium } = require('playwright-core'),
  sharp = require('sharp')
const dir = process.argv[2]
if (!dir) throw Error('Provide the test directory')
const write = (name, bytes) => fs.writeFileSync(path.join(dir, name), bytes)
const port = Number(process.env.HA_PORT || 35637)
const url = fs
  .readFileSync(path.join(dir, 'service' + port + '.log'), 'utf8')
  .match(/http:\/\/127.0.0.1:\d+\/\S+/)[0]
const answer =
  '雪山入镜之前\n\n把手机靠近背包的肩带，先拍一段红绳被风吹起的声音。等光移到山尖，再抬起镜头。\n\n### 清晨的三个镜头\n\n| 时间 | 景别 | 拍摄提示 |\n| --- | --- | --- |\n| 06:10 | 微距 | 锁定肩带上的霜，留两秒原声 |\n| 06:18 | 中景 | 顺着红绳的方向慢慢抬高手机 |\n| 06:24 | 远景 | 对准第一束光照亮的雪峰 |\n\n**小提示**　打开专业模式，先把曝光补偿调到 `−0.3 EV`，留住雪峰的细节。\n\n```js\nconst shots = [3, 5, 4]\nconst seconds = shots.reduce((sum, n) => sum + n, 0)\n```\n\n最后一秒让画面停住，山谷里的风声再多留半拍。'
const prompt = '打算用手机拍一段山里的日出，帮我安排一组 12 秒的镜头。'
let reply = answer
const server = http.createServer((req, res) => {
  req.resume()
  req.on('end', () => {
    if (!req.url.includes('/messages')) {
      res.writeHead(200, { 'Content-Type': 'application/json' })
      return res.end('{}')
    }
    const base = {
      id: 'msg_demo_' + Date.now(),
      type: 'message',
      role: 'assistant',
      model: 'deepseek-flash',
      content: [],
      stop_reason: null,
      stop_sequence: null,
      usage: { input_tokens: 50, output_tokens: 1 },
    }
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    })
    const send = (type, extra) =>
      res.write('event: ' + type + '\ndata: ' + JSON.stringify({ type, ...extra }) + '\n\n')
    send('message_start', { message: base })
    send('content_block_start', { index: 0, content_block: { type: 'text', text: '' } })
    send('content_block_delta', {
      index: 0,
      delta: {
        type: 'text_delta',
        text: reply.startsWith('## ')
          ? reply.slice(3).split('\n')[0] + '\n\n' + reply.slice(reply.indexOf('\n')).trim()
          : reply,
      },
    })
    send('content_block_stop', { index: 0 })
    send('message_delta', {
      delta: { stop_reason: 'end_turn', stop_sequence: null },
      usage: { output_tokens: 142 },
    })
    send('message_stop', {})
    res.end()
  })
})
async function run(fn, width = 1600, height = 1000) {
  if (
    !fs
      .readFileSync(path.join(dir, 'web' + port + '/profiles/web/cordis.patch.yml'), 'utf8')
      .includes('http://127.0.0.1:35638/anthropic')
  )
    throw Error('Local test profile only')
  await new Promise((r) => server.listen(35638, '127.0.0.1', r))
  const b = await chromium.launch({
    channel: 'msedge',
    headless: true,
    args: ['--enable-unsafe-swiftshader'],
  })
  const errors = [],
    remote = []
  let p
  try {
    console.log('context', Date.now())
    p = await b.newPage({
      ...(process.env.HA_MOVIE ? { recordVideo: { dir: dir, size: { width, height } } } : {}),
      viewport: { width, height },
      colorScheme: 'light',
      locale: 'zh-CN',
      reducedMotion: 'no-preference',
      permissions: ['clipboard-read', 'clipboard-write'],
    })
    p.setDefaultTimeout(14500)
    p.on('pageerror', (e) => {
      errors.push(e.message.slice(0, 130))
      console.log('Page error', e.message.slice(0, 130))
    })
    p.on('console', (m) => {
      if (['error', 'warning'].includes(m.type()) && !m.text().includes('WebGL'))
        console.log(
          m.type(),
          m
            .text()
            .slice(0, 160)
            .replace(/http\S+/g, '[url]'),
        )
    })
    await p.route(/^https?:\/\/(?!127\.0\.0\.1:)/, (r) => {
      remote.push(new URL(r.request().url()).host)
      return r.abort()
    })
    const L = (s) => p.locator(s).first(),
      hit = (s) =>
        p
          .locator(s + ':visible')
          .last()
          .click(),
      wait = (t) => p.waitForTimeout(t)
    const snap = async (n, d = 480) => {
      if (process.env.HA_SHARE)
        await p.evaluate(() => {
          for (const el of document.querySelectorAll('[data-session-panel-project] [class$=_parent]')) {
            el.textContent = ''
            el.hidden = true
          }
        })
      await p.mouse.move(7, 6)
      await wait(d)
      const buf = await p.screenshot()
      write(n + '.png', buf)
      await sharp(buf)
        .resize({ width: 1040, withoutEnlargement: true })
        .png()
        .toFile(path.join(dir, 's-' + n + '.png'))
    }
    const dump = async (n, sel = 'body') => {
      await snap(n)
      const s = await p.evaluate((sel) => {
        let l = []
        function collect(e, level) {
          if (!e || ['SCRIPT', 'STYLE', 'LINK', 'path', 'svg', 'META'].includes(e.tagName)) return
          let r = e.getBoundingClientRect(),
            style = getComputedStyle(e)
          if (style.display === 'none') return
          let row =
            e.tagName.toLowerCase() +
            [...e.attributes]
              .filter(
                (a) =>
                  ![
                    'style',
                    'src',
                    'href',
                    'tabindex',
                    'dir',
                    'type',
                    'id',
                    'aria-controls',
                    'aria-describedby',
                    'aria-labelledby',
                    'aria-haspopup',
                    'data-testid',
                  ].includes(a.name),
              )
              .map(
                (a) =>
                  ' ' +
                  a.name.replace(/^data-/, '#') +
                  '=' +
                  a.value.replace(/[\w\-]{6}_/g, '_').slice(0, 125),
              )
              .join('')
          l.push(
            ' '.repeat(level) +
              row +
              ' [' +
              [r.x, r.y, r.width, r.height].map(Math.round) +
              '] ' +
              (style.backgroundColor !== 'rgba(0, 0, 0, 0)' ? style.backgroundColor : '') +
              (e.firstChild?.nodeType === 3 ? e.firstChild.textContent.trim().slice(0, 22) : ''),
          )
          for (const a of e.children) collect(a, level + 1)
        }
        collect(document.querySelector(sel), 0)
        return l.join('\n')
      }, sel)
      write(n + '.txt', s)
    }
    const fresh = async () => {
      await hit('[data-slot="sidebar.session.action"] button')
      await wait(1250)
    }
    const editor = L('[data-composer-input]')
    async function send(t = prompt, body = answer) {
      reply = body
      const model = L('[data-slot="conversation.input.model"] button')
      if ((await model.innerText()).includes('请选择')) {
        await model.click()
        await wait(200)
        await L('[data-model-menu] [role^="menuitem"]').click()
      }
      await editor.fill(t)
      await wait(140)
      await L('[data-composer-card] button[aria-label="发送消息"]').click()
      await p.waitForFunction((t) => document.body.innerText.includes(t), body.slice(-12), {
        timeout: 12000,
      })
      await wait(720)
    }
    const settings = async () => {
      await hit('[data-slot="settings.launcher"] button')
      await p.getByText('设置', { exact: true }).first().click()
      await wait(450)
    }
    await p.goto(url, { waitUntil: 'domcontentloaded' })
    await wait(1860)
    for (let k = 0; k < 4; k++) {
      const modal = p.locator('[role=dialog][aria-modal=true]').first()
      if (!(await modal.isVisible())) break
      const btn = modal.getByRole('button', { name: /^(继续|关闭)$/ }).first()
      if (!(await btn.isVisible())) break
      await btn.click()
      await wait(380)
    }
    if (await L('[data-slot="main.conversation"]>[data-phase=active]').count()) await fresh()
    await wait(1000)
    if (
      (await L('[data-composer-input]').count()) === 0 ||
      (await p.getByText('选择一个工作区开始', { exact: true }).count())
    ) {
      const picker = p.getByText('选择工作区', { exact: true }).first()
      if (await picker.isVisible()) {
        await picker.click()
        await wait(500)
        await p.getByText('默认工作区', { exact: true }).last().click()
        await wait(700)
      }
    }
    await fn({
      p,
      b,
      L,
      hit,
      wait,
      snap,
      dump,
      fresh,
      send,
      settings,
      editor,
      errors,
      remote,
      answer,
      dir,
    })
    console.log('End', errors.length, 'errors, remote', Array.from(new Set(remote)))
  } catch (e) {
    if (p) await p.screenshot({ path: path.join(dir, 'fail.png') }).catch(() => {})
    throw e
  } finally {
    server.close()
    try {
      const tape = p?.video()
      if (tape) {
        await p.context().close()
        await tape.saveAs(path.join(dir, 'walk.webm'))
      }
    } finally {
      await b.close()
    }
  }
}
function main(fn, ...args) {
  run(fn, ...args).catch((e) => {
    console.error(e.stack.replace(/http\S+/g, '[url]').slice(0, 730))
    process.exitCode = 1
  })
}
module.exports = { main }
if (require.main === module)
  main(async ({ p, wait, dump, send, settings }) => {
    await dump('oldHome')
    await send()
    await dump('oldChat')
    await settings()
    await dump('oldSet', '[role=dialog]')
    const a = p.getByText('通用设置', { exact: true }).first()
    if (await a.isVisible()) {
      await a.click()
      await dump('oldGeneral', '[role=dialog]')
    }
  })
