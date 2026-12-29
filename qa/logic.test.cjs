const test = require('node:test')
const assert = require('node:assert/strict')
const sky = import('../src/sky.mjs')
const split = import('../src/chunks.mjs')
test('one continuous dial for all 1440 local minutes', async () => {
  const { skyAt } = await sky
  let prev = skyAt(1439)
  for (let m = 0; m < 1440; m++) {
    const v = skyAt(m)
    assert(v.night >= 0 && v.night <= 1 && v.heat >= 0 && v.heat <= 1)
    assert(v.x > 80 && v.x < 92 && v.y > 24 && v.y < 46)
    assert(Math.abs(v.heat - prev.heat) < 0.04 && Math.abs(v.night - prev.night) < 0.04)
    assert.match(v.time, /^([0-1]\d|2[0-3]):[0-5]\d$/)
    prev = v
  }
  assert.equal(skyAt(0).time, '00:00')
  assert.deepEqual(
    [385, 680, 1070, 1320].map((m) => skyAt(m).label),
    ['晨曦', '晴岚', '晚照', '星河'],
  )
})
test('unsupported preferences use safe defaults', async () => {
  const { enforce, defaults } = await sky
  assert.deepEqual(enforce(null), defaults)
  assert.deepEqual(enforce({ minute: 1450, mode: '<img>', light: NaN, type: 0 }), defaults)
  assert.equal(enforce({ light: 123 }).light, 100)
  assert.equal(enforce({ light: -5 }).light, 0)
  assert.equal(enforce({ minute: 0 }).minute, 0)
  assert.equal(enforce({ selection: false }).selection, false)
})
test('QR pages exactly reconstruct UTF-8, line breaks, punctuation and emoji', async () => {
  const { splitQR } = await split
  for (const src of [
    '',
    'abc',
    '你'.repeat(160),
    '🌧️'.repeat(160),
    '午后山色\r\n'.repeat(260),
    '𠀋'.repeat(800),
    'a'.repeat(12000),
    'e' + '\u0301'.repeat(1200),
  ]) {
    const pages = splitQR(src)
    assert.equal(pages.join(''), src)
    for (const part of pages) {
      assert(Buffer.byteLength(part, 'utf8') <= 480 && part.length > 0)
      assert.equal(Buffer.from(part, 'utf8').toString(), part)
    }
  }
  assert.equal(splitQR('你'.repeat(160)).length, 1)
  assert.equal(splitQR('你'.repeat(161)).length, 2)
  assert.throws(() => splitQR('a', 2))
  assert.deepEqual(splitQR('12👩🏽‍💻', 15), ['12', '👩🏽‍💻'])
})
