// Parametric exhibition model. Millimetres. Back faces +Z. Not a repair diagram.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
const pi = Math.PI,
  tau = 2 * pi,
  V = T.Vector2
export const names = [
  '星钻镜圈',
  '光栅后盖',
  '影像镜组',
  '无线线圈',
  '双层主板',
  '麒麟芯片',
  '电池与尾板',
  '高亮钛中框',
  '均热与石墨',
  '双层屏幕',
  '昇腾 950DT',
]
export const notes = [
  '八边形斜面随角度明暗交替。透过镜窗，能看到三枚大小不同的镜头。',
  '顺着中央脊线转动机身，观察两侧登高纹的方向和底部的金属收口。',
  '主摄、超广角与长焦各自成组。沿侧面看长焦，光路折向机身内部。',
  '一圈圈铜线在平面内盘绕。向下看，有两条焊脚接到柔性线路板。',
  '两层异形板绕开镜头。盾罩、贴片与金色触点分布在正反两面。',
  '以麒麟为灵感的端侧芯片。这里把封装分层放大，展示设计想象中的运算核心。',
  '下沿并排放置了扬声器、振动马达和接口。橙色排线一直通向主板。',
  '细看侧边的天线隔断、按键，翻到底部，可以看见扬声器开口与卡托。',
  '铜色均热板沿机身铺开，把热量从局部摊向更大的面积。深灰色的是石墨层。',
  '从边缘看层叠的显示面板。正面的 12:14，是留给这次模型更新的纪念。',
  '以昇腾为灵感，放大观察云端芯片的散热盖、封装基板与核心。布局是艺术想象。',
]
function texture(w, h, draw) {
  const a = document.createElement('canvas')
  a.width = w
  a.height = h
  draw(a.getContext('2d'), w, h)
  let t = new T.CanvasTexture(a)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 8
  return t
}
function poly(a, r = 0) {
  const path = new T.Shape(),
    v = a.map((x) => new V(...x))
  for (let i = 0; i < v.length; i++) {
    const b = v[i],
      s = v[(i + v.length - 1) % v.length],
      e = v[(i + 1) % v.length]
    let a = b.clone().lerp(s, Math.min(0.49, r / b.distanceTo(s))),
      c = b.clone().lerp(e, Math.min(0.49, r / b.distanceTo(e)))
    if (!i) path.moveTo(a.x, a.y)
    else path.lineTo(a.x, a.y)
    path.quadraticCurveTo(b.x, b.y, c.x, c.y)
  }
  path.closePath()
  return path
}
function rect(w, h, r, x = 0, y = 0) {
  return poly(
    [
      [-w / 2 + x, -h / 2 + y],
      [w / 2 + x, -h / 2 + y],
      [w / 2 + x, h / 2 + y],
      [-w / 2 + x, h / 2 + y],
    ],
    r,
  )
}
function oct(s, y = 46.4) {
  const f = s * 0.4142
  return poly(
    [
      [-f, y - s],
      [f, y - s],
      [s, y - f],
      [s, y + f],
      [f, y + s],
      [-f, y + s],
      [-s, y + f],
      [-s, y - f],
    ],
    s * 0.178,
  )
}
function disc(x, y, r) {
  let p = new T.Path()
  p.absarc(x, y, r, 0, tau, false)
  return p
}
function uv(g, w, h, dy = 0) {
  let a = g.attributes.position,
    b = g.attributes.uv
  for (let i = 0; i < a.count; i++) b.setXY(i, a.getX(i) / w + 0.5, (a.getY(i) - dy) / h + 0.5)
  return g
}
export function build(silk, master = false) {
  const root = new T.Group()
  const group = (p, n) => {
    let a = new T.Group()
    a.name = n
    p.add(a)
    return a
  }
  const nodes = names.map((n, i) =>
    group(
      root,
      [
        'Crown',
        'Lattice',
        'Optics',
        'Induction',
        'Mainboard',
        'Kirin',
        'Battery_IO',
        'Titanium',
        'Vapour',
        'OLED',
        'Ascend',
      ][i],
    ),
  )
  const [ring, back, lens, coil, pcb, kirin, battery, frame, heat, screen, npu] = nodes
  const sub = [],
    mats = {},
    hi = master ? 2 : 1
  const part = (p, n, vec, at = 0.12, end = 0.98) => {
    let a = group(p, n)
    sub.push({ obj: a, vec, at, end })
    return a
  }
  const metal = (n, c, m = 0.65, r = 0.3, t = {}) =>
    (mats[n] = new T.MeshStandardMaterial({ color: c, metalness: m, roughness: r, name: n, ...t }))
  const steel = metal('Titanium', 0xe6e3e0, 0.91, 0.19),
    nickel = metal('Nickel', 0x929098, 0.82, 0.28),
    ceramic = metal('Porcelain', 0xf6eee4, 0.36, 0.31),
    gold = metal('Gold', 0xf6be60, 0.82, 0.23),
    copper = metal('Copper', 0xdf864d, 0.72, 0.24),
    brass = metal('Brass', 0x915225, 0.71, 0.36)
  const black = metal('Gasket', 0x0a0b0e, 0.22, 0.42),
    graphite = metal('Graphite', 0x303139, 0.49, 0.48),
    rim = metal('Polished', 0x525459, 0.91, 0.16),
    glass = metal('Obsidian', 0x101218, 0.56, 0.126),
    dark = metal('Onyx', 0x15151a, 0.36, 0.32),
    board = metal('Soldermask', 0x16342e, 0.44, 0.38),
    blue = metal('Optical', 0x1e3755, 0.73, 0.112),
    violet = metal('Coating', 0x45356f, 0.62, 0.16)
  const red = metal('Spine', 0xbd1524, 0.51, 0.25),
    edge = metal('Ruby', 0xe62732, 0.65, 0.17),
    shadow = metal('Garnet', 0x720916, 0.57, 0.23),
    white = metal('Flash', 0xffe7c4, 0.28, 0.32, { emissive: 0x756147 }),
    orange = metal('Flex', 0xde6e1d, 0.5, 0.39)
  const tex = texture(1024, 2150, (c, w, h) => {
    let g = c.createLinearGradient(0, 0, w * 0.32, h)
    ;['#fff', '#cfcfcd', '#fff', '#bebebe', '#eee', '#acc0bf'].forEach((v, i) => g.addColorStop(i / 5, v))
    c.fillStyle = g
    c.fillRect(0, 0, w, h)
    for (let i = -550; i < h + 550; i += 11) {
      c.lineWidth = 4
      c.strokeStyle = '#1604088a'
      c.beginPath()
      c.moveTo(0, i)
      c.lineTo(w / 2, i - 452)
      c.lineTo(w, i)
      c.stroke()
      c.lineWidth = 3
      c.strokeStyle = '#ffff'
      c.beginPath()
      c.moveTo(0, i + 2)
      c.lineTo(w / 2, i - 450)
      c.lineTo(w, i + 2)
      c.stroke()
    }
  })
  const silkMat = metal('Grating', 0xea293b, 0.42, 0.316, { map: tex })
  const mesh = (p, n, g, m, x = 0, y = 0, z = 0) => {
    let a = new T.Mesh(g, m)
    a.name = n
    a.position.set(x, y, z)
    p.add(a)
    return a
  }
  const box = (p, n, w, h, d, m, x, y, z) => mesh(p, n, new T.BoxGeometry(w, h, d), m, x, y, z)
  const ext = (p, n, path, d, m, x = 0, y = 0, z = 0, b = 0.05, q = 6) => {
    b = Math.min(b, d * 0.46)
    let g = new T.ExtrudeGeometry(path, {
      depth: d - 2 * b,
      curveSegments: q * hi,
      bevelEnabled: b > 0,
      bevelThickness: b,
      bevelSize: b,
      bevelSegments: (b > 0.13 ? 3 : 1) * hi,
    })
    g.translate(0, 0, b - d / 2)
    return mesh(p, n, g, m, x, y, z)
  }
  const slab = (p, n, w, h, r, d, m, x, y, z, b = 0.05, q = 5) => {
    b = Math.min(d * 0.46, b)
    return ext(p, n, rect(w - 2 * b, h - 2 * b, r), d, m, x, y, z, b, q)
  }
  const drum = (p, n, r, d, m, x, y, z, s = 36) =>
    mesh(p, n, new T.CylinderGeometry(r, r, d, s * hi).rotateX(pi / 2), m, x, y, z)
  const donut = (p, n, r, t, m, x, y, z, q = 56) =>
    mesh(p, n, new T.TorusGeometry(r, t, 6 * hi, q * hi), m, x, y, z)
  const ink = (
    p,
    words,
    w,
    h,
    x,
    y,
    z,
    color = '#fffbf4',
    rot = 0,
    weight = 600,
    bg = '',
    spacing = 0,
  ) => {
    let t = texture(800, Math.max(48, Math.round((800 * h) / w)), (c, W, H) => {
      if (bg) {
        c.fillStyle = bg
        c.fillRect(0, 0, W, H)
      }
      c.fillStyle = color
      c.font = weight + ' ' + H * 0.9 + 'px Arial, "Microsoft YaHei"'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.letterSpacing = spacing + 'px'
      c.fillText(words, W / 2, H * 0.54, W * 0.98)
    })
    let a = mesh(
      p,
      'Etch ' + words,
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, name: 'Etch ' + words }),
      x,
      y,
      z,
    )
    a.rotation.z = rot
    return a
  }
  function screw(p, x, y, z, r = 0.89) {
    drum(p, 'Thread', r * 0.56, 1.3, graphite, x, y, z - 0.74, 12)
    drum(p, 'Screw', r, 0.23, nickel, x, y, z, 20)
    donut(p, 'Head bevel', r * 0.9, r * 0.09, steel, x, y, z + 0.104, 18)
    for (let i = 0; i < 2; i++)
      box(p, 'Cross drive', r * 1.27, 0.18, 0.025, black, x, y, z + 0.123).rotation.z = 0.4 + (i * pi) / 2
  }
  const strip = (p, n, points, z, d, m, h = 0.061) => {
    for (let i = 1; i < points.length; i++) {
      let [x, y] = points[i - 1],
        [X, Y] = points[i]
      box(p, n, Math.hypot(X - x, Y - y) + d * 0.23, d, h, m, (x + X) / 2, (y + Y) / 2, z).rotation.z =
        Math.atan2(Y - y, X - x)
    }
  }
  // Back glass and metal return, cut through for the optical carrier.
  const hole = oct(28.65)
  let shell = rect(77.3, 163, 12.2)
  shell.holes.push(hole)
  ext(back, 'Glazed base', shell, 0.66, ceramic, 0, 0, 3.43, 0.186, 12)
  let face = poly(
    [
      [-38.3, 70],
      [-38.3, -30],
      [-12.6, -56.1],
      [12.6, -56.1],
      [38.3, -30],
      [38.3, 70],
      [37.8, 74],
      [36, 77.4],
      [32, 80.2],
      [26, 81.2],
      [-26, 81.2],
      [-32, 80.2],
      [-36, 77.4],
      [-37.8, 74],
    ],
    3.9,
  )
  face.holes.push(oct(28.59))
  uv(ext(back, 'Climbing lattice', face, 0.34, silkMat, 0, 0, 3.906, 0.108, 9).geometry, 77, 163)
  let ridge = poly(
    [
      [-12.5, -56.08],
      [12.5, -56.08],
      [12.5, 14.5],
      [14.4, 20.25],
      [-14.4, 20.25],
      [-12.5, 14.5],
    ],
    1.88,
  )
  ext(back, 'Raised spine', ridge, 0.28, red, 0, 0, 4.155, 0.125)
  for (let x of [-12.64, 12.64])
    slab(back, 'Light line', 0.27, 69, 0.13, 0.12, edge, x, -19.6, 4.117, 0.04)
  ink(back, 'HARMONIA STUDIO', 46, 3.15, 0, -19.3, 4.32, '#f7e7de', pi * 0.5, 500, '', 6)
  ink(back, 'HARMONIA', 16.3, 3.55, 0, -68.6, 3.79, '#554f4e', pi * 0.5, 700, '', 3)
  const surround = (n, big, small, d, z, m, b = 0.07) => {
    const a = oct(big)
    a.holes.push(oct(small))
    return ext(ring, n, a, d, m, 0, 0, z, b, 9)
  }
  surround('Seat', 28.18, 26.8, 1.11, 3.69, shadow, 0.11)
  surround('Star bevel', 29.7, 27.1, 0.91, 4.57, red, 0.27)
  surround('Milled step', 29, 26.38, 2.43, 5.98, edge, 0.28)
  surround('Ruby rim', 28.47, 26.17, 1.38, 7.19, red, 0.39)
  surround('Diamond cut', 27.73, 26.57, 0.31, 7.921, edge, 0.124)
  surround('Fine cut', 27.05, 26.54, 0.15, 8.039, steel, 0.058)
  surround('Seal', 26.47, 25.75, 0.36, 7.925, black, 0.08)
  const windows = [
    [0, 64.54, 4.25],
    [-19.18, 46.4, 6.34],
    [19.18, 46.4, 6.45],
  ]
  let iris = oct(26.05)
  for (const [x, y, r] of windows) iris.holes.push(disc(x, y, r))
  ext(ring, 'Camera mask', iris, 0.4, glass, 0, 0, 7.81, 0.075, 10)
  ink(ring, 'OPTICS', 10.9, 2.35, 0, 46.4, 8.032, '#e7e3de', pi / 2, 600, '', 3)
  for (const x of [-9.52, 9.52]) {
    drum(ring, 'IR', 1.27, 0.085, black, x, 64.54, 8.01)
    drum(ring, 'IR lens', 0.8, 0.09, blue, x, 64.54, 8.02)
  }
  for (let i = 0; i < 2; i++)
    drum(ring, 'Microphone', 0.55, 0.1, black, -13.8 + 2.5 * i, 57.64 - i * 1.63, 8.01, 19)
  slab(ring, 'Flash rim', 2.9, 6.39, 1.36, 0.1, nickel, 0, 27, 8.018, 0.04)
  slab(ring, 'Diffuser', 2.37, 5.85, 1.17, 0.105, white, 0, 27, 8.069, 0.05)
  for (let y of [25.68, 28.25]) drum(ring, 'Emitter', 0.916, 0.12, ceramic, 0, y, 8.12, 25)
  for (let i = 0; i < 3; i++) {
    const [x, y, r] = windows[i],
      barrel = part(lens, 'Camera ' + i, [i === 1 ? -5 : i === 2 ? 5 : 0, i === 0 ? 6 : 0, 0])
    let b = i === 2 ? 17 : r * 2 + 3
    slab(barrel, 'Optical base', b, b, 1.2, 3.46, rim, x, y, 0.27, 0.22)
    slab(barrel, 'Suspension', b - 0.51, b - 0.51, 1.5, 1.06, black, x, y, 2.43, 0.14)
    for (let t of [-1, 1])
      for (let u of [-1, 1])
        drum(
          barrel,
          'OIS contact',
          0.41,
          0.31,
          gold,
          x + t * (b / 2 - 1.45),
          y + u * (b / 2 - 1.45),
          3.03,
          12,
        )
    drum(barrel, 'Barrel', r + 0.06, 4.29, black, x, y, 5.06)
    for (let j = 0; j < 5; j++)
      donut(barrel, 'Rib', r + 0.042, 0.117, j === 1 ? nickel : rim, x, y, 3.4 + j * 0.73)
    drum(barrel, 'Retainer', r - 0.212, 0.45, graphite, x, y, 7.085)
    donut(barrel, 'Sapphire ring', r * 0.9, 0.194, nickel, x, y, 7.37)
    let top = part(barrel, 'Lens group ' + i, [0, 0, 8 + i * 1.4], 0.39, 1)
    const core = part(barrel, 'Floating lens ' + i, [0, 0, 4 + i * 0.7], 0.39, 1)
    for (let j = 0; j < 3; j++)
      donut(
        core,
        'Optical collar',
        r * (0.76 - 0.035 * j),
        0.136,
        j === 1 ? gold : rim,
        x,
        y,
        7.2 + j * 0.112,
      )
    drum(core, 'Elements', r * 0.708, 0.18, violet, x, y, 7.28)
    drum(core, 'Elements II', r * 0.611, 0.162, blue, x, y, 7.411)
    drum(barrel, 'Stop', r * 0.58, 0.135, black, x, y, 7.39)
    drum(barrel, 'Stop II', r * 0.4, 0.139, violet, x, y, 7.4)
    drum(top, 'Lens stack', r * 0.83, 0.468, black, x, y, 7.416)
    for (let j = 1; j < 5; j++)
      donut(top, 'AR layer', r * (0.85 - 0.113 * j), 0.127, j % 2 ? violet : blue, x, y, 7.66 + j * 0.038)
    let a = mesh(
      top,
      'Aspheric glass',
      new T.SphereGeometry(r * 0.61, 36 * hi, 14 * hi),
      blue,
      x,
      y,
      7.81,
    )
    a.scale.z = 0.109
    drum(top, 'Iris', r * 0.419, 0.051, black, x, y, 8.145)
    donut(top, 'Coating', r * 0.39, 0.081, violet, x, y, 8.205)
    drum(top, 'Inner glass', r * 0.196, 0.065, glass, x, y, 8.188)
    let l = mesh(
      top,
      'Reflection',
      new T.SphereGeometry(r * 0.139, 14, 8),
      metal('Flare' + i, 0x98d6ff, 0.47, 0.15, { emissive: 0x3677d0 }),
      x - r * 0.235,
      y + r * 0.252,
      8.24,
    )
    l.scale.set(1, 0.46, 0.046)
    l.rotation.z = 0.83
    drum(top, 'Glint', r * 0.056, 0.08, white, x + r * 0.193, y - r * 0.18, 8.24, 16)
    if (i === 2) {
      slab(barrel, 'Periscope', 14.5, 17, 1.28, 4.02, nickel, x, 29.52, 0.69, 0.27)
      slab(barrel, 'Folded light tunnel', 11.99, 14.8, 1.25, 0.39, black, x, 29.7, 2.77)
      for (let j = 0; j < 5; j++)
        drum(barrel, 'Relay optic', 2.56, 1.39, j % 2 ? rim : blue, x, 24.2 + j * 2.52, 1.19).rotation.x =
          Math.PI / 2
      for (let q of [-1, 1])
        strip(
          barrel,
          'Slide',
          [
            [x + q * 4.94, 23],
            [x + q * 4.94, 37],
          ],
          3.07,
          0.54,
          steel,
          0.48,
        )
    }
  }
  // Split board. The optic footprints are genuine through cuts.
  const profile = [
    [-35, 70],
    [-30, 78],
    [24, 78],
    [34, 73],
    [35, 49],
    [32, 42],
    [32, 14],
    [16, 14],
    [13, 10],
    [-14, 10],
    [-18, 14],
    [-35, 14],
  ]
  const interposer = part(pcb, 'Lower PCB', [3, -2, -6])
  for (let k = 0; k < 2; k++) {
    let a = poly(profile, 2)
    for (let [x, y, w, h] of [
      [0, 64.54, 13.5, 13.5],
      [-19.18, 46.4, 17.1, 17.1],
      [19.18, 38.16, 18.2, 34.4],
    ])
      a.holes.push(rect(w, h, 1, x, y))
    ext(
      k ? interposer : pcb,
      'PCB ' + (k ? 'B' : 'A'),
      a,
      0.58,
      k ? graphite : board,
      0,
      0,
      -0.12 - k * 1.05,
      0.045,
      4,
    )
  }
  // Repeated small passive components, contact blocks and fine gold traces.
  function chip(p, x, y, w, h, z, style = 0) {
    slab(p, 'IC carrier', w, h, 0.42, 0.56, style ? rim : black, x, y, z, 0.086, 3)
    slab(p, 'IC package', w - 0.48, h - 0.48, 0.32, 0.24, style ? nickel : dark, x, y, z + 0.39, 0.052, 3)
    let cols = Math.floor(w / 0.88)
    for (let side of [-1, 1])
      for (let i = 0; i < cols; i++)
        box(
          p,
          'Solder',
          0.36,
          0.75,
          0.15,
          side < 0 ? steel : gold,
          x + (i - (cols - 1) / 2) * 0.82,
          y + (side * h) / 2,
          z - 0.128,
        )
    drum(
      p,
      'Pin 1',
      0.27,
      0.054,
      style ? black : nickel,
      x - w / 2 + 0.86,
      y + h / 2 - 0.87,
      z + 0.523,
      10,
    )
  }
  function bank(p, x, y, n, z, vert = 0) {
    for (let i = 0; i < n; i++) {
      let X = x + i * (vert ? 0 : 1.13),
        Y = y + i * (vert ? 1.13 : 0)
      box(
        p,
        'Ceramic SMD',
        vert ? 1.43 : 0.68,
        vert ? 0.68 : 1.43,
        0.41,
        [ceramic, brass, black, rim][i % 4],
        X,
        Y,
        z,
      )
      for (let d of [-0.71, 0.71])
        box(
          p,
          'Solder cap',
          vert ? 0.4 : 0.68,
          vert ? 0.68 : 0.36,
          0.429,
          i % 3 ? nickel : gold,
          X + (vert ? d : 0),
          Y + (vert ? 0 : d),
          z,
        )
    }
  }
  for (let r = 0; r < 8; r++)
    strip(
      pcb,
      'Bus',
      [
        [6 + r * 0.4, 25],
        [6 + r * 0.4, 45 + r * 0.35],
        [-6 + r * 0.4, 57 + r * 0.35],
        [-6 + r * 0.4, 55],
      ],
      0.21,
      0.18,
      r % 3 ? brass : gold,
    )
  for (let r = 0; r < 9; r++)
    strip(
      pcb,
      'Bus',
      [
        [-32, 17 + r * 0.465],
        [-26 + r * 0.3, 17 + r * 0.465],
        [-20 + r * 0.3, 23 + r * 0.465],
        [-12, 23 + r * 0.465],
      ],
      0.21,
      0.155,
      gold,
    )
  for (let a of [
    [-21, 64, 16, 9, 1],
    [20, 65, 18, 11, 1],
    [0, 43, 10, 13, 0],
    [-20, 31, 15, 8, 0],
    [21, 17.85, 12, 5, 0],
    [0.4, 75, 12, 4, 0],
  ])
    chip(pcb, ...a.slice(0, 4), 0.61, a[4])
  for (let a of [
    [-29, 71, 15],
    [-27, 57.4, 14],
    [-31.8, 28, 34, 1],
    [-7, 34, 13],
    [8, 58, 19],
    [30.47, 21.4, 38, 1],
    [-30, 25, 11],
    [-8, 28.2, 15],
    [-8, 12, 15],
    [11.05, 73, 14],
    [-7.65, 37, 15, 1],
  ])
    bank(pcb, ...a.slice(0, 3), 0.5, a[3])
  for (let i = 0; i < 6; i++)
    screw(
      pcb,
      ...[
        [-29, 74],
        [-32, 16],
        [29.67, 72],
        [30.2, 16],
        [-9, 65],
        [9, 65],
      ][i],
      0.5,
      1.23,
    )
  const shield = part(pcb, 'Shield cans', [0, 0, 6])
  for (let [x, y, w, h] of [
    [-21, 64, 17.4, 10.7],
    [20, 65, 19, 12.4],
    [-20, 31, 16.3, 9.4],
  ]) {
    slab(shield, 'EMI', w, h, 1, 0.35, steel, x, y, 1.42, 0.14)
    slab(shield, 'Satin panel', w - 1, h - 1, 0.75, 0.111, nickel, x, y, 1.642, 0.045)
    for (let i = 0; i < 4; i++)
      drum(shield, 'Via', 0.34, 0.03, graphite, x - w / 2 + 1.63 + i * 1.3, y + h / 2 - 1.83, 1.712, 12)
  }
  for (let a of [
    [-22, 65, 16, 8],
    [17, 66, 12, 10],
    [-2, 41, 9, 11],
    [-21, 29, 17, 9],
    [0, 20, 15, 8],
  ]) {
    box(interposer, 'Reverse BGA', a[2], a[3], 0.38, black, a[0], a[1], -1.67)
    for (let i = -4; i <= 4; i++)
      box(interposer, 'Data line', 0.18, 3, 0.12, gold, a[0] + i * 0.79, a[1] + a[3] / 2, -1.68)
  }
  function processor(p, x, y, z, scale, cloud) {
    let die = part(
      p,
      cloud ? 'Ascend heat spreader' : 'Kirin lid',
      cloud ? [-22, 7, 32] : [-4.6, 1.7, 7.4],
      0.44,
      1,
    )
    let base = group(p, 'Substrate')
    let u = cloud ? 70 : 14
    for (let m of [die, base]) {
      m.scale.setScalar(scale)
      m.position.set(x, y, z)
    }
    slab(base, 'Laminate', u, u, 0.85, 0.58, board, 0, 0, 0, 0.1)
    slab(base, 'BGA', u - 0.65, u - 0.65, 0.6, 0.16, black, 0, 0, -0.35, 0.04)
    const count = cloud ? 24 : 14
    for (let j = 0; j < count; j++)
      for (let i = 0; i < count; i++) {
        if (i > count * 0.27 && i < count * 0.73 && j > count * 0.27 && j < count * 0.73) continue
        let size = (u - 1) / (count + 1)
        drum(
          base,
          'BGA ball',
          size * 0.297,
          0.11,
          gold,
          (i - (count - 1) / 2) * size,
          (j - (count - 1) / 2) * size,
          -0.47,
          8,
        )
      }
    for (let j = 0; j < 4; j++) {
      let s = group(base, 'Carrier ' + j)
      s.rotation.z = pi * 0.5 * j
      for (let i = 0; i < 17; i++) {
        let x = ((i - 8) * u) / 19
        box(s, 'Fan out', u * 0.013, u * 0.09, 0.06, i % 3 ? gold : copper, x, u * 0.437, 0.335)
        if (cloud) box(s, 'Controller', 2.68, 2.75, 0.73, i % 2 ? rim : ceramic, x, u * 0.417, 0.625)
      }
    }
    slab(base, 'Interposer', u * 0.79, u * 0.79, 0.38, 0.27, dark, 0, 0, 0.461, 0.067)
    for (let dir of [-1, 1]) {
      box(
        base,
        'Compute die',
        u * 0.305,
        u * 0.54,
        0.216,
        dir < 0 ? blue : violet,
        u * 0.16 * dir,
        0,
        0.674,
      )
      for (let k = 0; k < 6; k++)
        for (let t = 0; t < 10; t++)
          box(
            base,
            'Cell',
            u * 0.041,
            u * 0.044,
            0.048,
            (t * 5 + k) % 7 === 0 ? gold : (t + k) % 3 ? rim : blue,
            u * (dir * 0.16 + (k - 2.5) * 0.048),
            u * (t - 4.5) * 0.052,
            0.813,
          )
    }
    slab(die, 'Bevel', u * 0.77, u * 0.77, 0.76, 0.55, cloud ? steel : rim, 0, 0, 1.18, 0.19)
    slab(
      die,
      'Polished package',
      u * 0.723,
      u * 0.723,
      0.52,
      0.32,
      cloud ? nickel : black,
      0,
      0,
      1.54,
      0.15,
    )
    ink(die, cloud ? 'CLOUD' : 'CORE', u * 0.5, u * 0.124, 0, 0.041 * u, 1.718, '#fff1d9', 0, 600, '', 3)
    ink(
      die,
      cloud ? '1214' : '12 PRO',
      u * 0.358,
      u * 0.061,
      0,
      -u * 0.082,
      1.719,
      '#ebc489',
      0,
      500,
      '',
      6,
    )
    if (cloud) {
      for (let d of [-1, 1])
        for (let f of [-1, 1]) {
          drum(base, 'Mount', 1.78, 0.63, gold, d * 32, f * 32, 0.18)
          drum(base, 'Mount core', 1.2, 0.67, black, d * 32, f * 32, 0.19)
        }
      for (let d of [-1, 1])
        for (let i = 0; i < 6; i++) {
          let x = (i - 2.5) * 8.05,
            y = d * 22.65
          slab(base, 'Memory stack', 6.54, 5.63, 0.44, 0.51, rim, x, y, 0.8, 0.132)
          box(base, 'Memory window', 5.71, 4.72, 0.092, i % 2 ? blue : violet, x, y, 1.1)
          for (let j = 0; j < 3; j++)
            box(base, 'Memory bus', 0.18, 3.8, 0.048, copper, x + (j - 1) * 1.7, y, 1.158)
        }
      for (let d of [-1, 1])
        for (let i = 0; i < 12; i++)
          box(die, 'Mark', 2.26, 0.3, 0.035, gold, (i - 5.5) * 2.97, d * 20.4, 1.729)
    }
  }
  processor(kirin, 0, 20.5, 0.8, 1, false)
  processor(npu, 0, 0, 0, 1, true)
  // Induction loop, ferrite sheet and cable
  drum(coil, 'Ferrite', 26.55, 0.2, black, 0, -23, 2.39, 80)
  drum(coil, 'Insulator', 25.92, 0.1, graphite, 0, -23, 2.54, 80)
  for (let i = 0; i < 17; i++)
    donut(coil, 'Copper winding', 13.66 + i * 0.675, 0.3, i % 4 === 2 ? brass : copper, 0, -23, 2.82, 80)
  drum(coil, 'Coil cover', 12.65, 0.14, dark, 0, -23, 2.65)
  ink(coil, 'HARMONIA', 11, 1.68, 0, -23, 2.738, '#a7a6aa')
  strip(
    coil,
    'Winding cable',
    [
      [1, 3],
      [1, 6],
      [8, 13],
      [8, 16],
    ],
    2.57,
    3.26,
    orange,
    0.119,
  )
  for (let i = -1; i < 2; i++)
    strip(
      coil,
      'Winding contact',
      [
        [1 + i * 0.62, 2],
        [1 + i * 0.62, 6],
        [8 + i * 0.62, 13],
        [8 + i * 0.62, 16],
      ],
      2.66,
      0.263,
      gold,
    )
  // Battery pouch, flex and daughterboard
  slab(battery, 'Cell seam', 63, 68.75, 3.03, 3.83, nickel, -1, -25.78, -0.074, 0.45)
  slab(battery, 'Pouch', 62.51, 68.2, 3.04, 3.87, graphite, -1, -25.78, -0.06, 0.77)
  slab(battery, 'Insulation', 59.86, 65.2, 2.24, 0.098, dark, -1, -25.78, 1.904, 0.029)
  ink(battery, 'HARMONIA', 22, 3.77, -8, -9, 1.996, '#dddde1')
  ink(battery, 'Li-ion Polymer Battery', 27, 2.59, -6, -14, 1.996, '#999ba2')
  ink(battery, '6800', 20, 6.59, -10, -34, 1.998, '#cacae0')
  ink(battery, 'mAh', 8, 2.86, 5, -35, 1.998, '#95959c')
  for (let i = 0; i < 9; i++)
    box(battery, 'Emboss', i % 2 ? 22 : 25, 0.17, 0.049, nickel, -8, -43 - i * 0.95, 1.965)
  let tail = part(battery, 'Daughterboard', [0, -6, 3])
  slab(tail, 'I-O board', 63, 14.55, 3, 0.64, board, -0.5, -69, -1.19)
  chip(tail, 11, -71, 5, 5, -0.56)
  bank(tail, -9, -65.1, 11, -0.62)
  for (let x of [-12.5, 13.75, 30]) screw(tail, x, -65, 0.13)
  slab(tail, 'Speaker cavity', 16.8, 13.44, 2.26, 3.55, black, 22.85, -69.44, 0.382, 0.44)
  slab(tail, 'Audio membrane', 13.32, 8.5, 2.38, 0.396, rim, 22.85, -69.7, 2.159, 0.165)
  for (let i = 0; i < 7; i++)
    slab(tail, 'Baffle slot', 0.88, 5.1, 0.38, 0.14, black, 18.27 + i * 1.5, -69.7, 2.442)
  drum(tail, 'LRA', 6.42, 3.15, steel, -23.67, -69.63, 0.27)
  drum(tail, 'Mass', 5.71, 0.4, graphite, -23.67, -69.63, 1.93)
  donut(tail, 'Mass ring', 4.39, 0.24, gold, -23.67, -69.63, 2.22)
  for (let i = 0; i < 6; i++)
    drum(
      tail,
      'Winding',
      0.68,
      0.14,
      copper,
      -23.67 + 3 * Math.cos((i * pi) / 3),
      -69.63 + 3 * Math.sin((i * pi) / 3),
      2.18,
      14,
    )
  slab(tail, 'USB enclosure', 11.67, 7.25, 1.25, 3, steel, 0, -74.05, 0.83, 0.344)
  for (let s of [-1, 1]) {
    let path = [
      [s * 12, 11],
      [s * 12, 7],
      [s * 27, -8],
      [s * 27, -54],
      [s * 16, -65],
      [s * 9, -65],
    ]
    strip(battery, 'FPC', path, 2.055, 4.15, s < 0 ? orange : black, 0.117)
    for (let j = -2; j <= 2; j++)
      strip(
        battery,
        'Flex trace',
        path.map(([x, y]) => [x + 0.575 * j, y]),
        2.142,
        0.154,
        s < 0 ? gold : brass,
      )
    box(battery, 'Connector', 6.2, 2.83, 0.42, black, s * 12, 11, 2.144)
    for (let i = 0; i < 8; i++)
      box(battery, 'Pin', 0.4, 1.99, 0.27, gold, s * 12 - 2.28 + i * 0.64, 11, 2.33)
  }
  // A hollow, bevelled unibody with internal rails and bosses.
  const border = rect(77.78, 163.58, 12.9)
  border.holes.push(rect(74.3, 159.4, 10.9))
  ext(frame, 'Outer frame', border, 6.97, steel, 0, 0, 0, 0.45, 11)
  const rail = rect(74.4, 159.65, 10.75)
  rail.holes.push(rect(69.5, 153.3, 8.3))
  ext(frame, 'Inner rail', rail, 2.17, nickel, 0, 0, -1.28, 0.14, 9)
  const bed = rect(72.6, 154.9, 8.8)
  for (let [x, y, w, h] of [
    [0, -25, 56, 61],
    [0, 41, 60, 52],
    [2, -68, 23, 9],
  ])
    bed.holes.push(rect(w, h, 3, x, y))
  ext(frame, 'Skeleton', bed, 0.35, graphite, 0, 0, -2.234, 0.1)
  for (let x of [-35.86, 35.86])
    for (let y of [-69, -42, -14, 8, 34, 61]) {
      drum(frame, 'Boss', 1.24, 3.48, nickel, x, y, 0.36, 18)
      drum(frame, 'Bore', 0.76, 0.067, black, x, y, 2.13, 16)
      donut(frame, 'Rivet', 1.09, 0.11, gold, x, y, 2.145, 20)
    }
  for (let side of [-1, 1]) {
    for (let y of [-56.2, 12, 59.7])
      box(frame, 'Antenna break', 1.984, 0.95, 6.3, rim, side * 38.39, y, 0)
    for (let y of [-82.25, 82.25])
      box(frame, 'Insulating gap', 0.95, 1.14, 6.13, graphite, side * 16.5, y * 0.993, 0)
  }
  for (let [y, h] of [
    [22, 12.27],
    [47, 18.6],
  ]) {
    slab(frame, 'Key recess', 3.07, h + 0.85, 1.39, 0.31, black, -39.345, y, 0, 0.134).rotation.y =
      -pi / 2
    slab(frame, 'Key cap', 2.56, h, 1.23, 0.744, y === 22 ? red : steel, -39.64, y, 0, 0.276).rotation.y =
      -pi / 2
  }
  function slot(x, w, h, m, dy = 0) {
    slab(frame, 'Port', w, h, h * 0.452, 0.129, m, x, -82.252 - dy, 0.1, 0.042).rotation.x = pi / 2
  }
  slot(0, 10.52, 3.41, nickel)
  slot(0, 9.47, 2.93, black, 0.057)
  slot(0, 7.1, 0.66, steel, 0.13)
  slot(-17, 14, 2.55, rim)
  slot(-17, 13.5, 2.18, steel, 0.081)
  slot(-12.34, 0.82, 0.82, black, 0.155)
  slot(-6.7, 1.13, 1.13, black)
  for (let i = 0; i < 7; i++) slot(9.33 + i * 2.11, 1.42, 1.42, black)
  for (let i = 0; i < 5; i++)
    drum(frame, 'Top vent', 0.633, 0.12, dark, -22 + i * 1.98, 82.25, 0.33, 16).rotation.x = pi / 2
  // Reverse face: graphite, etched vapour chamber and display stack.
  const plate = [
    [-31, 67],
    [-17, 75],
    [26, 75],
    [33, 67],
    [33, 27],
    [26, 20],
    [26, -50],
    [13, -66],
    [-22, -66],
    [-28, -57],
    [-28, 8],
    [-32, 13],
  ]
  ext(heat, 'Vapour chamber', poly(plate, 4.7), 0.33, copper, 0, 0, -2.63, 0.12)
  for (let q of [-1, 1])
    for (let j = 0; j < 8; j++) {
      let a = 5 + j * 2.46
      strip(
        heat,
        'Capillary',
        [
          [a * q, 63 - j * 0.35],
          [a * q, 31],
          [q * (a - 3), 21],
          [q * (a - 3), -44],
          [q * (a - 4), -55 + j * 0.4],
        ],
        -2.431,
        0.57,
        j % 3 ? brass : gold,
        0.06,
      )
    }
  slab(heat, 'Thermal bridge', 23, 20, 3, 0.16, nickel, 0, 22, -2.39)
  const foils = part(heat, 'Graphene', [0, 0.25, -6])
  slab(foils, 'Graphite foil', 65, 146, 8.5, 0.127, graphite, 0, 0, -2.87)
  for (let i = -3; i <= 3; i++) box(foils, 'Film seam', 0.25, 117, 0.06, rim, i * 7.5, -2, -2.973)
  const panel = part(screen, 'Tandem OLED', [0, 0, -5])
  slab(screen, 'OLED backplate', 76, 161.95, 12, 0.344, graphite, 0, 0, -3.162, 0.121, 10)
  slab(screen, 'EMI sheet', 70, 153, 9, 0.085, rim, 0, 0, -2.976, 0.038, 10)
  strip(
    screen,
    'Display flex',
    [
      [14, -73],
      [14, -53],
      [2, -41],
      [2, -18],
    ],
    -2.86,
    10,
    orange,
    0.084,
  )
  for (let j = 0; j < 7; j++)
    strip(
      screen,
      'Data',
      [
        [11 + j, -73],
        [11 + j, -53],
        [-1 + j, -41],
        [-1 + j, -18],
      ],
      -2.794,
      0.24,
      gold,
      0.035,
    )
  slab(panel, 'Glass bevel', 77.47, 162.88, 12, 0.738, black, 0, 0, -3.824, 0.301, 13)
  const displayMap = texture(800, 1710, (c, w, h) => {
    c.fillStyle = '#10070f'
    c.fillRect(0, 0, w, h)
    if (silk?.naturalWidth) c.drawImage(silk, 0, 0, w, h)
    c.textAlign = 'center'
    c.fillStyle = 'white'
    c.font = '154px "Segoe UI Light",Arial'
    c.fillText('12:14', 400, 328)
    c.font = '34px "Microsoft YaHei"'
    c.fillText('12月14日   星期一', 400, 409)
    c.fillStyle = '#ffffffc4'
    c.font = '25px Arial'
    c.fillText('H A R M O N Y O S', 400, 1575)
    c.fillStyle = 'white'
    c.beginPath()
    c.roundRect(295, 1654, 210, 8, 4)
    c.fill()
  })
  const front = mesh(
    panel,
    'Lockscreen',
    uv(new T.ShapeGeometry(rect(74.72, 159.62, 11.1), 16), 74.72, 159.62),
    new T.MeshBasicMaterial({ map: displayMap, name: 'OLED' }),
    0,
    0,
    -4.203,
  )
  front.rotation.y = pi
  for (let x of [-5.1, 0, 5.1]) {
    drum(panel, 'Front camera', 1.99, 0.058, black, x, 73, -4.217, 28)
    drum(panel, 'Glass cover', 1.41, 0.07, glass, x, 73, -4.234, 24)
    drum(panel, 'Spot', 0.59, 0.079, blue, x, 73, -4.244, 18)
  }
  // Microvia fields and tracks on the carrier
  for (const [x, y, w, h] of [
    [-16, 72, 7, 4],
    [1, 50, 8, 5],
    [-28, 18, 9, 4],
    [13, 52, 6, 4],
    [-14, 38, 5, 3],
  ]) {
    for (let i = 0; i < w; i++)
      for (let j = 0; j < h; j++)
        if (i + j !== 2) drum(pcb, 'Microvia', 0.16, 0.04, gold, x + i * 0.62, y + j * 0.6, 0.23, 7)
  }
  for (let side of [-1, 1])
    for (let k = 0; k < 7; k++) {
      strip(
        heat,
        'Sinter path',
        [
          [27 * side, 64 - k * 1.23],
          [22 * side, 69 - k * 1.23],
          [0, 69 - k * 1.23],
        ],
        -2.424,
        0.43,
        k % 2 ? brass : gold,
      )
      for (let i = 0; i < 11; i++)
        drum(heat, 'Wick', 0.38, 0.061, brass, side * (6 + i * 1.31), -48 - k * 1.55, -2.425, 8)
    }
  // Per-pivot material batching keeps each breakdown step independently addressable.
  const inventory = { parts: 0, draws: 0, faces: 0 }
  root.traverse((o) => {
    if (o.isMesh) inventory.parts++
  })
  if (!master) {
    let groups = []
    root.traverse((o) => {
      if (o.isGroup) groups.push(o)
    })
    for (let p of groups) {
      let sets = new Map()
      for (let a of p.children.filter((o) => o.isMesh)) {
        let g = a.geometry
        if (a.material.transparent) continue
        if (g.index) {
          let old = g
          g = g.toNonIndexed()
          old.dispose()
        }
        a.updateMatrix()
        g.applyMatrix4(a.matrix)
        if (!sets.has(a.material)) sets.set(a.material, [])
        sets.get(a.material).push(g)
        p.remove(a)
      }
      for (let [m, list] of sets) {
        let g = mergeGeometries(list)
        for (let f of list) f.dispose()
        mesh(p, m.name, g, m)
      }
    }
  }
  root.traverse((a) => {
    if (a.isMesh) {
      inventory.draws++
      inventory.faces += (a.geometry.index?.count || a.geometry.attributes.position.count) / 3
    }
  })
  function finish(i) {
    for (let [m, colors] of [
      [red, [0xbd1226, 0xf6efe5, 0x27282e]],
      [edge, [0xec3542, 0xfbf6ef, 0x606269]],
      [shadow, [0x74091a, 0xb8b1a3, 0x11151a]],
      [silkMat, [0xdb2436, 0xf5f3ec, 0x39393e]],
      [ceramic, [0xf6eee4, 0xd7d3cf, 0xa7a8ac]],
    ])
      m.color.setHex(colors[i])
    const badge = back.children.find((x) => x.name.includes('HARMONIA STUDIO'))
    if (badge) badge.material.color.setHex(i === 1 ? 0x625c57 : 0xffffff)
  }
  return { root, nodes, sub, mats, inventory, finish, front }
}
