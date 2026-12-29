// Both streams decompress to the byte-identical OpenHarmony TTFs. No subsetting.
const blobs = ['__FONT_LATIN__', '__FONT_SC__']
function bytes(str) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(str)
  const bin = atob(str),
    arr = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i)
  return arr
}
export function typefaces(body) {
  let closed = false,
    loaded = []
  if (!blobs[0]) {
    body.dataset.hrType = 'system'
    return () => {
      delete body.dataset.hrType
    }
  }
  body.dataset.hrType = 'loading'
  Promise.all(
    blobs.map(async (str, i) => {
      const stream = new Blob([bytes(str)]).stream().pipeThrough(new DecompressionStream('gzip'))
      const data = await new Response(stream).arrayBuffer()
      const face = new FontFace(i ? 'Harmonia SC' : 'Harmonia Latin', data, {
        weight: '40 900',
        style: 'normal',
        display: 'swap',
      })
      return await face.load()
    }),
  )
    .then((faces) => {
      if (closed) return
      for (const f of faces) {
        document.fonts.add(f)
        loaded.push(f)
      }
      body.dataset.hrType = 'ready'
    })
    .catch(() => {
      if (!closed) body.dataset.hrType = 'fallback'
    })
  return () => {
    closed = true
    for (const f of loaded) document.fonts.delete(f)
    delete body.dataset.hrType
  }
}
