// Each page is literal text. No URL wrapper and no hidden serial number.
const encoder = new TextEncoder()
export function splitQR(text, limit = 480) {
  if (!Number.isSafeInteger(limit) || limit < 4) throw RangeError('invalid page size')
  const pieces = []
  let part = '',
    n = 0
  const chars =
    typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter('zh', { granularity: 'grapheme' }).segment(text), (x) => x.segment)
      : Array.from(text)
  function append(t) {
    const size = encoder.encode(t).length
    if (n + size > limit) {
      pieces.push(part)
      part = ''
      n = 0
    }
    part += t
    n += size
  }
  for (const t of chars) {
    if (encoder.encode(t).length > limit) {
      for (const x of t) append(x)
    } else append(t)
  }
  if (part) pieces.push(part)
  return pieces
}
