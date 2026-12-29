import { selectionTool } from './reading'
import { splitQR } from './chunks.mjs'
import { postcard } from './postcard'
import { mist, stars, localEdition, hasFonts } from './media'
import { typefaces } from './type'
import { room, appearance, refreshSky } from './room'
import { viewer } from './viewer'
import { names, notes } from './atelier'
import { css, day, night, silk } from './media'
import { icon, btn as B, flower, templateGroups } from './symbols'
import qr from 'qrcode-generator'
export { connect } from './host'
const enc = new TextEncoder()
qr.stringToBytes = (t) => Array.from(enc.encode(t))
function el(name, cls, html = '') {
  let a = document.createElement(name)
  a.className = cls
  a.innerHTML = html
  return a
}
function pref(key, value) {
  try {
    if (value === undefined) return localStorage.getItem('harmonia2.' + key)
    localStorage.setItem('harmonia2.' + key, String(value))
  } catch {}
}
const colors = ['瑞红', '皓白', '玄黑']
const circle = (act, ic, title) => B(act, ic, '', title, 'ha-round')
const txt = (act, str, cl = '') => B(act, '', str, str, cl)
const query = (e, s) => e.querySelector(s)
const by = (e, act) => query(e, '[data-ha="' + act + '"]')
const select = (e, id, sel) =>
  e.querySelectorAll(sel).forEach((v) => v.setAttribute('aria-pressed', String(v.dataset.ha === id)))
const gallery = (active = 0) =>
  '<div class="ha-picker">' +
  colors
    .map(
      (c, i) =>
        '<button type="button" title="' +
        c +
        '" aria-label="' +
        c +
        '" data-ha="c' +
        i +
        '" aria-pressed="' +
        (i === active) +
        '"></button>',
    )
    .join('') +
  '<span>' +
  colors[active] +
  '</span></div>'
function save(url, file) {
  let a = document.createElement('a')
  a.download = file
  a.href = url
  document.body.append(a)
  a.click()
  a.remove()
}
const T = (cls, text) => '<div class="' + cls + '">' + text + '</div>'
const row = (...s) => T('ha-line', s.join(''))
const saveIcon = (act, title) => B(act, 'save', title, title, 'ha-primary')
function code(text, canvas) {
  const q = qr(0, 'M')
  q.addData(text, 'Byte')
  q.make()
  let n = q.getModuleCount(),
    k = Math.max(6, Math.floor(950 / (n + 8)))
  canvas.width = canvas.height = (n + 8) * k
  let c = canvas.getContext('2d')
  c.fillStyle = '#ffffff'
  c.fillRect(0, 0, canvas.width, canvas.height)
  c.fillStyle = '#101016'
  for (let a = 0; a < n; a++)
    for (let b = 0; b < n; b++) if (q.isDark(a, b)) c.fillRect((b + 4) * k, (a + 4) * k, k, k)
}
const editions = [
  ['松间', mist],
  ['星河', stars],
  ['初霁', day],
  ['夜渡', night],
  ['赤练', silk],
]
const steps = [0, 0.2, 0.38, 0.58, 0.75, 0.9, 1],
  captions = ['整机', '抬起镜圈', '移开背盖', '分离镜头与线圈', '主板与电池', '中框与散热', '完整展开']
