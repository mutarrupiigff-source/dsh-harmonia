import { rig } from './studio'
import { silk, posters } from './media'
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
  ease = (t) => t * t * (3 - 2 * t)
const base = { x: 0.215, y: -0.64, z: -0.344, p: 0, d: 0, s: -1, zoom: 1, dx: 0, dy: 0 }
const unfolded = { x: -0.125, y: -0.94, z: 0.131 }
export function viewer(box, onHit, onChange, onFail) {
  const canvas = box.querySelector('canvas'),
    still = box.querySelector('img')
  let world,
    dead = false,
    frame = 0,
    anim = null,
    spin = false,
    spinT,
    failed = false,
    shade = 0,
    flip = false
  const state = { ...base },
    reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  let drag,
    pointers = new Map(),
    moved = false,
    dirty = true,
    quality = 0
  function poster() {
    const i =
      state.s < 0 ? (state.p > 0.4 ? 1 : flip ? 6 : 0) : [11, 7, 2, 10, 3, 4, 8, 9, 12, 6, 5][state.s]
    if (still.dataset.i !== String(i)) {
      still.src = posters[i]
      still.dataset.i = i
    }
  }
  const art = new Image()
  art.src = silk
  function loss() {
    if (dead) return
    failed = true
    spin = false
    world?.dispose()
    world = null
    box.dataset.fallback = ''
    delete box.dataset.live
    poster()
    onFail()
  }
  const lost = (e) => {
    e.preventDefault()
    if (!failed) loss()
  }
  canvas.addEventListener('webglcontextlost', lost)
  art
    .decode()
    .catch(() => {})
    .then(() => {
      if (dead) return
      try {
        world = rig(canvas, art)
        world.asset.finish(shade)
        refresh()
      } catch (e) {
        console.warn('Harmonia renderer:', e.message)
        loss()
      }
    })
  function refresh() {
    dirty = true
    if (!frame && !dead && !document.hidden) frame = requestAnimationFrame(tick)
  }
  function tick(t) {
    frame = 0
    if (dead || document.hidden) return
    if (anim) {
      const a = anim,
        f = Math.max(0, Math.min(1, (t - a.start) / a.ms))
      for (let k in a.to) state[k] = a.from[k] + (a.to[k] - a.from[k]) * ease(f)
      if (f === 1) {
        anim = null
        Object.assign(state, a.to)
      }
      dirty = true
      if (f === 1) a.done?.()
    }
    if (spin && !failed) {
      state.y += Math.min(60, t - (spinT || t)) * 0.00052
      spinT = t
      dirty = true
    }
    if (dirty) {
      if (world && box.clientWidth && box.clientHeight) {
        const interact = !!(drag || anim || spin)
        const dpr = Math.min(
          interact ? 1.17 : 2.2,
          Math.max(1.3, window.devicePixelRatio * 1.6),
          Math.sqrt((interact ? 1250000 : 2900000) / box.clientWidth / box.clientHeight),
        )
        Object.assign(world.state, state)
        world.paint(box.clientWidth, box.clientHeight, dpr)
        box.dataset.live = ''
        quality = dpr
      } else poster()
      onChange(state, spin, !!anim)
      dirty = false
    }
    if (anim || spin) refresh()
  }
  const obs = new ResizeObserver(refresh)
  obs.observe(box)
  const visibility = () => {
    if (!document.hidden) {
      spinT = 0
      refresh()
    }
  }
  document.addEventListener('visibilitychange', visibility)
  function stop() {
    anim = null
    spin = false
    spinT = 0
    refresh()
  }
  function move(to, ms = 600, done) {
    stop()
    if (!ms || reduce || failed) {
      Object.assign(state, to)
      done?.()
      refresh()
      return
    }
    anim = { to, from: { ...state }, start: performance.now(), ms, done }
    refresh()
  }
  function focus(i, instant = false) {
    stop()
    flip = i === 9

    Object.assign(state, base, { s: i })
    if (i < 0) {
      Object.assign(state, unfolded, { p: 1 })
      refresh()
      return
    }
    const target = { x: -0.292, y: -0.515, z: -0.138, zoom: 1 }
    if (i === 2) Object.assign(target, { x: -0.22, y: -0.91, z: -0.18 })
    if (i === 5 || i === 10) Object.assign(target, { x: -0.386, y: -0.62, z: 0.156 })
    if (i === 9) Object.assign(target, { x: 0.05, y: Math.PI - 0.19, z: 0.095 })
    if (i === 7) Object.assign(target, { x: 0.33, y: -0.56, z: -0.23 })
    Object.assign(state, target, { zoom: instant ? 1 : 0.82, d: 0 })
    if (!instant) move({ zoom: 1, d: [2, 4, 5, 10].includes(i) ? 0.86 : 0 }, 520)
    else refresh()
  }
  function spread(v, ms = 0, done) {
    if (state.s >= 0) Object.assign(state, base)
    flip = false
    move(
      {
        p: v,
        zoom: 1,
        dx: 0,
        dy: 0,
        x: base.x + (unfolded.x - base.x) * v,
        y: base.y + (unfolded.y - base.y) * v,
        z: base.z + (unfolded.z - base.z) * v,
      },
      ms,
      done,
    )
  }
  function zoom(f) {
    const z = clamp(state.zoom * f, 0.55, 3.45)
    move({ zoom: z, dx: z <= 1 ? 0 : state.dx, dy: z <= 1 ? 0 : state.dy }, 116)
  }
  function reset() {
    if (state.s >= 0) focus(state.s)
    else spread(state.p, 400)
  }
  function turn() {
    flip = !flip

    const t = flip ? Math.PI - 0.105 : state.s < 0 ? base.y : -0.48
    let goal = t + Math.round((state.y - t) / (2 * Math.PI)) * 2 * Math.PI
    move({ x: flip ? 0.045 : 0.215, y: goal, z: flip ? 0.092 : base.z, zoom: 1, dx: 0, dy: 0 }, 780)
  }
  function dist() {
    const [a, b] = [...pointers.values()]
    return Math.hypot(a.x - b.x, a.y - b.y) || 1
  }
  box.onpointerdown = (e) => {
    if (failed || e.button !== 0) return
    stop()
    box.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    moved = pointers.size > 1
    drag = {
      x: e.clientX,
      y: e.clientY,
      m: { ...state },
      pan: e.shiftKey || e.altKey,
      span: moved ? dist() : 0,
    }
  }
  box.onpointermove = (e) => {
    if (!drag || !pointers.has(e.pointerId)) return
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (pointers.size >= 2) {
      state.zoom = clamp((drag.m.zoom * dist()) / drag.span, 0.55, 3.45)
      refresh()
      return
    }
    if (Math.abs(dx) + Math.abs(dy) > 4) moved = true
    if (!moved) return
    if (drag.pan) {
      state.dx = clamp(drag.m.dx + dx / box.clientWidth, -1, 1)
      state.dy = clamp(drag.m.dy - dy / box.clientHeight, -1, 1)
    } else {
      state.y = drag.m.y + dx * 0.009
      state.x = drag.m.x + dy * 0.008
    }
    refresh()
  }
  box.onpointerup = box.onpointercancel = (e) => {
    pointers.delete(e.pointerId)
    if (!drag) return
    const touch = !moved && world && e.type === 'pointerup'
    drag = null
    refresh()
    if (touch && state.s === -1 && state.p > 0.3) {
      const b = box.getBoundingClientRect()
      let i = world.hit(
        ((e.clientX - b.left) * 2) / b.width - 1,
        1 - ((e.clientY - b.top) * 2) / b.height,
      )
      if (i >= 0) onHit(i)
    }
  }
  box.ondblclick = reset
  box.onwheel = (e) => {
    if (failed || e.ctrlKey) return
    e.preventDefault()
    zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15)
  }
  box.onkeydown = (e) => {
    if (failed) return
    let k = e.key
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-', 'Home', 'Enter'].includes(k))
      return
    e.preventDefault()
    e.stopPropagation()
    stop()
    if (k === 'Home') reset()
    else if (k === 'Enter') turn()
    else if (k.startsWith('Arrow')) {
      state.y += k === 'ArrowLeft' ? -0.18 : k === 'ArrowRight' ? 0.18 : 0
      state.x += k === 'ArrowDown' ? 0.18 : k === 'ArrowUp' ? -0.18 : 0
      refresh()
    } else zoom(k === '-' ? 0.86 : 1.15)
  }
  poster()
  refresh()
  return {
    state,
    spread,
    reset,
    zoom,
    focus,
    turn,
    stop,
    moving: () => !!anim,
    spinning() {
      anim = null
      spin = !spin && !failed
      spinT = 0
      refresh()
    },
    color(i) {
      shade = i
      world?.asset.finish(i)
      refresh()
    },
    travel(to, ms) {
      move(to, ms)
    },
    animateDetail(v) {
      move({ d: v }, 910)
    },
    setPartial(i) {
      if (state.s === -1) spread(i)
      else move({ d: i }, 0)
    },
    home(chip = false) {
      if (chip) {
        focus(10, true)
        state.d = 0.24
      } else {
        stop()
        flip = false
        Object.assign(state, base)
        if (!reduce && !failed) {
          state.y -= 0.25
          state.z -= 0.05
          state.zoom = 0.93
          move({ y: base.y, z: base.z, zoom: 1 }, 800)
        }
      }
      refresh()
    },
    stats() {
      return world?.stats()
    },
    shot() {
      if (!world) return still.src
      const w = box.clientWidth,
        h = box.clientHeight
      if (!w || !h) return ''
      Object.assign(world.state, state)
      world.paint(w, h, Math.min(2600 / w, 2160 / h, 5))
      let png = canvas.toDataURL('image/png')
      refresh()
      return png
    },
    dispose() {
      dead = true
      cancelAnimationFrame(frame)
      obs.disconnect()
      document.removeEventListener('visibilitychange', visibility)
      canvas.removeEventListener('webglcontextlost', lost)
      box.onpointerup =
        box.onpointercancel =
        box.onpointerdown =
        box.onpointermove =
        box.onwheel =
        box.ondblclick =
        box.onkeydown =
          null
      world?.dispose()
      world = null
      delete box.dataset.live
      delete box.dataset.fallback
      canvas.replaceWith(canvas.cloneNode())
    },
  }
}
