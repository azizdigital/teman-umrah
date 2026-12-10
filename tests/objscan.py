import asyncio
from playwright.async_api import async_playwright
import re
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.path.join(ROOT,'tests','out'); os.makedirs(OUT,exist_ok=True)
ZIDS=re.findall(r"Z\(\{id:'([^']+)'",''.join(open(os.path.join(ROOT,'src',f'data_ziarah{i}.js')).read() for i in (1,2,3)))
U='file://'+os.path.join(ROOT,'dist','Teman_Umrah.html')
R=['home','guide']+[f'guide/s{i}' for i in range(1,10)]+['guide/ihram','guide/women','guide/repeat','guide/prayer','guide/dam','doa','doa/fav','doa/safar','doa/ihram','doa/haram','doa/saie','doa/madinah','doa/harian','check','check/prep/m1','check/prep/w1','check/pack','check/leg/A','check/leg/B','check/leg/C','check/leg/D','check/leg/E','check/final/A','tips/sejuk','learn/sujud','learn','learn/gallery','learn/mustajab','map','map/saie','map/nabawi','map/kaabah/1','madinah','tips','news','quiz','settings','mod']+['ziarah','ziarah/hijrah','ziarah/peta','ziarah/peta/saudi','ziarah/peta/makkah','ziarah/peta/madinah','ziarah/sirah','ziarah/pasport','learn/jq','learn/veh','learn/jenazah','learn/arab','learn/fiqh','learn/fiqh/hukum','learn/fiqh/wanita','learn/fiqh/beza','learn/fiqh/dam','learn/fiqh/masalah','learn/glosari','learn/glosari/idtiba','search']+['ziarah/p/'+x for x in ZIDS]+['ziarah/g/'+x for x in re.findall(r"\{id:'((?:mk|md|tf|lain)[a-z0-9-]*)', *reg",open(os.path.join(ROOT,'src','data_ziarah1.js')).read())]+['mod/'+x for x in 'tawaf saie raudhah qr kiblat sos mine phrases money scam'.split()]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page()
    errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    for lang in ['bm','en']:
      await pg.goto(U); await pg.evaluate(f"localStorage.setItem('temanUmrah.v1',JSON.stringify({{lang:'{lang}'}}))")
      for r in R:
        await pg.goto(U+'#'+r); await pg.reload(); await pg.wait_for_timeout(150)
        t=await pg.inner_text('body')
        for bad in ['[object','undefined','NaN']:
          if bad in t: print(lang,r,bad, t[max(0,t.find(bad)-60):t.find(bad)+20].replace('\n',' | '))
      # doa sheets
      ids=await pg.evaluate("DOA.map(d=>d.id)")
      for i in ids:
        await pg.evaluate(f"openDoa('{i}')"); t=await pg.inner_text('#sheetBody')
        for bad in ['[object','undefined']:
          if bad in t: print(lang,'doa',i,bad)
    print('scanned', len(R)*2, 'routes; errors', errs or 'none'); await b.close()
asyncio.run(main())
