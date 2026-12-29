const fs = require('fs'),
  path = require('path'),
  esbuild = require('esbuild')
const root = __dirname,
  name = 'dsh-harmonia-1214',
  version = require('./package.json').version
const read = (p, e = 'utf8') => fs.readFileSync(path.join(root, p), e)
const write = (p, s) => {
  let file = path.join(root, 'dist', p)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, s)
}
const pack = (p, s) => write(name + '/' + p, s)
const showroom = process.argv.includes('--showroom')
if (showroom && process.argv.includes('--local')) throw Error('The showroom uses public assets only')
const pictures = new Set()
const pic = (n) => {
  if (!showroom) return 'data:image/webp;base64,' + read('art/' + n + '.webp', 'base64')
  pictures.add(n)
  return 'media/' + n + '.webp'
}
const day = pic('day'),
  night = pic('night'),
  silk = pic('silk'),
  posters = Array.from({ length: 13 }, (_, i) => pic('p' + i))
const zlib = require('node:zlib'),
  crypto = require('node:crypto')
const faces = [
  ['HarmonyOS_Sans.ttf', '72d5adb60242fae60686ca94c27e10b89cb7ed2008531390d3f22ac61ad64593'],
  ['HarmonyOS_Sans_SC.ttf', '8978e05044e7089ad6a9de38c505c8148305607983487435a916d2610700a7ca'],
]
const hasFonts = !showroom && faces.every(([file]) => fs.existsSync(path.join(root, 'fonts', file)))
if (!hasFonts) console.log('Building the system-font edition')
const faceData = !hasFonts
  ? ['', '']
  : faces.map(([file, digest]) => {
      const data = fs.readFileSync(path.join(root, 'fonts', file))
      if (crypto.createHash('sha256').update(data).digest('hex') !== digest)
        throw Error('Unverified typeface ' + file)
      return zlib.gzipSync(data, { level: 6, mtime: 0 }).toString('base64')
    })
const localEdition = process.argv.includes('--local')
const mark = localEdition ? read('.local/mark.svg') : read('art/orbit.svg')
if (
  localEdition &&
  crypto.createHash('sha256').update(mark).digest('hex') !==
    'ad9cc76b1653c35113e925d009680c8d6be44d745a2ac2b12081ce5feb9d5715'
)
  throw Error('Unrecognized local asset')
const mist = pic('mist'),
  stars = pic('stars')
const flower = mark
  .trim()
  .replace('role="img"', 'aria-hidden="true" width="26" height="26" fill="currentColor"')
  .replace('<title>Huawei</title>', '')
const css = (
  read('src/app.css') +
  '\n' +
  read('src/room.css') +
  '\n' +
  read('src/settings.css') +
  '\n' +
  read('src/wanxiang.css')
)
  .replaceAll('__MIST__', mist)
  .replaceAll('__STARS__', stars)
  .replaceAll('HUAWEI', localEdition ? 'HUAWEI' : 'HARMONIA')
  .replaceAll(
    '__MARK__',
    'data:image/svg+xml;base64,' +
      Buffer.from(flower.replace('currentColor', '#c61030')).toString('base64'),
  )
  .replaceAll('__RIDGE__', pic('ridge'))
  .replaceAll('__DUSK__', pic('dusk'))
  .replaceAll('__SILK__', silk)
  .replaceAll('__DAY__', day)
  .replaceAll('__NIGHT__', night)
