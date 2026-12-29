import * as T from 'three'
import { build } from './atelier.js'
const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
const smooth = (x) => ((x = clamp(x, 0, 1)), x * x * (3 - 2 * x))
const steps = [
  // first lift, landing, slide, height, depth, bank
  [0, 0.32, -77, 18, 181, 0.09],
  [0.12, 0.54, -60, 0, 138, 0.052],
  [0.23, 0.62, -42, 8, 91, 0.036],
  [0.28, 0.69, -42, -6, 91, 0.036],
  [0.37, 0.77, -16, 2, 42, 0.013],
  [0.48, 0.88, -15, 2, 63, -0.09],
  [0.39, 0.8, -16, -5, 42, 0.013],
  [0.51, 0.9, 6, 0, -12, 0],
  [0.59, 0.97, 26, 0, -73, -0.066],
  [0.66, 1, 52, 0, -139, -0.104],
]
export function pose(model, p, solo = -1, detail = 0) {
  const { nodes, sub } = model
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i]
    a.visible = solo < 0 ? i !== 10 && (p > 0.00001 || [0, 1, 2, 7, 9].includes(i)) : solo === i
    a.position.set(0, 0, 0)
    a.rotation.set(0, 0, 0)
    if (solo >= 0 || i === 10) continue
    let [start, end, x, y, z, angle] = steps[i],
      v = smooth((p - start) / (end - start))
    a.position.set(x * v, y * v + (i === 0 || i === 2 ? 6 : 0) * Math.sin(v * Math.PI), z * v)
    a.rotation.y = angle * v
    if (i === 9) a.rotation.y += Math.PI * smooth((p - 0.88) / 0.12)
  }
  for (const s of sub) {
    if (!s.base) s.base = s.obj.position.clone()
    const t = solo < 0 ? p : detail
    const f = smooth((t - s.at) / (s.end - s.at)) * (solo < 0 && s.obj.name === 'Kirin lid' ? 0.265 : 1)
    s.obj.position.copy(s.base).addScaledVector(new T.Vector3(...s.vec), f)
  }
}
function softbox(renderer) {
  const w = 512,
    h = 256,
    data = new Float32Array(w * h * 4)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let u = x / w,
        v = y / h
      const band = (x, y, s, t, k = 8) =>
        Math.exp(-(Math.abs((u - x) / s) ** k + Math.abs((v - y) / t) ** k))
      const side =
        band(0.134, 0.6, 0.031, 0.27) + band(0.52, 0.5, 0.026, 0.32) + band(0.911, 0.53, 0.018, 0.38)
      let a =
        0.051 +
        0.135 * v +
        side * 3.84 +
        band(0.695, 0.773, 0.151, 0.113) * 2.63 +
        band(0.317, 0.41, 0.044, 0.36) * 1.74 +
        band(0.81, 0.42, 0.031, 0.26) * 0.81 +
        band(0.49, 0.306, 0.093, 0.018) * 2.15 +
        band(0.77, 0.129, 0.18, 0.052) * 0.69 +
        band(0.1, 0.784, 0.112, 0.066) * 3.8 +
        band(0.346, 0.756, 0.17, 0.071) * 1.09 +
        band(0.938, 0.837, 0.093, 0.087) * 2.36
      let i = (w * y + x) * 4
      data[i] = a * 1.035
      data[i + 1] = a
      data[i + 2] = a * (v > 0.48 ? 0.976 : 1.095)
      data[i + 3] = 1
    }
  const src = new T.DataTexture(data, w, h, T.RGBAFormat, T.FloatType)
  src.mapping = T.EquirectangularReflectionMapping
  src.needsUpdate = true
  const g = new T.PMREMGenerator(renderer),
    out = g.fromEquirectangular(src)
  src.dispose()
  g.dispose()
  return out
}
export function rig(canvas, art, master = false) {
  const start = performance.now()
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: false,
    powerPreference: 'low-power',
  })
  if (!gl) throw Error('WebGL 2 unavailable')
  const r = new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
  r.setClearColor(0, 0)
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-70, 70, 90, -90, 0.01, 2400)
  camera.position.z = 970
  const env = softbox(r)
  scene.environment = env.texture
  scene.environmentIntensity = 1
  const lamp = (x, y, z, k, c) => {
    let l = new T.DirectionalLight(c, k)
    l.position.set(x, y, z)
    scene.add(l)
  }
  lamp(-3, 4, 5, 1.65, 0xfff8ef)
  lamp(4, 1, -4, 2.1, 0xd4e5ff)
  lamp(1, -4, 1, 0.59, 0xffeeee)
  scene.add(new T.HemisphereLight(0xf5f8ff, 0xdfdbe1, 0.89))
  const g = new T.Group()
  scene.add(g)
  const asset = build(art, master)
  g.add(asset.root)
  // A finite reflected strip-box in view space. Material response changes with the angle.
  for (let m of Object.values(asset.mats)) {
    const [reflection, falloff, polish] = {
      Spine: [0.28, 0.52, 0.77],
      Grating: [0.19, 0.47, 0.79],
      Ruby: [0.45, 0.34, 0.65],
      Obsidian: [0.112, 0.11, 0.52],
      Titanium: [0.39, 0.53, 0.88],
      Nickel: [0.32, 0.51, 0.68],
      Porcelain: [0.2, 0.22, 0.82],
      Copper: [0.3, 0.6, 0.59],
      Optical: [0.18, 0.37, 0.64],
      Polished: [0.3, 0.65, 0.73],
    }[m.name] || [0.085, 0.3, 0.87]
    m.onBeforeCompile = (shader) => {
      shader.uniforms.haLobe = { value: new T.Vector3(reflection, falloff, polish) }
      shader.fragmentShader =
        'uniform vec3 haLobe;\n' +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
     vec2 pp = -vViewPosition.xy;
     vec2 dir = reflect(vec3(0.,0.,-1.),normal).xy;
     float ax = (pp.x*.87 + pp.y*.55)*.014 + dir.x*.44 + dir.y*.5;
     float az = (pp.y-pp.x*.35)*.009+dir.y*.19-dir.x*.13;
     float l = .42+.48*cos(3.92*ax-.32)+.12*sin(13.0*ax+az);
     float band = abs(sin(ax*2.44+az*.24+.54));
     float edge = abs(sin(az*3.92-ax*.9+.71));
     float key = exp(-9.*band*band)+.32*exp(-94.*edge*edge);
     outgoingLight = outgoingLight*haLobe.z*(1.+haLobe.y*(l-.57)*1.63);
     outgoingLight += haLobe.x*key*(.46*diffuseColor.rgb + vec3(.48,.456,.44));
     #include <opaque_fragment>`,
        )
    }
  }
  const pick = new T.Raycaster()
  let W = 0,
    H = 0,
    dpr = 1
  const state = { p: 0, s: -1, d: 0, x: 0.215, y: -0.64, z: -0.344, zoom: 1, dx: 0, dy: 0 }
  const bbox = new T.Box3(),
    piece = new T.Box3(),
    M = new T.Matrix4(),
    v = new T.Vector3()
  // Frame bounds in camera space. Subgroups may shift during separation.
  function paint(w, h, ratio = 1) {
    if (!w || !h) return
    if (W !== w || H !== h || dpr !== ratio) {
      W = w
      H = h
      dpr = ratio
      r.setPixelRatio(ratio)
      r.setSize(w, h, false)
    }
    const a = state
    pose(asset, a.p, a.s, a.d)
    g.position.set(0, 0, 0)
    g.rotation.set(a.x, a.y, a.z, 'ZXY')
    g.updateMatrixWorld(true)
    bbox.makeEmpty()
    g.traverseVisible((o) => {
      if (!o.isMesh) return
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox()
      piece.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)
      bbox.union(piece)
    })
    const span = bbox.getSize(v)
    let frame = Math.max(span.y, (span.x * h) / w)
    if (a.s < 0) frame = Math.max(176, frame)
    const view = frame / (a.zoom * (a.s < 0 ? 0.915 : 0.82))
    let ctr = bbox.getCenter(new T.Vector3())
    if (a.s < 0 && a.p === 0) ctr.multiplyScalar(0.32)
    g.position.copy(ctr.negate())
    g.position.x += (a.dx * view * w) / h
    g.position.y += a.dy * view
    camera.left = (-view * w) / h / 2
    camera.right = -camera.left
    camera.top = view / 2
    camera.bottom = -camera.top
    camera.updateProjectionMatrix()
    r.render(scene, camera)
  }
  function hit(x, y) {
    pick.setFromCamera({ x, y }, camera)
    const isShown = (a) => {
      while (a) {
        if (!a.visible) return false
        a = a.parent
      }
      return true
    }
    const a = pick
      .intersectObjects(
        asset.nodes.filter((a) => a.visible),
        true,
      )
      .find((s) => isShown(s.object))
    if (!a) return -1
    let b = a.object
    while (b && b.parent !== asset.root) b = b.parent
    return asset.nodes.indexOf(b)
  }
  function dispose() {
    let bin = new Set()
    scene.traverse((o) => {
      if (o.isMesh) {
        bin.add(o.geometry)
        bin.add(o.material)
        if (o.material.map) bin.add(o.material.map)
      }
    })
    for (let x of bin) x.dispose()
    env.dispose()
    r.dispose()
    r.forceContextLoss()
  }
  return {
    state,
    paint,
    hit,
    dispose,
    asset,
    stats: () => ({
      ...asset.inventory,
      ...r.info.render,
      ...r.info.memory,
      load: Math.round(performance.now() - start),
    }),
  }
}
