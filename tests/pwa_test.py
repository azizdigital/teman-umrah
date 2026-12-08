import asyncio, subprocess, time, json, os, re
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.path.join(ROOT,'tests','out'); os.makedirs(OUT,exist_ok=True)
from playwright.async_api import async_playwright
import shutil, tempfile
D=tempfile.mkdtemp(); shutil.copytree(os.path.join(ROOT,'docs'),D,dirs_exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8765','-d',D],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
U='http://localhost:8765/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    ctx=await b.new_context(viewport={'width':393,'height':852},is_mobile=True,has_touch=True)
    pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: errs.append('console:'+m.text) if m.type=='error' else None)
    await pg.goto(U); await pg.wait_for_selector('.hero'); await pg.wait_for_timeout(2500)
    print('auto-download in browser (should be False):', await pg.evaluate("!!document.getElementById('pwabar')"))
    await pg.goto(U+'#settings'); await pg.wait_for_timeout(1500); await pg.click('#pwaDl')
    # progress bar appears?
    seen=[]
    for i in range(60):
      t=await pg.evaluate("document.getElementById('pwabar')?.innerText||''")
      if t and (not seen or seen[-1]!=t): seen.append(t.replace('\n',' '))
      if 'Siap' in t: break
      await pg.wait_for_timeout(500)
    await pg.screenshot(path=OUT+'/pwa_dl.png')
    print('BAR samples:', seen[:2], '...', seen[-1:])
    st=await pg.evaluate("(async()=>{const c=await caches.open('tu-media'); const k=await c.keys(); const core=(await caches.keys()); return [k.length, core]})()")
    print('cached media', st)
    print('controller', await pg.evaluate("!!navigator.serviceWorker.controller"))
    # offline test
    await pg.goto(U+'#home'); await pg.wait_for_selector('.hero')
    await ctx.set_offline(True)
    await pg.reload(); await pg.wait_for_selector('.hero')
    await pg.goto(U+'#ziarah/p/uhud'); await pg.wait_for_timeout(800)
    imgs=await pg.evaluate("[...document.querySelectorAll('img')].map(i=>[i.src.split('/').pop(),i.complete&&i.naturalWidth>0])")
    print('OFFLINE imgs ok', sum(1 for x in imgs if x[1]),'/',len(imgs))
    await pg.goto(U+'#doa/haram'); await pg.wait_for_timeout(500)
    ok=await pg.evaluate("""(async()=>{ const a=new Audio('audio/talbiah.mp3'); return await new Promise(r=>{ a.onloadedmetadata=()=>r('audio ok '+a.duration.toFixed(1)); a.onerror=()=>r('audio ERR'); setTimeout(()=>r('timeout'),4000); }); })()""")
    print('OFFLINE', ok)
    await pg.goto(U+'#settings'); await pg.wait_for_timeout(1200)
    print('PANEL:', (await pg.evaluate("document.getElementById('pwapanel')?.innerText||'none'")).replace('\n',' | ')[:300])
    await pg.screenshot(path=OUT+'/pwa_settings.png', full_page=False)
    await ctx.set_offline(False)
    # simulate new version
    ix=open(D+'/index.html').read(); open(D+'/index.html','w').write(ix.replace('Teman Umrah</title>','Teman Umrah </title>'))
    sw=open(D+'/sw.js').read(); open(D+'/sw.js','w').write(sw.replace("const BUILD='","const BUILD='X"))
    vj=json.load(open(D+'/version.json')); vj['build']='X'+vj['build']; json.dump(vj,open(D+'/version.json','w'))
    await pg.goto(U+'#settings'); await pg.wait_for_timeout(800)
    await pg.click('#pwaChk'); await pg.wait_for_timeout(6000)
    t=await pg.evaluate("document.getElementById('pwabar')?.innerText||''"); print('UPDATE BAR:', t.replace('\n',' '))
    print('reg state', await pg.evaluate("(async()=>{const r=await navigator.serviceWorker.getRegistration(); return [!!r.waiting, !!r.installing, r.active&&r.active.scriptURL, PWA.reg===null]})()"))
    print('panel btn', await pg.evaluate("!!document.getElementById('pwaUpd2')"))
    await pg.screenshot(path=OUT+'/pwa_update.png')
    if await pg.query_selector('#pwaUpd'):
      await pg.click('#pwaUpd'); await pg.wait_for_timeout(3000)
      print('after update build:', await pg.evaluate("(async()=>{ const k=await caches.keys(); return k })()"))
    # home install card
    await pg.goto(U+'#home'); await pg.wait_for_timeout(600)
    print('install card', await pg.evaluate("!!document.querySelector('.pwainst')"))
    await pg.screenshot(path=OUT+'/pwa_home.png')
    print('ERRORS', errs[:8])
    await b.close()
try:
  asyncio.run(main())
finally:
  srv.terminate()
