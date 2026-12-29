import { hasFonts } from './media'
import { icon } from './symbols'
import { defaults, enforce, skyClock } from './sky.mjs'
import { quietReading } from './reading'
const schemes = [
  ['mist', '云海'],
  ['alpine', '雪谷'],
  ['ribbon', '赤练'],
  ['paper', '素笺'],
]
const key = 'harmonia.surface.v1'
let current = defaults,
  clock,
  reader
export const refreshSky = () => clock?.paint()
function read() {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return JSON.parse(raw)
    const old = JSON.parse(localStorage.getItem('harmonia3.surface'))
    if (!old) return defaults
    // Bring typography and explicit background choices forward, leave the old key intact.
    return { ...old, mode: old.mode === 'alpine' && old.light === 86 ? 'mist' : old.mode }
  } catch {
    return defaults
  }
}
function apply(value, remember = true) {
  const s = (current = enforce(value))
  const b = document.body
  b.dataset.hrMode = s.mode
  b.dataset.hrFont = s.type ? 'os' : 'system'
  b.dataset.hrLines = s.loose ? 'loose' : 'normal'
  b.dataset.wxSelect = s.selection ? 'on' : 'off'
  b.style.setProperty('--hr-strength', s.light / 100)
  if (remember)
    try {
      localStorage.setItem(key, JSON.stringify(s))
    } catch {}
  clock?.paint()
  reader?.render()
  return s
}
export function room(b) {
  clock = skyClock(b, () => current)
  reader = quietReading(b, () => current)
  apply(read(), false)
  // The host owns scroll position, virtualization, hit testing and input height.
  // Only size a painted pseudo-element behind the native column, never wrap messages.
  let panel = null,
    flow,
    seat,
    scroll,
    clip,
    cut = 0,
    origin = 0,
    frame = 0,
    dead = false
  // Keep offscreen lines out of the gap under the sticky composer. No
  // new scroll container, artificial spacer, reflow or scrollTop writes.
  const mask = () => {
    if (!clip) return
    const y = Math.round(scroll.scrollTop - origin)
    clip.style.clipPath =
      cut < 70
        ? ''
        : 'inset(' + Math.max(0, y + 6) + 'px -2px max(0px, calc(100% - ' + (y + cut) + 'px)) -2px)'
  }
  const clear = () => {
    if (clip) {
      clip.style.removeProperty('clip-path')
      clip = null
    }
    scroll?.removeEventListener('scroll', mask)
    if (panel) {
      delete panel.dataset.hrPage
      for (let x of ['left', 'width', 'foot']) panel.style.removeProperty('--hr-' + x)
    }
    if (panel) reader?.reset()
    panel = flow = seat = scroll = null
  }
  function size() {
    if (dead || !panel?.isConnected || !flow?.isConnected) return
    const r = panel.getBoundingClientRect(),
      c = flow.getBoundingClientRect(),
      m = seat.getBoundingClientRect()
    if (r.width < 150 || c.width < 50 || r.height < 175) {
      delete panel.dataset.hrPage
      cut = 0
      mask()
      return
    }
    const extra = Math.max(0, Math.min(23, c.left - r.left - 5, r.right - c.right - 5))
    const dims = {
      left: c.left - r.left - extra,
      width: c.width + extra * 2,
      foot: Math.min(r.height * 0.72, Math.max(0, r.bottom - m.top + 9)),
    }
    for (let k in dims) {
      const v = Math.round(dims[k]) + 'px'
      if (panel.style.getPropertyValue('--hr-' + k) !== v) panel.style.setProperty('--hr-' + k, v)
    }
    if (clip) {
      origin = clip.getBoundingClientRect().top - r.top + scroll.scrollTop
      cut = Math.round(m.top - r.top - 10)
      mask()
    }
    panel.dataset.hrPage = ''
  }
  const observer = new ResizeObserver(size)
  function connect() {
    frame = 0
    if (dead) return
    const p = document.querySelector(
      '[data-slot="main.conversation"]>[data-phase="active"] [data-conversation-content][data-conversation-variant="main"]',
    )
    const f = p?.querySelector('[data-chat-flow]:not([data-step-process-content])'),
      a = p?.querySelector('[data-composer-seat]'),
      v = p?.querySelector('[data-conversation-scroll]')
    if (!p || !f || !a || !v) {
      observer.disconnect()
      clear()
      return
    }
    if (panel !== p || flow !== f || seat !== a || scroll !== v) {
      observer.disconnect()
      clear()
      panel = p
      flow = f
      seat = a
      scroll = v
      if (
        f.parentElement?.parentElement?.hasAttribute('data-conversation-overscroll') &&
        !f.parentElement.style.clipPath
      ) {
        clip = f.parentElement
        scroll.addEventListener('scroll', mask, { passive: true })
      }
      for (const el of [panel, flow, seat, scroll, flow.parentElement]) observer.observe(el)
    }
    size()
  }
  const schedule = () => {
    if (!frame && !dead) frame = requestAnimationFrame(connect)
  }
  const mo = new MutationObserver((records) => {
    if (flow?.isConnected && seat?.isConnected && panel?.isConnected) {
      if (records.some((m) => m.type === 'attributes' && m.target.contains(panel))) schedule()
      return
    }
    if (panel || records.some((m) => m.addedNodes.length || m.type === 'attributes')) schedule()
  })
  if (!b.hasAttribute('data-ha-offline')) {
    mo.observe(document.querySelector('#root') || b, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-phase', 'data-content-phase'],
    })
    window.addEventListener('resize', schedule)
    schedule()
  }
  return () => {
    dead = true
    clock.destroy()
    reader.destroy()
    reader = clock = null
    delete b.dataset.wxSelect
    observer.disconnect()
    mo.disconnect()
    window.removeEventListener('resize', schedule)
    cancelAnimationFrame(frame)
    clear()
    delete b.dataset.hrMode
    delete b.dataset.hrFont
    delete b.dataset.hrLines
    b.style.removeProperty('--hr-strength')
  }
}
export function appearance(el) {
  const button = (id, t, cn = '') =>
    '<button class="' +
    cn +
    '" type="button" data-hr="' +
    id +
    '" aria-pressed="false">' +
    t +
    '</button>'
  const option = (label, info, id) =>
    '<div class="hr-option"><div><strong>' +
    label +
    '</strong><small>' +
    info +
    '</small></div>' +
    button(id, '<i></i>', 'hr-switch') +
    '</div>'
  el.innerHTML =
    '<div class="hr-config">' +
    '<div class="hr-post"><div class="wx-sunset"><i></i></div><div><div class="wx-caption">万象之境　1.0</div><h2><span data-wx-clock="label"></span> <time data-wx-clock="time"></time></h2><span data-wx-clock="quote"></span></div></div>' +
    '<div class="wx-hours"><div class="wx-heading"><strong>山间时光</strong>' +
    button('local', '随本地时间', 'wx-local') +
    '</div>' +
    '<input aria-label="定格山间时光" type="range" data-wx-time min="0" max="1439" step="1">' +
    '<div class="wx-shifts">' +
    [
      [385, '晨曦'],
      [680, '晴岚'],
      [1070, '晚照'],
      [1320, '星河'],
    ]
      .map(([v, t]) => button('at' + v, t))
      .join('') +
    '</div></div>' +
    '<div class="hr-label"><h3>对话底图</h3><button type="button" data-hr="reset">恢复默认</button></div>' +
    '<div class="hr-swatches">' +
    schemes
      .map(([id, t]) => button(id, '<i>' + icon('check', 14) + '</i><span>' + t + '</span>', 'hr-sample'))
      .join('') +
    '</div>' +
    '<div class="hr-options"><label class="hr-option hr-range"><strong>底图浓度</strong><input type="range" aria-label="底图浓度" min="0" max="100" step="1"><output></output></label></div>' +
    '<div class="hr-options">' +
    option('滚动时淡出山景', '停下来片刻，山色会慢慢回来', 'autoRead') +
    option('选文带到手机', '选中对话文字后显示随行码入口', 'selection') +
    option('鸿蒙字体', 'HarmonyOS Sans　·　保留代码等宽字形', 'type') +
    option('舒展行距', '加大回复的段落行距，方便阅读长文', 'loose') +
    '</div>' +
    '<p class="hr-notice">' +
    (hasFonts
      ? '本主题使用 HarmonyOS Sans 字体。<span>© 2021 Huawei Device Co., Ltd.</span>'
      : '此构建仅调用系统已安装字体。') +
    '</p></div>'
  const scope = el.firstElementChild,
    r = scope.querySelector('.hr-range input'),
    time = scope.querySelector('[data-wx-time]')
  const update = (s) => {
    for (const b of scope.querySelectorAll('[aria-pressed]')) {
      const k = b.dataset.hr
      b.setAttribute(
        'aria-pressed',
        String(s.mode === k || s[k] === true || (k === 'local' && s.minute < 0) || k === 'at' + s.minute),
      )
      if (b.classList.contains('hr-switch')) {
        b.setAttribute('aria-label', b.parentNode.querySelector('strong').textContent)
      }
    }
    r.disabled = s.mode === 'paper'
    r.value = s.light
    r.style.setProperty('--position', s.light + '%')
    scope.querySelector('output').value = s.mode === 'paper' ? '—' : s.light + '%'
    scope.dataset.mode = s.mode
  }
  update(current)
  clock?.paint()
  scope.onclick = (e) => {
    const k = e.target.closest('[data-hr]')?.dataset.hr
    if (!k) return
    let s = { ...current }
    if (k === 'reset') {
      s = defaults
      reader?.reset()
    } else if (k === 'local') s.minute = -1
    else if (k.startsWith('at')) {
      s.minute = +k.slice(2)
      s.mode = 'mist'
    } else if (k === 'autoRead' || k === 'selection') s[k] = !s[k]
    else if (k === 'type' || k === 'loose') s[k] = !s[k]
    else s.mode = k
    update(apply(s))
  }
  time.oninput = () => update(apply({ ...current, minute: +time.value, mode: 'mist' }))
  r.oninput = () => update(apply({ ...current, light: +r.value }))
  return () => {
    scope.remove()
  }
}
export function panelComponents(R, open, theme) {
  function Config() {
    const root = R.useRef(null)
    R.useLayoutEffect(() => {
      if (root.current) return appearance(root.current)
    }, [])
    return R.createElement('div', { ref: root, className: 'hr-native' })
  }
  function Landscape({ size = 18 }) {
    return R.createElement('span', {
      'aria-hidden': true,
      dangerouslySetInnerHTML: { __html: icon('landscape', size) },
    })
  }
  function Tools() {
    const [night, set] = R.useState(() => document.body.hasAttribute('data-ds-dark-theme'))
    R.useLayoutEffect(() => {
      const sync = () => set(document.body.hasAttribute('data-ds-dark-theme'))
      const obs = new MutationObserver(sync)
      obs.observe(document.body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] })
      reader?.render()
      sync()
      return () => obs.disconnect()
    }, [])
    return R.createElement(
      'span',
      { className: 'hr-tools' },
      ...[
        ['focus', '沉浸阅读', () => reader?.toggle()],
        ['landscape', '万象外观', () => open('room')],
        [night ? 'sun' : 'moon', night ? '切换浅色' : '切换深色', () => theme(night ? 'light' : 'dark')],
      ].map(([k, t, onClick]) =>
        R.createElement('button', {
          type: 'button',
          key: k,
          'data-wx-focus': k === 'focus' ? '' : undefined,
          title: t,
          'aria-label': t,
          onClick,
          dangerouslySetInnerHTML: { __html: icon(k, 17) },
        }),
      ),
    )
  }
  return { Config, Landscape, Tools }
}
