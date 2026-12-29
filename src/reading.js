import { icon } from './symbols'
// Keep selections and scroll positions under the control of DSH.
export function selectionTool(body, send) {
  const btn = document.createElement('button')
  btn.className = 'wx-carry'
  btn.type = 'button'
  btn.hidden = true
  btn.innerHTML = icon('qr', 16) + '<span>带到手机</span>'
  btn.setAttribute('aria-label', '将选中文字带到手机')
  body.append(btn)
  const hide = () => {
    btn.hidden = true
  }
  const get = () => {
    if (
      body.dataset.wxSelect !== 'on' ||
      document.querySelector('dialog[open],[role=dialog][aria-modal=true]')
    )
      return
    const s = window.getSelection()
    if (!s || s.isCollapsed || s.rangeCount !== 1) return
    const range = s.getRangeAt(0),
      node = range.commonAncestorContainer
    const el = node.nodeType === 1 ? node : node.parentElement
    if (
      !el?.closest('[data-phase=active] [data-chat-flow]') ||
      el.closest('input,textarea,[contenteditable="true"]')
    )
      return
    return range
  }
  let delay
  function locate() {
    clearTimeout(delay)
    if (!get()) {
      hide()
      return
    }
    delay = setTimeout(() => {
      const range = get()
      if (!range) return hide()
      const rect = range.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > innerHeight) return hide()
      btn.hidden = false
      const w = btn.offsetWidth,
        h = btn.offsetHeight
      const y = rect.top > h + 14 ? rect.top - h - 7 : Math.min(innerHeight - h - 10, rect.bottom + 7)
      btn.style.left = Math.max(6, Math.min(innerWidth - w - 8, rect.right - w)) + 'px'
      btn.style.top = Math.max(5, y) + 'px'
    }, 180)
  }
  const clear = () => {
    clearTimeout(delay)
    hide()
  }
  const key = (e) => {
    if (e.key === 'Escape') clear()
  }
  btn.onmousedown = (e) => e.preventDefault()
  btn.onclick = () => {
    const range = get()
    clear()
    if (range) send(window.getSelection().toString())
  }
  const events = [
    ['selectionchange', locate],
    ['keydown', key],
    ['scroll', clear],
  ]
  for (const [name, fn] of events) document.addEventListener(name, fn, true)
  window.addEventListener('resize', clear)
  return () => {
    clear()
    btn.remove()
    for (const [name, fn] of events) document.removeEventListener(name, fn, true)
    window.removeEventListener('resize', clear)
  }
}
export function quietReading(body, getSettings) {
  let pinned = false,
    soft = false,
    timer = 0,
    travel = 0
  function render() {
    const level = pinned ? 'full' : soft && getSettings().autoRead ? 'soft' : 'off'
    body.dataset.wxRead = level
    for (const button of document.querySelectorAll('.hr-tools [data-wx-focus]')) {
      button.setAttribute('aria-pressed', String(pinned))
      button.title = pinned ? '退出沉浸阅读 · Esc' : '沉浸阅读'
      button.setAttribute('aria-label', pinned ? '退出沉浸阅读' : '沉浸阅读')
    }
  }
  function relax() {
    clearTimeout(timer)
    soft = false
    travel = 0
    render()
  }
  function toggle() {
    pinned = !pinned
    relax()
  }
  const reading = (e) => {
    if (!getSettings().autoRead || pinned || !e.isTrusted || !e.target?.closest?.('[data-hr-page]'))
      return
    if (e.type === 'wheel') {
      if (e.ctrlKey || Math.abs(e.deltaY) < 2) return
      travel += Math.abs(e.deltaY)
    } else if (e.type === 'touchmove') travel += 65
    else if (!['PageUp', 'PageDown'].includes(e.key)) return
    else travel += 150
    clearTimeout(timer)
    if (travel >= 110 && !soft) {
      soft = true
      render()
    }
    timer = setTimeout(relax, travel < 110 ? 800 : 9500)
  }
  function key(e) {
    if (
      e.key === 'Escape' &&
      !e.defaultPrevented &&
      !e.isComposing &&
      !document.querySelector('dialog[open],[role=dialog][aria-modal=true],[role=menu]')
    ) {
      if (pinned) toggle()
      else if (soft) relax()
    }
  }
  const events = ['wheel', 'touchmove', 'keydown']
  for (const name of events) document.addEventListener(name, reading, { capture: true, passive: true })
  window.addEventListener('keydown', key)
  render()
  return {
    render,
    toggle,
    reset() {
      pinned = false
      relax()
    },
    destroy() {
      clearTimeout(timer)
      for (const name of events) document.removeEventListener(name, reading, true)
      window.removeEventListener('keydown', key)
      delete body.dataset.wxRead
    },
  }
}
