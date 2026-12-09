import asyncio, os
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
U='file://'+os.path.join(ROOT,'dist','Teman_Umrah.html'); O=os.path.join(ROOT,'tests','out'); os.makedirs(O,exist_ok=True)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]
    pg=await b.new_page(viewport={'width':390,'height':844}); pg.on('pageerror',lambda e: errs.append(str(e)))
    for lang in ['bm','en']:
      await pg.goto(U); await pg.evaluate(f"localStorage.setItem('temanUmrah.v1',JSON.stringify({{lang:'{lang}'}}))")
      for r in ['ziarah/peta/saudi','ziarah/peta/makkah','ziarah/peta/madinah','ziarah/hijrah']:
        await pg.goto(U+'#'+r); await pg.reload(); await pg.wait_for_timeout(300)
        n=await pg.evaluate("document.querySelectorAll('#amov .amp').length")
        lis=await pg.evaluate("document.querySelectorAll('.pkli,.hstep').length")
        assert n==lis and n>0, (r,n,lis)
        for i in range(n):
          await pg.evaluate(f"document.querySelectorAll('#amov .amp')[{i}].dispatchEvent(new MouseEvent('click',{{bubbles:true}}))")
          t=await pg.inner_text('#pkcard, #hjcard')
          for bad in ['[object','undefined','NaN']:
            if bad in t: print('BAD',lang,r,i,bad,t[:120])
        # togol lapisan
        for bt in await pg.query_selector_all('[data-aml]'): await bt.click(); await bt.click()
        img=await pg.evaluate("(()=>{const i=document.querySelector('#amap img');return i.complete&&i.naturalWidth})()")
        assert img, ('img not loaded',r)
      await pg.goto(U+'#ziarah/hijrah'); await pg.reload(); await pg.wait_for_timeout(300)
      await pg.click('#hjPlay'); await pg.wait_for_timeout(16000)
      on=await pg.evaluate("[...document.querySelectorAll('.hstep')].findIndex(x=>x.classList.contains('on'))")
      assert on==7, ('camel did not reach Madinah',on)
    print('peta OK; errors', errs or 'none')
    async def shot(vp,route,name,lang='bm',js=None):
      q=await b.new_page(viewport=vp,device_scale_factor=2)
      await q.goto(U); await q.evaluate(f"localStorage.setItem('temanUmrah.v1',JSON.stringify({{lang:'{lang}',theme:'zamrud',installHide:1}}))")
      await q.goto(U+'#'+route); await q.reload(); await q.wait_for_timeout(700)
      if js: await q.evaluate(js); await q.wait_for_timeout(400)
      await q.screenshot(path=f'{O}/{name}.png'); await q.close()
    ph={'width':390,'height':844}; tb={'width':1024,'height':1366}
    await shot(ph,'ziarah/peta/makkah','pk_makkah'); await shot(ph,'ziarah/peta/saudi','pk_saudi_en','en')
    await shot(ph,'ziarah/peta/madinah','pk_madinah',js="document.querySelectorAll('.pkli')[3].click();document.querySelector('#pkcard').scrollIntoView({block:'center'})")
    await shot(ph,'ziarah/hijrah','pk_hijrah'); await shot(tb,'ziarah/peta/makkah','pk_tab_makkah')
    await shot(ph,'ziarah','pk_ziarah_teaser',js="document.querySelector('.pkgrid').scrollIntoView({block:'center'})")
    await b.close()
asyncio.run(main())
