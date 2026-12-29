// Artistic time of day. No geolocation or solar ephemeris.
export const moments = [
  [0, '星河', '万籁俱静，月在松间。', 0, 1],
  [290, '星河', '天快亮了，远山先醒。', 0.03, 0.98],
  [355, '晨曦', '第一缕光，落在松梢。', 0.75, 0.28],
  [430, '晨曦', '云开了，正好出发。', 0.8, 0],
  [570, '晴岚', '云在流动，山在呼吸。', 0.12, 0],
  [770, '晴岚', '松下有风，云上有光。', 0.02, 0],
  [955, '晴岚', '把这一刻，留在山间。', 0.24, 0],
  [1050, '晚照', '山染了金，鹤正归来。', 0.99, 0.04],
  [1100, '晚照', '落日很慢，慢慢写。', 1, 0.42],
  [1160, '星河', '一盏灯，一片星空。', 0.2, 0.92],
  [1290, '星河', '万籁俱静，月在松间。', 0, 1],
  [1440, '星河', '万籁俱静，月在松间。', 0, 1],
]
export function stamp(m) {
  const z = (n) => String(n).padStart(2, '0')
  return z(Math.floor(m / 60)) + ':' + z(m % 60)
}
export function skyAt(minutes) {
  const m = Math.min(1439, Math.max(0, Math.floor(minutes)))
  const i = moments.findIndex((x) => x[0] > m) - 1
  const a = moments[i],
    b = moments[i + 1],
    f = (m - a[0]) / (b[0] - a[0])
  const t = f * f * (3 - 2 * f),
    mix = (j) => a[j] * (1 - t) + b[j] * t
  const night = mix(4),
    heat = mix(3),
    moon = night >= 0.5
  const progress = moon ? ((m + 330) % 1440) / 655 : (m - 325) / 785
  const altitude = Math.max(0, Math.sin(Math.PI * progress))
  return {
    time: stamp(m),
    label: a[1],
    quote: a[2],
    night,
    heat,
    moon,
    x: 85.6 + progress * 3.8,
    y: 44 - altitude * 18.5,
  }
}
export const surfaces = ['mist', 'alpine', 'ribbon', 'paper']
export const defaults = {
  mode: 'mist',
  light: 92,
  type: true,
  loose: false,
  minute: -1,
  autoRead: true,
  selection: true,
}
export function enforce(value) {
  const s = value || {}
  return {
    mode: surfaces.includes(s.mode) ? s.mode : defaults.mode,
    light: Number.isFinite(s.light) ? Math.max(0, Math.min(100, Math.round(s.light))) : defaults.light,
    type: s.type !== false,
    loose: s.loose === true,
    minute: Number.isInteger(s.minute) && s.minute >= 0 && s.minute < 1440 ? s.minute : -1,
    autoRead: s.autoRead !== false,
    selection: s.selection !== false,
  }
}
export function skyClock(body, getSettings) {
  let timer,
    stopped = false
  function paint() {
    if (stopped) return
    clearTimeout(timer)
    const now = new Date(),
      s = getSettings()
    const local = now.getHours() * 60 + now.getMinutes(),
      active = s.minute < 0 ? local : s.minute
    const v = skyAt(active)
    const set = (k, val) => body.style.setProperty('--wx-' + k, val)
    set('heat', v.heat.toFixed(3))
    set('night', v.night.toFixed(3))
    set('x', v.x.toFixed(2) + '%')
    set('y', v.y.toFixed(2) + '%')
    body.dataset.wxOrb = v.moon ? 'moon' : 'sun'
    for (const n of document.querySelectorAll('[data-wx-clock]')) {
      const k = n.dataset.wxClock
      const value = {
        time: v.time,
        label: v.label,
        quote: v.quote,
        hint: s.minute < 0 ? '随本地时间' : '已定格',
        local: stamp(local),
      }[k]
      if (value !== undefined && n.textContent !== value) n.textContent = value
    }
    for (const range of document.querySelectorAll('.hr-config input[data-wx-time]')) {
      range.value = String(active)
      range.setAttribute('aria-valuetext', v.time + ' ' + v.label)
    }
    if (!document.hidden)
      timer = setTimeout(paint, 60040 - now.getSeconds() * 1000 - now.getMilliseconds())
  }
  document.addEventListener('visibilitychange', paint)
  window.addEventListener('pageshow', paint)
  return {
    paint,
    destroy() {
      stopped = true
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', paint)
      window.removeEventListener('pageshow', paint)
      delete body.dataset.wxOrb
      for (const k of ['heat', 'night', 'x', 'y']) body.style.removeProperty('--wx-' + k)
    },
  }
}
