// Run from the project directory after npm ci. Pass a directory to save .glb.
const esbuild = require('esbuild'),
  fs = require('fs'),
  path = require('path')
const { chromium } = require(process.env.PW_PATH || 'playwright-core')
const dir = path.resolve(process.argv[2] || 'models')
fs.mkdirSync(dir, { recursive: true })
const scripts = `
import * as T from 'three'
import {build} from './src/atelier'
import {pose} from './src/studio'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
export async function write(master,which) {
 let m=build(document.querySelector("img"),master)
 let cloud=which==='Ascend'
 const src=cloud?[m.nodes[10]]:m.nodes.slice(0,-1)
 for(let o of [...m.root.children])if(!src.includes(o))m.root.remove(o)
 let seen=0
 m.root.traverse(o=>{if(o.isMesh){o.name=o.name+'_'+(++seen)}})
 m.root.name='HARMONIA_'+which
 let parts=[...src,...m.sub.map(x=>x.obj).filter(a=>m.root.getObjectById(a.id))]
 let values=parts.map(()=>({pos:[],quat:[]})),t=[]
 for(let i=0;i<=120;i++){
   let p=Math.min(i/50,(120-i)/50,1)
   pose(m,cloud?0:p,cloud?10:-1,cloud?p:0)
   t.push(i/12)
   parts.forEach((o,j)=>{values[j].pos.push(...o.position.toArray());values[j].quat.push(...o.quaternion.toArray())})
 }
 let tracks=parts.flatMap((a,j)=>[new T.VectorKeyframeTrack(a.uuid+'.position',t,values[j].pos),new T.QuaternionKeyframeTrack(a.uuid+'.quaternion',t,values[j].quat)])
 let clip=new T.AnimationClip('Exploded_view',10,tracks)
 m.root.scale.setScalar(.001)
 m.root.traverse(o=>o.visible=true)
 let out=await new GLTFExporter().parseAsync(m.root,{binary:true,onlyVisible:false,animations:[clip],maxTextureSize:master?4096:2048})
 let block=new Uint8Array(out),n=0
 while(n<block.length){let b=block.subarray(n,n+384*1024),str=''
  for(let j=0;j<b.length;j+=8192)str+=String.fromCharCode(...b.subarray(j,j+8192))
  await window.out(btoa(str));n+=b.length}
 return {which,master,count:seen,size:block.length,geometry:m.inventory}
}`
;(async () => {
  const code = esbuild.buildSync({
    stdin: { contents: scripts, resolveDir: __dirname },
    absWorkingDir: __dirname,
    bundle: true,
    format: 'iife',
    globalName: 'exporter',
    write: false,
  }).outputFiles[0].text
  const b = await chromium.launch({ channel: 'msedge', headless: true })
  try {
    const p = await b.newPage()
    let dest
    await p.exposeFunction('out', (s) => fs.appendFileSync(dest, Buffer.from(s, 'base64')))
    await p.setContent(
      '<img src="data:image/webp;base64,' +
        fs.readFileSync(path.join(__dirname, 'art/silk.webp'), 'base64') +
        '">',
    )
    await p.evaluate(() => document.querySelector('img').decode())
    await p.addScriptTag({ content: code })
    for (let [n, high] of [
      ['Mate', false],
      ['Ascend', false],
      ['MateStudio', true],
    ]) {
      dest = path.join(dir, n + '.glb')
      fs.writeFileSync(dest, '')
      console.log(await p.evaluate(([h, n]) => exporter.write(h, n), [high, n]))
    }
  } finally {
    await b.close()
  }
})()