function nearest(p) {
  return steps.reduce((j, x, i) => (Math.abs(x - p) < Math.abs(steps[j] - p) ? i : j), 0)
}
export function mount(bridge) {
  const offline = !bridge,
    body = document.body
  const style = el('style', 'ha-style')
  style.textContent = css
  document.head.append(style)
  body.setAttribute('data-harmonia', '')
  if (offline) {
    body.dataset.haOffline = ''
    body.toggleAttribute('data-ds-dark-theme', pref('night') === '1')
  }
  const dark = () => body.hasAttribute('data-ds-dark-theme')
  const freeFonts = typefaces(body),
    freeRoom = room(body)
  let color = [0, 1, 2].includes(+pref('color')) ? +pref('color') : 0,
    chip = pref('default') === 'chip'
  let page = '',
    host,
    stage,
    foot,
    view = null,
    small = false,
    anchor,
    quiet = false,
    disposed = false,
    deadRenderer = false
  let noteQR = '',
    pagesQR = [],
    pageQR = 0,
    timer,
    until = 0,
    duration = 1500,
    left = 1500,
    paused = false,
    group = 0,
    picked = 0,
    bookEdit = {},
    toastTimer,
    qri,
    photoIndex = 0
  const root = el(
    'section',
    'ha ha-home',
    '<div class="ha-scene">' +
      '<div class="ha-nav"><span class="ha-modeline">' +
      (offline ? '离线展厅' : '') +
      '</span>' +
      circle('room', 'landscape', '万象外观') +
      circle('theme', 'moon', '切换明暗') +
      circle('quiet', 'focus', '静心书写') +
      circle('help', 'info', '关于万象之境') +
      '</div>' +
      '<div class="ha-intro"><div class="ha-brand">' +
      flower +
      '<b>' +
      (localEdition ? 'HUAWEI' : 'HARMONIA') +
      '</b><i></i><button type="button" class="wx-touch" data-ha="room" title="调节时光"><span data-wx-clock="label"></span> <time data-wx-clock="time"></time></button></div>' +
      '<h1>万象之境</h1><div class="ha-quote">松间有时，山外有光。</div>' +
      '<div class="ha-action">' +
      B('unfold', 'layers', '空间拆解', '空间拆解', 'ha-primary') +
      B('showChip', 'chip', '昇腾', '观看昇腾', 'ha-alternate') +
      '</div>' +
      gallery(color) +
      '</div>' +
      '<div class="ha-landing"></div>' +
      '<div class="ha-hint">' +
      circle('turn', 'flip', '翻到另一面') +
      circle('reset', 'reset', '复位视角') +
      circle('photo', 'lens', '保存当前视角') +
      '</div>' +
      '<div class="ha-object"><b>概念手机</b><span>拖动旋转</span></div>' +
      '<div class="ha-quiet">' +
      T('ha-remaining', '') +
      T('ha-mantra', '此刻，只写这一件事。') +
      B('quiet', 'back', '回到万象') +
      '</div>' +
      '</div>',
  )
  root.setAttribute('aria-label', '万象之境')
  const space = el(
    'div',
    'ha-space',
    '<img alt="手机与芯片立体展品"><canvas aria-hidden="true"></canvas>',
  )
  space.tabIndex = 0
  space.setAttribute('aria-label', '拖动旋转，滚轮缩放，按住 Shift 拖动平移，方向键转动，Home 复位')
  const landing = query(root, '.ha-landing')
  landing.append(space)
  const dock = el(
    'div',
    'ha ha-dock',
    B('qr', 'qr', '随行码', '文字转随行码') +
      B('tips', 'star', '灵感卡') +
      B('timer', 'time', '专注', '专注计时') +
      B('wall', 'album', '壁纸', '收藏壁纸'),
  )
  const badge = el(
    'div',
    'ha ha-badge',
    '<div class="wx-service"><button class="wx-timecard" type="button" data-ha="room" aria-label="调节山间时光"><i aria-hidden="true"></i><span><span class="wx-sundial"><time data-wx-clock="time"></time><b data-wx-clock="label"></b></span><span class="wx-weather" data-wx-clock="quote"></span></span>' +
      icon('next', 15) +
      '</button></div><button type="button" data-ha="timer"><span class="ha-orb">' +
      icon('time', 25) +
      '</span><span><strong>专注时光</strong><small>留给自己的一刻</small></span><em>25:00</em></button>',
  )
  const dlg = el('dialog', 'ha ha-sheet')
  const toast = el('div', 'ha ha-toast')
  toast.setAttribute('role', 'status')
  toast.hidden = true
  const offlineBar = el(
    'div',
    'ha ha-paper',
    '<div class="ha-write"><textarea rows="2" aria-label="本地便笺" placeholder="记下一句话，扫码带到手机上…" maxlength="12000"></textarea>' +
      B('noteQR', 'qr', '生成随行码', '便笺生成随行码', 'ha-primary') +
      '</div><div class="ha-legal">HARMONIA 1214　/　独立创作　 ·　离线便笺仅保留到本页关闭</div>',
  )
  const backdrop = el('div', 'ha-backdrop')
  const section = el('div', 'ha ha-host')
  const freeSelection = offline
    ? () => {}
    : selectionTool(body, (t) => {
        if (!t.trim() || t.length > 12000) {
          say('请选择 1 到 12000 个字符')
          return
        }
        noteQR = t
        open('qr')
      })
  const say = (s) => {
    toast.textContent = s
    toast.hidden = false
    clearTimeout(toastTimer)
    ;(dlg.open ? dlg : body).append(toast)
    toastTimer = setTimeout(() => (toast.hidden = true), 2600)
  }
  function syncTheme() {
    let key = by(root, 'theme')
    key.innerHTML = icon(dark() ? 'sun' : 'moon')
    key.title = dark() ? '切换浅色' : '切换深色'
    key.setAttribute('aria-label', key.title)
  }
  const themeObs = new MutationObserver(syncTheme)
  themeObs.observe(body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] })
  syncTheme()
  function paintIntro() {
    root.classList.toggle('ha-chip', chip)
    query(root, 'h1').textContent = chip ? '昇腾之心' : '万象之境'
    const quote = query(root, '.ha-quote')
    if (chip) {
      quote.removeAttribute('data-wx-clock')
      quote.textContent = '从掌中麒麟，到云端昇腾。'
    } else {
      quote.dataset.wxClock = 'quote'
      quote.textContent = query(badge, '[data-wx-clock=quote]').textContent || '松间有时，山外有光。'
    }
    refreshSky()
    query(root, '.ha-object b').textContent = chip ? '昇腾 · 概念展品' : '非凡 · 概念展品'
    by(root, 'showChip').innerHTML =
      icon(chip ? 'phone' : 'chip') + '<span>' + (chip ? '手机' : '昇腾') + '</span>'
    by(root, 'showChip').setAttribute('aria-label', chip ? '回到手机' : '观看昇腾')
    by(root, 'showChip').title = chip ? '回到手机' : '观看昇腾'
    query(root, '.ha-object span').textContent = deadRenderer ? '静态展品' : '拖动旋转'
    const more = by(root, 'unfold')
    more.innerHTML = icon('layers') + '<span>' + (chip ? '封装细节' : '空间拆解') + '</span>'
    more.title = chip ? '封装细节' : '空间拆解'
    more.setAttribute('aria-label', more.title)
    query(root, '.ha-picker').innerHTML = chip
      ? B('pin', 'pin', pref('default') === 'chip' ? '恢复手机首页' : '设为首页')
      : query(el('div', '', gallery(color)), '.ha-picker').innerHTML
    by(root, 'turn').hidden = chip && deadRenderer
    by(root, 'reset').hidden = deadRenderer
    query(root, '.ha-picker').toggleAttribute('data-fallback', deadRenderer && !chip)
  }
  function change(a, spin, moving) {
    if (page !== 'detail') return
    const slider = query(dlg, 'input[type=range]')
    if (!slider) return
    const val = a.s < 0 ? a.p : a.d
    slider.value = Math.round(val * 100)
    slider.style.setProperty('--percent', slider.value + '%')
    query(dlg, '.ha-count').textContent = slider.value + '%'
    by(dlg, 'spin').setAttribute('aria-pressed', String(spin))
    const play = by(dlg, 'play')
    const action = moving ? '暂停' : val > 0.97 ? '回装' : '展开'
    if (play.title !== action) {
      play.innerHTML = icon(moving ? 'pause' : 'play', 16) + '<span>' + action + '</span>'
      play.title = action
      play.setAttribute('aria-label', action)
    }
    if (a.s < 0) query(dlg, '.ha-status').textContent = captions[nearest(val)]
  }
  function start() {
    if (view || !anchor || quiet || small || disposed) return
    deadRenderer = false
    paintIntro()
    view = viewer(space, part, change, () => {
      deadRenderer = true
      paintIntro()
      if (page === 'detail') detailLabels()
    })
    view.color(color)
    view.home(chip)
  }
  const release = () => {
    view?.dispose()
    view = null
  }
  function arrange() {
    if (!anchor || !host || disposed) return
    const r = host.getBoundingClientRect()
    const content = offline
      ? offlineBar
      : host.querySelector('[data-composer-seat] [class*="_composerHero"]')
    if (!content && !offline) return
    const available = offline
      ? content.getBoundingClientRect().top - r.top
      : content.getBoundingClientRect().top - r.top
    const size = Math.floor(available - (offline ? 0 : 42))
    small = size < (offline ? 188 : 230) || r.width < 290
    root.style.height = Math.max(size, 0) + 'px'
    host.toggleAttribute('data-ha-tiny', small)
    root.classList.toggle('ha-rest', quiet)
    if (page !== 'detail') {
      if (quiet || small) release()
      else start()
    }
  }
  const fit = new ResizeObserver(arrange)
  function home(a) {
    if (disposed || anchor === a) return
    if (page === 'detail') close()
    fit.disconnect()
    release()
    if (host) {
      host.removeAttribute('data-ha-scene')
      host.removeAttribute('data-ha-tiny')
    }
    backdrop.remove()
    root.remove()
    dock.remove()
    anchor = a
    if (!a) {
      host = null
      return
    }
    host = offline ? body : a.closest('[data-phase=hero]')
    if (!host) return
    host.dataset.haScene = ''
    if (offline) {
      section.append(backdrop, root, offlineBar)
      offlineBar.prepend(dock)
      body.append(section)
    } else {
      const card = host.querySelector('[data-composer-card=true]')
      a.append(backdrop, root)
      if (card) card.prepend(dock)
    }
    fit.observe(host)
    const c = offline ? offlineBar : host.querySelector('[data-composer-seat] [class*="_composerHero"]')
    if (c) fit.observe(c)
    arrange()
    requestAnimationFrame(arrange)
    refreshSky()
  }
  function link() {
    const f = document.querySelector('[data-slot="sidebar"] [class*="_footArea"]')
    if (f && badge.nextElementSibling !== f) {
      f.before(badge)
      refreshSky()
    }
    if (host && !offline && !dock.isConnected) {
      const c = host.querySelector('[data-composer-card=true]')
      if (c) {
        c.prepend(dock)
        fit.observe(c)
        arrange()
      }
    }
  }
  const changes = new MutationObserver(() => {
    if (!badge.isConnected || (anchor && !dock.isConnected)) link()
  })
  function detailLabels() {
    const i = view.state.s,
      all = i === -1,
      partial = all || [2, 4, 5, 6, 8, 9, 10].includes(i)
    dlg.classList.toggle('ha-static', deadRenderer)
    query(dlg, '.ha-status').textContent = all ? captions[nearest(view.state.p)] : names[i]
    query(dlg, '.ha-desc').textContent = all
      ? '拖动拆解进度，点选零件看细节。内部按公开资料创作。'
      : notes[i]
    query(dlg, '.ha-progress').hidden = deadRenderer || !partial
    query(dlg, '.ha-tools').hidden = deadRenderer
    by(dlg, 'tour').hidden = deadRenderer
    query(dlg, '.ha-direction').textContent = deadRenderer
      ? 'WebGL 2 不可用，正在浏览预渲染图。'
      : '拖动旋转　滚轮缩放　按住 Shift 拖动平移'
    by(dlg, 'jump').hidden = ![4, 5, 10].includes(i)
    by(dlg, 'jump').innerHTML =
      icon('chip') +
      '<span>' +
      ({ 4: '走近麒麟', 5: '走向云端昇腾', 10: '返回手机' }[i] || '切换') +
      '</span>'
    by(dlg, 'jump').title = by(dlg, 'jump').innerText
    by(dlg, 'jump').setAttribute('aria-label', by(dlg, 'jump').innerText)
    select(dlg, 'part' + i, '.ha-index button')
    by(dlg, 'part' + i)?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    change(view.state, false, false)
  }
  function part(i) {
    if (!view || page !== 'detail') return
    view.focus(i)
    detailLabels()
  }
  let touring = false,
    guideTimer
  function endTour() {
    if (!touring) return
    clearTimeout(guideTimer)
    touring = false
    view?.stop()
    const b = by(dlg, 'tour')
    if (b) {
      b.innerHTML = icon('play') + '<span>导览</span>'
      b.title = '播放拆解导览'
      b.setAttribute('aria-label', b.title)
    }
  }
  function tour() {
    if (touring) {
      endTour()
      return
    }
    touring = true
    let b = by(dlg, 'tour')
    b.innerHTML = icon('pause') + '<span>停止</span>'
    b.title = '停止导览'
    b.setAttribute('aria-label', b.title)
    const cues = [
      [
        1100,
        () => {
          view.home(false)
          detailLabels()
        },
      ],
      [2700, () => view.spread(1, 2100)],
      [950, () => part(2)],
      [1620, () => view.travel({ y: -1.26, d: 1, x: -0.05 }, 1450)],
      [1080, () => part(4)],
      [1490, () => view.travel({ y: -0.175, x: -0.08, d: 0.1, zoom: 1.25 }, 1250)],
      [920, () => part(5)],
      [1430, () => view.travel({ y: -0.91, d: 1, x: -0.15, z: 0.06 }, 1280)],
      [1000, () => part(10)],
      [1650, () => view.travel({ y: -0.29, z: 0.05, d: 1, x: -0.14 }, 1440)],
      [800, () => part(-1)],
      [2400, () => view.spread(0, 2100)],
      [1300, () => view.turn()],
      [1100, () => view.turn()],
    ]
    let idx = 0
    function next() {
      if (!touring || page !== 'detail' || !view || idx >= cues.length) {
        endTour()
        return
      }
      const [delay, action] = cues[idx++]
      action()
      guideTimer = setTimeout(next, delay)
    }
    next()
  }
  for (let evt of ['pointerdown', 'wheel', 'keydown'])
    dlg.addEventListener(
      evt,
      (e) => {
        if (!e.target.closest('[data-ha=tour]')) endTour()
      },
      { capture: true, passive: true },
    )
  function detail() {
    if (!view) return
    const head =
      '<div class="ha-modalbar">' +
      B('close', 'back', '返回') +
      '<b>精工拆解</b><span>概念拆解</span>' +
      B('tour', 'play', '导览', '播放拆解导览') +
      circle('photo', 'lens', '保存当前视角') +
      '</div>'
    const controls =
      '<div class="ha-tools">' +
      circle('out', 'minus', '缩小') +
      circle('in', 'plus', '放大') +
      circle('turn', 'flip', '翻面') +
      circle('spin', 'spin', '自动旋转') +
      circle('reset', 'reset', '复位') +
      '</div>'
    const nav =
      '<div class="ha-index">' +
      ['整机', ...names].map((n, i) => txt('part' + (i - 1), n)).join('') +
      '</div>'
    const progress =
      '<div class="ha-progress">' +
      B('play', 'play', '展开') +
      circle('prev', 'back', '上一步') +
      '<input type="range" aria-label="拆解进度" min="0" max="100" value="0" step="1">' +
      circle('next', 'next', '下一步') +
      '<span class="ha-count"></span></div>'
    show(
      'detail',
      head +
        '<div class="ha-machine">' +
        T('ha-show', controls + T('ha-direction', '')) +
        T(
          'ha-notes',
          '<h2 class="ha-status"></h2><p class="ha-desc"></p>' +
            B('jump', 'chip', '查看芯片', '查看芯片', 'ha-primary') +
            nav,
        ) +
        '</div>' +
        progress,
    )
    query(dlg, '.ha-show').prepend(space)
    detailLabels()
    if (!chip) view.spread(1, 1620)
    else view.focus(10)
    query(dlg, 'input').oninput = (e) => view.setPartial(+e.target.value / 100)
  }
  function show(id, html) {
    page = id
    dlg.dataset.screen = id
    dlg.replaceChildren()
    dlg.setAttribute(
      'aria-label',
      {
        detail: '精工拆解',
        tips: '灵感卡',
        qr: '随行码',
        wall: '壁纸',
        timer: '专注计时',
        room: '万象外观',
        help: '主题信息',
      }[id],
    )
    if (id === 'detail') dlg.innerHTML = html
    else {
      view?.stop()
      dlg.innerHTML =
        '<div class="ha-title"><h2>' +
        dlg.getAttribute('aria-label') +
        '</h2>' +
        circle('close', 'x', '关闭') +
        '</div>' +
        html
    }
    if (!dlg.open) dlg.showModal()
  }
  function close() {
    endTour()
    if (page === 'detail') {
      landing.append(space)
      view?.home(chip)
    }
    noteQR = ''
    pagesQR = []
    pageQR = 0
    bookEdit = {}
    toast.hidden = true
    signing = false
    signature = '山高路远，慢慢来。'
    page = ''
    if (dlg.open) dlg.close()
    dlg.replaceChildren()
    dlg.classList.remove('ha-static')
    arrange()
  }
  function textDraft() {
    return offline ? query(offlineBar, 'textarea').value : bridge.draft()
  }
  const navTools = () =>
    '<div class="ha-subnav">' +
    txt('qr', '随行码') +
    txt('tips', '灵感卡') +
    txt('timer', '专注') +
    txt('wall', '壁纸') +
    '</div>'
  function qrPage() {
    show(
      'qr',
      navTools() +
        '<p>相机扫码带走文字，或保存一张山水摘记。</p>' +
        '<textarea rows="4" placeholder="粘贴文字或链接…" aria-label="随行码内容" maxlength="12000"></textarea>' +
        '<div class="ha-editline">' +
        txt('take', '取用草稿') +
        txt('clear', '清空') +
        '<span></span></div>' +
        '<div class="ha-code"><canvas aria-label="本地生成的二维码"></canvas>' +
        T('ha-placeholder', icon('qr', 48) + '<p>输入内容后在这里生成二维码</p>') +
        '</div>' +
        '<div class="wx-pages" hidden>' +
        circle('qrBack', 'back', '上一段') +
        '<span></span>' +
        circle('qrNext', 'next', '下一段') +
        '</div>' +
        T('ha-safe', '仅在本机生成。请逐段扫码，看到二维码的人都能读取本段。') +
        row(
          B('card', 'album', '保存摘记', '把当前段保存为山水摘记'),
          saveIcon('downloadQR', '保存二维码'),
        ),
    )
    const t = query(dlg, 'textarea')
    t.value = noteQR
    t.oninput = () => qDraw()
    t.focus()
    qDraw()
  }
  function qDraw(index = 0) {
    const t = query(dlg, 'textarea'),
      c = query(dlg, 'canvas')
    noteQR = t.value
    pagesQR = noteQR.trim() ? splitQR(noteQR) : []
    const ok = pagesQR.length > 0
    pageQR = Math.max(0, Math.min(pagesQR.length - 1, index))
    const line = query(dlg, '.wx-pages')
    line.hidden = pagesQR.length < 2
    query(line, 'span').textContent = '第 ' + (pageQR + 1) + ' 段 / 共 ' + pagesQR.length + ' 段'
    by(dlg, 'qrBack').disabled = pageQR === 0
    by(dlg, 'qrNext').disabled = pageQR >= pagesQR.length - 1
    query(dlg, '.ha-editline>span').textContent = enc.encode(noteQR).length + ' 字节'
    c.hidden = !ok
    by(dlg, 'downloadQR').disabled = by(dlg, 'card').disabled = !ok
    query(dlg, '.ha-placeholder').hidden = ok
    query(dlg, '.ha-placeholder p').textContent = '输入或取用草稿后生成二维码'
    if (ok) code(pagesQR[pageQR], c)
  }
  function tips() {
    const g = templateGroups[group][1]
    show(
      'tips',
      navTools() +
        T('ha-cats', templateGroups.map(([v], i) => txt('g' + i, v)).join('')) +
        T('ha-rows', g.map(([n], i) => txt('t' + i, n)).join('')) +
        '<textarea aria-label="可编辑指令" rows="6" spellcheck="false"></textarea>' +
        T('ha-safe', '可直接改写。加入草稿后由你决定是否发送。') +
        row(B('copy', 'copy', '复制'), B('put', 'plus', '加入草稿', '加入草稿', 'ha-primary')),
    )
    select(dlg, 'g' + group, '.ha-cats button')
    select(dlg, 't' + picked, '.ha-rows button')
    const edit = query(dlg, 'textarea'),
      k = group + '-' + picked
    edit.value = bookEdit[k] ?? g[picked][1]
    edit.oninput = () => (bookEdit[k] = edit.value)
  }
  function updateTimer() {
    if (until) {
      left = Math.max(0, Math.ceil((until - Date.now()) / 1000))
      if (!left) {
        until = 0
        paused = false
        clearInterval(timer)
        quiet = false
        arrange()
        say('这一段写完了，望望远处吧。')
      }
    }
    const z = (t) => ('0' + t).slice(-2),
      stamp = z(Math.floor(left / 60)) + ':' + z(left % 60)
    query(badge, 'em').textContent = stamp
    query(badge, 'strong').textContent = until
      ? '专注中'
      : paused
        ? '已暂停'
        : !left
          ? '已完成'
          : '专注时光'
    query(badge, 'small').textContent = until ? '轻触管理计时' : !left ? '望望远处吧' : '留给自己的一刻'
    badge.style.setProperty('--arc', 100 * (1 - left / duration) + '%')
    by(dock, 'timer').querySelector('span').textContent = until || paused ? stamp : '专注'
    query(root, '.ha-remaining').textContent = until || paused ? stamp : ''
    if (page === 'timer') {
      query(dlg, '.ha-clock').textContent = stamp
      query(dlg, '.ha-dial').style.setProperty('--arc', 100 * (1 - left / duration) + '%')
      const start = by(dlg, 'begin'),
        title = until ? '暂停' : paused ? '继续' : '开始专注'
      start.innerHTML = icon(until ? 'pause' : 'play') + '<span>' + title + '</span>'
      start.setAttribute('aria-label', title)
      start.title = title
      select(dlg, 'minutes' + duration / 60, '.ha-period button')
    }
  }
  function clockPage() {
    show(
      'timer',
      navTools() +
        '<div class="ha-dial"><div class="ha-clock"></div></div>' +
        T('ha-period', [5, 15, 25, 45].map((x) => txt('minutes' + x, x + ' 分钟')).join('')) +
        T('ha-safe', '计时期间可以继续聊天。关闭或重载窗口会结束本次计时。') +
        row(B('zero', 'reset', '重置'), B('begin', 'play', '开始专注', '开始专注', 'ha-primary')),
    )
    updateTimer()
  }
  let signing = false,
    signature = '山高路远，慢慢来。',
    wallJob = 0
  async function renderLock() {
    const c = query(dlg, '.ha-lock')
    if (!c || !signing) return
    const job = ++wallJob,
      im = new Image()
    im.src = editions[photoIndex][1]
    const down = by(dlg, 'saveLock')
    down.disabled = true
    await im.decode()
    if (page !== 'wall' || !signing || job !== wallJob || !c.isConnected) return
    const W = 1320,
      H = 2848
    c.width = W
    c.height = H
    const x = c.getContext('2d'),
      k = Math.max(W / im.width, H / im.height)
    x.drawImage(im, (W - im.width * k) * (photoIndex === 4 ? 0.5 : 0.858), 0, im.width * k, im.height * k)
    const t = signature.trim()
    if (t) {
      const g = x.createLinearGradient(0, H * 0.51, 0, H)
      g.addColorStop(0, '#05061300')
      g.addColorStop(0.62, '#0a08128a')
      g.addColorStop(1, '#0a060a95')
      x.fillStyle = g
      x.fillRect(0, H * 0.51, W, H * 0.49)
      x.fillStyle = '#fff'
      x.textBaseline = 'middle'
      x.textAlign = 'center'
      x.font = '500 64px "Harmonia SC","HarmonyOS Sans SC","Microsoft YaHei",sans-serif'
      const glyphs =
        typeof Intl.Segmenter === 'function'
          ? Array.from(new Intl.Segmenter('zh', { granularity: 'grapheme' }).segment(t), (a) => a.segment)
          : Array.from(t)
      let lines = [],
        buf = ''
      for (let a of glyphs) {
        if (x.measureText(buf + a).width > 1000 && !/[，。！、；？,.!?]/.test(a)) {
          lines.push(buf)
          buf = ''
        }
        buf += a
      }
      if (buf) lines.push(buf)
      x.shadowColor = '#10061466'
      x.shadowBlur = 13
      x.shadowOffsetY = 3
      lines.forEach((line, i) =>
        x.fillText(line, W * 0.5, H * 0.783 + (i - (lines.length - 1) / 2) * 103, 1100),
      )
      x.beginPath()
      x.roundRect(W / 2 - 30, H * 0.783 + lines.length * 55 + 49, 60, 4, 2)
      x.fill()
    }
    down.disabled = false
  }
  function walls() {
    const [title, url] = editions[photoIndex]
    if (signing) {
      show(
        'wall',
        navTools() +
          '<div class="ha-preview ha-signed"><canvas class="ha-lock" aria-label="手机锁屏预览"></canvas></div>' +
          T('ha-period', editions.map(([n], i) => txt('w' + i, n)).join('')) +
          '<input class="ha-sentence" type="text" placeholder="给自己留一句话" aria-label="锁屏寄语" maxlength="28">' +
          T('ha-safe', '锁屏签　·　1320 × 2848　·　上方留给系统时钟') +
          row(txt('plain', '返回原画'), saveIcon('saveLock', '保存锁屏')),
      )
      const field = query(dlg, '.ha-sentence')
      field.value = signature
      field.oninput = () => {
        signature = field.value
        renderLock()
      }
      select(dlg, 'w' + photoIndex, '.ha-period button')
      renderLock()
      return
    }
    show(
      'wall',
      navTools() +
        '<div class="ha-preview"><img alt="' +
        title +
        '" src="' +
        url +
        '"></div>' +
        T('ha-period', editions.map(([n], i) => txt('w' + i, n)).join('')) +
        T('ha-safe', photoIndex === 4 ? '手机锁屏原画　·　无字版' : '电脑桌面原画　·　无字版') +
        row(B('sign', 'star', '写锁屏签'), saveIcon('downloadWall', '保存壁纸')),
    )
    select(dlg, 'w' + photoIndex, '.ha-period button')
  }
  function help() {
    show(
      'help',
      '<div class="ha-about"><b>万象之境</b><p>Harmonia · 鸿蒙非凡　/　1.0.0</p></div>' +
        '<p>' +
        (hasFonts
          ? '本主题使用 HarmonyOS Sans。© 2021 Huawei Device Co., Ltd.'
          : '本构建使用系统字体。') +
        '</p>' +
        '<p>让 DeepSeek，也有鸿蒙的美。「万象之境」是 Harmonia 为 DeepSeek Harness 打造的首款主题。</p>' +
        '<p>拖动山间时光，预览一日的光线。点击「随本地时间」恢复自动变化，明暗外观可独立切换。</p>' +
        '<p>展品可以拖动、滚轮缩放和双击复位。打开「空间拆解」，点部件名称或直接点展开的零件。可用左右方向键旋转，按 Home 复位。</p>' +
        '<p>' +
        (offline
          ? '这是离线展厅。便笺与灵感卡只在本页使用，真实对话请安装皮肤。'
          : '随行码只处理手动输入或主动取用的草稿。切换明暗会同步 DSH 外观。') +
        '</p>' +
        row(
          offline ? txt('theme', '切换明暗') : txt('system', '跟随系统外观'),
          txt('close', '知道了', 'ha-primary'),
        ),
    )
  }
  function open(id) {
    if (id === 'room') {
      show('room', '<div class="hr-wall-panel"></div>')
      appearance(query(dlg, '.hr-wall-panel'))
      return
    }
    const f = { detail, qr: qrPage, tips, timer: clockPage, wall: walls, help }[id]
    if (f) {
      f()
      select(dlg, id, '.ha-subnav button')
    }
  }
  async function snap() {
    if (!view) return
    view.stop()
    let url = view.shot()
    if (!url) return
    const img = new Image()
    img.src = url
    await img.decode()
    const can = document.createElement('canvas'),
      c = can.getContext('2d')
    const landscape = view?.state.s === -1 && view?.state.p > 0.28
    can.width = landscape ? 2560 : 1500
    can.height = landscape ? 1536 : 2000
    const W = can.width,
      H = can.height,
      mat = dark(),
      bg = new Image()
    bg.src = mat ? night : day
    await bg.decode()
    const sc = Math.max(W / bg.width, H / bg.height)
    c.drawImage(bg, (W - bg.width * sc) * 0.58, 0, bg.width * sc, bg.height * sc)
    c.fillStyle = mat ? '#0c0c14aa' : '#f9f4f1ab'
    c.fillRect(0, 0, W, H)
    const ratio = Math.min((W * 0.987) / img.width, (H * 0.841) / img.height)
    c.shadowColor = '#05051d44'
    c.shadowOffsetY = 34
    c.shadowBlur = 42
    c.drawImage(
      img,
      (W - img.width * ratio) / 2,
      (H - img.height * ratio) / 2,
      img.width * ratio,
      img.height * ratio,
    )
    c.shadowColor = 'transparent'
    c.fillStyle = mat ? '#eee' : '#33262a'
    c.font = '600 35px "Segoe UI"'
    c.fillText('HARMONIA   1214', 64, 89)
    c.textAlign = 'right'
    c.font = '30px "Microsoft YaHei"'
    c.fillText((view?.state.s >= 0 ? names[view.state.s] : '概念手机') + '    /    概念展品', W - 64, 88)
    save(can.toDataURL('image/png'), '万象之境-取景.png')
  }
  const actions = {
    tour,
    theme() {
      if (offline) {
        body.toggleAttribute('data-ds-dark-theme', !dark())
        pref('night', dark() ? 1 : 0)
      } else bridge.toggle(dark() ? 'light' : 'dark')
    },
    system() {
      bridge?.toggle('system')
      close()
    },
    showChip() {
      chip = !chip
      paintIntro()
      view?.home(chip)
    },
    pin() {
      pref('default', pref('default') === 'chip' ? 'phone' : 'chip')
      paintIntro()
      say(pref('default') === 'chip' ? '新窗口将展示昇腾' : '新窗口将展示手机')
    },
    quiet() {
      quiet = !quiet
      arrange()
    },
    unfold: detail,
    photo: snap,
    reset() {
      view?.reset()
    },
    turn() {
      view?.turn()
    },
    spin() {
      view?.spinning()
    },
    out() {
      view?.zoom(0.8)
    },
    in() {
      view?.zoom(1.25)
    },
    jump() {
      part(view.state.s === 4 ? 5 : view.state.s === 5 ? 10 : -1)
    },
    play() {
      let { s, p, d } = view.state
      if (view.moving()) return view.stop()
      if (s < 0) view.spread(p > 0.97 ? 0 : 1, 1900)
      else {
        let v = d > 0.97 ? 0 : 1
        view.animateDetail(v)
      }
    },
    prev() {
      step(-1)
    },
    next() {
      step(1)
    },
    noteQR() {
      noteQR = textDraft()
      open('qr')
    },
    take() {
      let t = textDraft()
      if (!t) return say('没有可取用的纯文字草稿')
      if (t.length > 12000) return say('请分次粘贴，每次最多 12000 个字符')
      query(dlg, 'textarea').value = t
      qDraw()
    },
    clear() {
      query(dlg, 'textarea').value = ''
      qDraw()
    },
    qrBack() {
      qDraw(pageQR - 1)
    },
    qrNext() {
      qDraw(pageQR + 1)
    },
    async card() {
      const index = pageQR,
        parts = pagesQR
      if (!parts[index]) return
      try {
        const url = await postcard(parts[index], index, parts.length, dark() ? stars : mist, dark())
        if (page === 'qr' && parts === pagesQR) save(url, '山水摘记-' + (index + 1) + '.png')
      } catch {
        say('本段换行过多或图片不可用，请减少空行后重试')
      }
    },
    downloadQR() {
      if (!query(dlg, 'canvas').hidden)
        save(query(dlg, 'canvas').toDataURL(), '随行码-' + (pageQR + 1) + '.png')
    },
    sign() {
      signing = true
      open('wall')
    },
    plain() {
      signing = false
      open('wall')
    },
    saveLock() {
      save(query(dlg, '.ha-lock').toDataURL('image/png'), '万象之境-锁屏签.png')
    },
    downloadWall() {
      let [n, url] = editions[photoIndex]
      save(url, n + '.webp')
    },
    async copy() {
      let t = query(dlg, 'textarea')
      try {
        await navigator.clipboard.writeText(t.value)
        say('指令已复制')
      } catch {
        t.select()
        say('已选中，请按 Ctrl + C 复制')
      }
    },
    put() {
      const text = query(dlg, 'textarea').value.trim()
      if (!text) return say('先写一条指令')
      if (offline) {
        let t = query(offlineBar, 'textarea')
        if (t.value.length + text.length + 2 > 12000) return say('便笺空间不足，请先复制指令')
        close()
        t.focus()
        t.setSelectionRange(t.value.length, t.value.length)
        let add = (t.value ? '\n\n' : '') + text
        if (!document.execCommand('insertText', false, add)) t.value += add
      } else if (bridge.put(text)) {
        close()
        host?.querySelector('[data-composer-input]')?.focus({ preventScroll: true })
        say('已加入草稿，Ctrl + Z 可撤销')
      } else say('草稿含附件或暂时不可编辑，请使用复制')
    },
    zero() {
      clearInterval(timer)
      until = 0
      left = duration
      paused = quiet = false
      arrange()
      updateTimer()
    },
    begin() {
      if (until) {
        clearInterval(timer)
        until = 0
        paused = true
        updateTimer()
        return
      }
      if (!left) left = duration
      until = Date.now() + left * 1000
      paused = false
      quiet = true
      clearInterval(timer)
      timer = setInterval(updateTimer, 400)
      updateTimer()
      close()
      arrange()
      ;(offline ? query(offlineBar, 'textarea') : document.querySelector('[data-composer-input]'))?.focus(
        { preventScroll: true },
      )
    },
    close,
  }
  function step(inc) {
    if (view.state.s !== -1) return view.setPartial(Math.max(0, Math.min(1, view.state.d + inc * 0.25)))
    const j = Math.max(0, Math.min(steps.length - 1, nearest(view.state.p) + inc))
    view.spread(steps[j], 550)
  }
  function route(e) {
    const b = e.target.closest?.('[data-ha]')
    if (!b || b.disabled) return
    const k = b.dataset.ha
    e.preventDefault()
    e.stopPropagation()
    if (k.startsWith('part')) part(+k.slice(4))
    else if (/^c\d$/.test(k)) {
      color = +k[1]
      pref('color', color)
      view?.color(color)
      select(root, k, '.ha-picker button')
      query(root, '.ha-picker span').textContent = colors[color]
    } else if (/^g\d$/.test(k)) {
      group = +k[1]
      picked = 0
      open('tips')
    } else if (/^t\d$/.test(k)) {
      picked = +k[1]
      open('tips')
    } else if (/^w\d$/.test(k)) {
      photoIndex = +k[1]
      open('wall')
    } else if (k.startsWith('minutes')) {
      if (until || paused) return say('请先重置当前计时')
      left = duration = +k.slice(7) * 60
      updateTimer()
    } else if (actions[k]) actions[k]()
    else open(k)
  }
  for (let x of [root, offlineBar, dlg, badge, dock]) x.addEventListener('click', route)
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault()
    close()
  })
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) {
      let r = dlg.getBoundingClientRect()
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close()
    }
  })
  const escape = (e) => {
    if (dlg.open && e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      close()
    }
  }
  window.addEventListener('keydown', escape, true)
  body.append(dlg, toast)
  if (offline) home(section)
  else {
    changes.observe(document.querySelector('#root') || body, { subtree: true, childList: true })
    link()
    bridge.bind({ home, open })
  }
  return () => {
    if (disposed) return
    endTour()
    disposed = true
    freeSelection()
    freeRoom()
    freeFonts()
    bridge?.unbind()
    fit.disconnect()
    changes.disconnect()
    themeObs.disconnect()
    clearInterval(timer)
    clearTimeout(toastTimer)
    release()
    window.removeEventListener('keydown', escape, true)
    if (dlg.open) dlg.close()
    for (let n of [dlg, badge, root, backdrop, dock, toast, style, section]) n.remove()
    if (host) {
      host.removeAttribute('data-ha-scene')
      host.removeAttribute('data-ha-tiny')
    }
    body.removeAttribute('data-harmonia')
  }
}
