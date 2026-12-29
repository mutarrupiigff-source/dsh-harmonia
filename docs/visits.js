// Only loaded by GitHub Pages. Never included in the plugin or offline viewer.
;(() => {
  const endpoint = 'https://vapmbiwqawowfkklaxbf.supabase.co/functions/v1/showroom'
  const site = 'https://mutarrupiigff-source.github.io'
  if (location.origin !== site || !location.pathname.startsWith('/dsh-harmonia/')) return
  const qp = new URLSearchParams(location.search)
  const qa = navigator.webdriver === true || qp.get('test') === '1'
  const key = 'dsh-harmonia.analytics.' + (qa ? 'test.' : '')
  const opt = 'dsh-harmonia.analytics.off'
  const read = (type, k) => {
    try { return JSON.parse(window[type].getItem(k)) } catch { return null }
  }
  const save = (type, k, data) => {
    try {
      if (data === null) window[type].removeItem(k)
      else window[type].setItem(k, JSON.stringify(data))
    } catch { /* Private browsing: keep the in-memory visit only. */ }
  }
  const local = 'localStorage', tab = 'sessionStorage'
  const protectedMode = navigator.globalPrivacyControl || navigator.doNotTrack === '1'
  const off = () => protectedMode || read(local, opt) === true
  const privacy = document.createElement('dialog')
  privacy.setAttribute('aria-label', '展厅访问统计')
  privacy.style.cssText = 'max-width:min(85vw,390px);border:0;border-radius:20px;padding:24px;line-height:1.8;background:white;color:#1b2935;font:15px/1.8 system-ui'
  privacy.innerHTML = '<strong>展厅访问统计</strong><p>为了解大家从哪里来、是否体验拆解，展厅向 Supabase 发送来源类别、随机编号和操作标记。编号用于浏览器去重，保留最多 30 天。便笺、选文和完整网址不会发送。关闭后停止上报并清除本机编号。</p><form method="dialog"><button type="button"></button>　<button>返回</button></form>'
  for (const b of privacy.querySelectorAll('button')) b.style.cssText = 'border:0;border-radius:18px;background:#edf1f6;color:#24364a;padding:8px 16px;cursor:pointer'
  const toggle = privacy.querySelector('button')
  document.body.append(privacy)
  const open = document.querySelector('[data-stat-settings]')
  if (open) {
    open.hidden = false
    open.onclick = () => {
      toggle.disabled = !!protectedMode
      toggle.textContent = protectedMode ? '已遵循浏览器隐私设置' : off() ? '开启统计' : '关闭统计'
      privacy.showModal()
    }
  }
  let disabled = off()
  toggle.onclick = () => {
    disabled = !off()
    save(local, opt, disabled || null)
    save(local, key + 'id', null)
    save(tab, key + 'session', null)
    privacy.close()
    if (!disabled) location.reload()
  }
  window.addEventListener('storage', e => {
    if (e.key === opt && e.newValue === 'true') {
      disabled = true
      save(tab, key + 'session', null)
    }
  })
  if (disabled || !window.crypto?.randomUUID) return
  const source = () => {
    let ref
    try { ref = new URL(document.referrer) } catch { /* no referrer */ }
    if (['cn.club.vmall.com','club.vmall.com','club.huawei.com'].includes(ref?.hostname))
      return ['huafen', 128]
    if (qp.get('src') === 'hf' || qp.has('h') || qp.get('utm_source') === 'huafen') return ['huafen', 0]
    if (ref?.hostname === 'github.com' || qp.get('src') === 'github') return ['github', 0]
    if (ref && ref.origin !== site) return ['other', 0]
    return [location.hash === '#unfold' ? 'unfold' : 'direct', 0]
  }
  const day = t => Math.floor((t + 8 * 3600000) / 86400000)
  let id = read(local, key + 'id')
  let session = read(tab, key + 'session')
  const [src, hint] = source()
  const uuid = () => crypto.randomUUID()
  const newVisit = (now, origin, ref) => ({
    v: uuid(), u: id.id, src: origin, flags: ref | 1, qa, last: now,
  })
  const start = now => {
    if (!id?.id || !(id.until > now)) {
      id = { id: uuid(), until: now + 30 * 86400000 }
      save(local, key + 'id', id)
    }
    const previous = read(tab, key + 'session')
    if (previous?.u === id.id && now - previous.last < 1800000 && day(previous.last) === day(now)) {
      session = previous
    } else session = newVisit(now, src, hint)
  }
  const transmit = (snapshot, retry = true) => {
    if (disabled || off()) return
    const { v, u, src, flags, qa } = snapshot
    fetch(endpoint, {
      method: 'POST', body: JSON.stringify({ v, u, src, flags, qa }),
      credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
    }).then(r => {
      if (r.status >= 500) throw Error('temporary')
    }).catch(() => {
      if (retry) setTimeout(() => transmit(snapshot, false), 1800)
    })
  }
  let began = false
  function mark(bits) {
    if (disabled || off() || document.visibilityState !== 'visible') return
    const now = Date.now()
    const fresh = !began || now - session.last >= 1800000 || day(now) !== day(session.last) || id.until <= now
    if (fresh) start(now)
    began = true
    const prior = session.flags
    if (prior & 4) {
      if (bits & 8) bits |= 32
      if (bits & 16) bits |= 64
    }
    session.flags |= bits
    session.last = now
    save(tab, key + 'session', session)
    if (fresh || prior !== session.flags) transmit({ ...session })
  }
  const detail = 'dialog[open][data-screen="detail"]'
  const inPhone = () => document.querySelector(detail + ' [data-ha=part10][aria-pressed=true]') === null
  const visible = () => mark(document.querySelector(detail) && inPhone() ? 2 : 1)
  visible()
  document.addEventListener('visibilitychange', visible)
  window.addEventListener('pageshow', e => { if (e.persisted) visible() })
  const sheet = document.querySelector('.ha-sheet')
  if (sheet) new MutationObserver(() => {
    if (sheet.matches(detail) && inPhone()) mark(2)
  }).observe(sheet, {attributes:true, attributeFilter:['open','data-screen']})

  const capture = (type, fn) => document.addEventListener(type, e => {
    if (e.isTrusted && e.target instanceof Element) fn(e)
  }, {capture:true, passive:true})
  const outgoing = e => {
    const link = e.target.closest('a[data-stat]')
    if (link?.dataset.stat === 'download') mark(8)
    if (link?.dataset.stat === 'github') mark(16)
  }
  capture('auxclick', e => { if (e.button === 1) outgoing(e) })
  capture('click', e => {
    outgoing(e)
    const b = e.target.closest('button[data-ha]')
    if (!b || b.disabled) return
    const name = b.dataset.ha
    if (name === 'unfold' && b.closest('.ha-home:not(.ha-chip)')) {
      requestAnimationFrame(() => { if (document.querySelector(detail)) mark(6) })
    } else if (b.closest(detail)) {
      if (/^part(-1|[0-9])$/.test(name)) mark(6)
      else if (inPhone() && /^(jump|play|prev|next|tour|in|out|spin|turn)$/.test(name)) mark(6)
    }
  })
  capture('input', e => { if (e.target.closest(detail + ' .ha-progress') && inPhone()) mark(6) })
  const model = detail + ' .ha-space[data-live]'
  let drag
  capture('pointerdown', e => {
    if (e.button === 0 && e.target.closest(model) && inPhone())
      drag = {id:e.pointerId, x:e.clientX, y:e.clientY}
  })
  capture('pointermove', e => {
    if (drag?.id === e.pointerId && Math.hypot(e.clientX-drag.x,e.clientY-drag.y) > 6) {
      drag = null
      if (e.target.closest(model) && inPhone()) mark(6)
    }
  })
  capture('pointercancel', () => { drag = null })
  capture('pointerup', e => {
    if (drag?.id !== e.pointerId) return
    drag = null
    if (e.target.closest(model) && inPhone()) requestAnimationFrame(() => {
      if (document.querySelector(detail + ' [data-ha=part-1][aria-pressed=false]') && inPhone()) mark(6)
    })
  })
  capture('keydown', e => {
    if (e.target.closest(model) && inPhone() && /^(Arrow(Up|Down|Left|Right)|[+=-]|Enter)$/.test(e.key)) mark(6)
  })
})()
