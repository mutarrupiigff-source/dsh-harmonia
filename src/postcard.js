// Export only when the user requests a file. Draw the very same page that the
// reader saw next to the QR code. Reflow at grapheme boundaries, including CJK.
export async function postcard(text, index, count, art, night) {
  const photo = new Image()
  photo.src = art
  await photo.decode()
  const c = document.createElement('canvas')
  const w = 1080,
    pad = 86,
    gap = 68
  const context = c.getContext('2d')
  const face = '"Harmonia Latin","Harmonia SC","HarmonyOS Sans SC","Microsoft YaHei UI",sans-serif'
  const font = '440 43px ' + face
  context.font = font
  const lines = []
  for (const paragraph of text.replace(/\r\n?/g, '\n').split('\n')) {
    const seg =
      typeof Intl.Segmenter === 'function'
        ? Array.from(
            new Intl.Segmenter('zh', { granularity: 'grapheme' }).segment(paragraph),
            (s) => s.segment,
          )
        : Array.from(paragraph)
    let line = ''
    for (const glyph of seg) {
      if (line && context.measureText(line + glyph).width > w - 2 * pad) {
        lines.push(line)
        line = ''
      }
      line += glyph
    }
    lines.push(line)
  }
  // Prevent a deliberate wall of blank lines from allocating a huge canvas.
  if (lines.length > 68) throw Error('too many lines')
  const h = Math.max(1450, lines.length * gap + 680)
  c.width = w
  c.height = h
  const paper = night ? '#0b1c32' : '#f8f8f6'
  context.fillStyle = paper
  context.fillRect(0, 0, w, h)
  const scale = 1.03
  const y = h - photo.height * scale
  context.drawImage(photo, w - photo.width * scale, y, photo.width * scale, photo.height * scale)
  const fade = context.createLinearGradient(0, y, 0, h)
  fade.addColorStop(0, paper)
  fade.addColorStop(0.38, paper + 'f8')
  fade.addColorStop(0.59, paper + '77')
  fade.addColorStop(0.89, paper + '00')
  context.fillStyle = fade
  context.fillRect(0, y, w, h - y)
  context.fillStyle = night ? '#ff967f' : '#bd1830'
  context.beginPath()
  context.arc(pad + 15, 105, 15, 0, Math.PI * 2)
  context.fill()
  context.font = '550 34px ' + face
  context.fillStyle = night ? '#f6f8ff' : '#253a53'
  context.fillText('万象之境    /    摘记', pad + 52, 117)
  context.textAlign = 'right'
  context.font = '420 30px ' + face
  context.fillText(
    new Date().toLocaleDateString('zh-CN') + (count > 1 ? '     ' + (index + 1) + ' / ' + count : ''),
    w - pad,
    116,
  )
  context.textAlign = 'left'
  context.font = font
  context.fillStyle = night ? '#f8f9ff' : '#172831'
  lines.forEach((line, i) => context.fillText(line, pad, 260 + i * gap, w - 2 * pad))
  return c.toDataURL('image/png')
}
