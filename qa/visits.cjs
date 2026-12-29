// Run from project root. Live mode uses the isolated QA flag and never downloads a release.
const assert = require('node:assert/strict')
const {chromium} = require('playwright-core')
const path = require('node:path')
const root = 'https://mutarrupiigff-source.github.io/dsh-harmonia/'
const live = process.argv.includes('--live')
const remote = live || process.argv.includes('--remote')
const api = 'https://vapmbiwqawowfkklaxbf.supabase.co/functions/v1/showroom'

async function run(){
  const browser = await chromium.launch({channel:'msedge', args:['--enable-unsafe-swiftshader']})
  const errors = [], writes = []
  try {
    const p = await browser.newPage({viewport:{width:390,height:844},locale:'zh-CN'})
    p.setDefaultTimeout(8000)
    p.on('pageerror', e=>errors.push(e.message))
    if (!live) await p.route(root+'**', route=>{
      let file = new URL(route.request().url()).pathname.slice('/dsh-harmonia/'.length)
      if (!file || file.endsWith('/')) file+='index.html'
      return route.fulfill({path:path.join('docs',file)})
    })
    await p.route(api, async route=>{
      const req=route.request()
      const data=JSON.parse(req.postData())
      if (data.qa !== true || req.headers().referer ||
          Object.keys(data).sort().join() !== 'flags,qa,src,u,v') {
        errors.push('unsafe payload');return route.abort()
      }
      writes.push(data)
      if (remote) return route.continue()
      return route.fulfill({status:204,headers:{'access-control-allow-origin':new URL(root).origin}})
    })
    const received=[]
    p.on('response', r=>{if(r.url()===api)received.push(r.status())})
    await p.route('https://github.com/**', r=>r.fulfill({status:204}))
    const until = async (fn,label)=>{
      for(let i=0;i<130;i++){
        if (fn()) return
        await new Promise(resolve=>setTimeout(resolve,100))
      }
      throw Error(label+JSON.stringify({writes,received,errors}))
    }
    const detail=p.locator('dialog[open][data-screen=detail]')
    const last=()=>writes.at(-1)
    const link = 'phone/?test=1#unfold'
    await p.goto(root+link,{referer:'https://cn.club.vmall.com/'})
    await detail.waitFor()
    await p.waitForTimeout(1850)
    await until(()=>last()?.flags===131,'auto open incorrectly counted')
    const first=last()
    assert.equal(first.src,'huafen')
    await p.locator('[data-ha=part2]').click()
    await until(()=>last().flags===135,'part')
    await p.locator('[data-ha=part5]').click()
    await p.locator('.ha-modalbar [data-ha=close]').click()
    await p.locator('[data-stat=download]').click()
    await until(()=>last().flags===175,'download')
    await p.locator('.ha-legal a[href="../#chat"]').click()
    await p.locator('[data-stat=github]').click()
    await until(()=>last().flags===255,'github')
    assert(writes.every(e=>e.u===first.u&&e.v===first.v&&e.src==='huafen'))
    // A detached document may lose the response event for a keepalive request.
    // Require the full cumulative snapshot from the refreshed document instead.
    const finalResponse=p.waitForResponse(r=>r.url()===api && JSON.parse(r.request().postData()).flags===255)
    await p.reload()
    assert.equal((await finalResponse).status(),204)
    assert.equal(last().v,first.v)
    assert.equal(last().flags,255)
    assert(received.every(v=>v===204))
    console.log('PASS auto, manual, download, gallery, GitHub, refresh, accepted',received.length)
    await p.locator('[data-stat-settings]').click()
    await p.getByText('关闭统计',{exact:true}).click()
    const n=writes.length
    await p.goto(root+link)
    await detail.waitFor()
    await p.locator('[data-ha=part2]').click()
    await p.waitForTimeout(300)
    assert.equal(writes.length,n)
    assert.deepEqual(errors,[])
    console.log('PASS opt-out')
    await p.close()

    for(const [suffix,ref,src] of [
      ['#unfold','','unfold'],['?h#unfold','','huafen'],['','https://github.com/','github'],
      ['','https://cn.club.vmall.com.example.org/','other'],['','','direct'],
    ]){
      const page=await browser.newPage({viewport:{width:1440,height:900}})
      page.setDefaultTimeout(8000)
      const events=[]
      page.on('pageerror',e=>errors.push(e.message))
      if (!live) await page.route(root+'**',route=>{
        let file=new URL(route.request().url()).pathname.slice('/dsh-harmonia/'.length)
        if (file.endsWith('/')) file+='index.html'
        return route.fulfill({path:path.join('docs',file)})
      })
      await page.route(api,r=>{
        events.push(JSON.parse(r.request().postData()))
        return r.fulfill({status:204,headers:{'access-control-allow-origin':new URL(root).origin}})
      })
      await page.goto(root+'phone/'+suffix,ref?{referer:ref}:{})
      await until(()=>events.length,'entry')
      assert.equal(events[0].src,src)
      assert.equal(events[0].flags,1)
      if (suffix) {
        await page.locator('dialog[open] .ha-progress input').waitFor()
        if(src==='unfold') await page.locator('.ha-progress input').press('ArrowRight')
        else {
          const b=await page.locator('dialog .ha-space').boundingBox()
          await page.mouse.move(b.x+60,b.y+120)
          await page.mouse.down()
          await page.mouse.move(b.x+82,b.y+120,{steps:3})
          await page.mouse.up()
        }
      } else {
        await page.locator('.ha-space[data-live]').waitFor()
        await page.locator('.ha-home [data-ha=unfold]').click()
      }
      await until(()=>events.some(x=>x.flags===7),src+' hands')
      await page.close()
      console.log('PASS',src)
    }
    assert.deepEqual(errors,[])
  } finally {await browser.close()}
}
run().catch(e=>{console.error(e.message.slice(0,1000));process.exitCode=1})