const tmp = path.join(root, 'src/media.js')
let code
try {
  fs.writeFileSync(
    tmp,
    'export const {day,night,silk,posters,css,flower,mist,stars,localEdition,hasFonts}=' +
      JSON.stringify({ day, night, silk, posters, css, flower, mist, stars, localEdition, hasFonts }),
  )
  code = esbuild.buildSync({
    entryPoints: ['src/app.js'],
    absWorkingDir: root,
    charset: 'utf8',
    minify: true,
    target: 'chrome114',
    bundle: true,
    format: 'iife',
    globalName: 'harmonia',
    write: false,
  }).outputFiles[0].text
} finally {
  if (fs.existsSync(tmp)) fs.unlinkSync(tmp)
}
code = code.replace('__FONT_LATIN__', () => faceData[0]).replace('__FONT_SC__', () => faceData[1])
if (hasFonts && !code.includes(faceData[1].slice(0, 256))) throw Error('missing font')
if (showroom) {
  const dir = path.join(root, 'docs/phone')
  fs.mkdirSync(path.join(dir, 'media'), { recursive: true })
  for (const n of pictures)
    fs.copyFileSync(path.join(root, 'art', n + '.webp'), path.join(dir, 'media', n + '.webp'))
  const three = read('node_modules/three/LICENSE')
  fs.writeFileSync(path.join(dir, 'LICENSE.txt'), [
    read('LICENSE'), read('NOTICE.md'), three,
    'QR Code Generator for JavaScript, MIT\nCopyright (c) 2009 Kazuhiko Arase',
    three.slice(three.indexOf('Permission is hereby granted')),
  ].join('\n\n'))
  fs.writeFileSync(path.join(dir, 'skin.js'), '/*! npm run showroom | See LICENSE.txt */\n' + code)
  process.exit(0)
}
const m = {
  name,
  version,
  description: 'Harmonia · 鸿蒙非凡 · 万象之境。昼夜云海、沉浸阅读、随行码与三维拆解。',
  type: 'module',
  main: 'lib/index.js',
  exports: {
    '.': './lib/index.js',
    './client': './lib/client.js',
    './package.json': './package.json',
    './skin.json': './skin.json',
  },
  dsh: {
    bundle: { patch: './cordis.patch.yml' },
    client: {
      inject: ['@deepseek-ai/dsh-client-ui-layout', '@deepseek-ai/dsh-client-ui-theme'],
      platform: 'web',
    },
  },
  license: 'SEE LICENSE IN NOTICE.md',
  keywords: ['dsh-plugin', 'dsh-skin', 'deepseek-harness'],
}
pack('package.json', JSON.stringify(m, null, 2) + '\n')
pack(
  'skin.json',
  JSON.stringify(
    {
      id: name,
      name: '万象之境',
      displayName: 'Harmonia · 鸿蒙非凡 · 万象之境',
      version,
      accent: '#bc1530',
      description: m.description,
    },
    null,
    2,
  ),
)
pack('lib/index.js', '// All functionality lives in the DSH renderer.\nexport function apply() {}\n')
pack('cordis.patch.yml', '- insert:\n    - id: ui-harmonia-1214\n      name: dsh-harmonia-1214\n')
pack(
  'lib/client.js',
  'window.__ModuleLoader__.load({id:"dsh-harmonia-1214",factory:require=>{\n' +
    code +
    '\nreturn {inject:["layout","slots","theme"],apply(ctx){const bridge=harmonia.connect(ctx,require("react"));ctx.effect(()=>harmonia.mount(bridge),"Harmonia studio")}}\n},meta:()=>({})});',
)
const note =
  read('LICENSE') +
  '\n' +
  read('NOTICE.md') +
  '\n' +
  (localEdition
    ? '本机个人版另含源自 Simple Icons 的华为花瓣图标。https://github.com/simple-icons/simple-icons/blob/develop/icons/huawei.svg 不随公开仓库提供。'
    : '公开版使用原创日轮图形。') +
  '\n' +
  (hasFonts
    ? '本构建使用未经修改的 HarmonyOS Sans 字体，© 2021 Huawei Device Co., Ltd.'
    : '本构建使用系统字体，无内置字体。') +
  '\n\n' +
  read('fonts/LICENSE_Fonts') +
  '\n\n' +
  read('node_modules/three/LICENSE') +
  '\n\nQR Code Generator for JavaScript, MIT\nCopyright (c) 2009 Kazuhiko Arase\n' +
  read('node_modules/three/LICENSE').split('\n').slice(3).join('\n')
pack('NOTICE.md', note)
write(
  'HARMONIA-1214.html',
  '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Harmonia · 鸿蒙非凡 · 万象之境 | 离线展厅</title><body><script>' +
    code.replace(/<\/script/gi, '<\\/script') +
    '\nharmonia.mount()</script><template>' +
    note.replace(/&/g, '&amp;').replace(/</g, '&lt;') +
    '</template></body></html>',
)
console.log(name, version, code.length)
