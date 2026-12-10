"""Force update: pengguna dengan versi LAMA (docs/ dalam git HEAD) mesti berpindah sendiri ke versi baru
tanpa menekan butang, dan data pengguna kekal. Kemudian versi baru -> versi seterusnya juga automatik."""
import asyncio, subprocess, time, json, os, shutil, tempfile, io, tarfile
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D=tempfile.mkdtemp()
# versi lama dari git
tar=subprocess.run(['git','-C',ROOT,'archive','HEAD','docs'],capture_output=True,check=True).stdout
tarfile.open(fileobj=io.BytesIO(tar)).extractall(D, filter='data')
SRV=os.path.join(D,'docs')
srv=subprocess.Popen(['python3','-m','http.server','8766','-d',SRV],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
U='http://localhost:8766/'
NEW=json.load(open(os.path.join(ROOT,'docs','version.json')))['build']
fails=[]
def ok(c,m): print(('PASS ' if c else 'FAIL ')+m); (None if c else fails.append(m))
async def wait_build(pg, want, secs=25):
  for _ in range(secs*2):
    try:
      b=await pg.evaluate("window.APP_BUILD||''")
      if b.startswith(want): return b
    except Exception: pass
    await pg.wait_for_timeout(500)
  return await pg.evaluate("window.APP_BUILD||''")
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':393,'height':852},is_mobile=True)
    pg=await ctx.new_page()
    await pg.goto(U); await pg.wait_for_selector('.hero'); await pg.wait_for_timeout(2500)
    old=await pg.evaluate("window.APP_BUILD"); print('versi lama:', old)
    await pg.evaluate("S.check={c0:true,c28:true}; S.profile.m=true; save()")
    for _ in range(20):
      if await pg.evaluate("!!navigator.serviceWorker.controller"): break
      await pg.reload(); await pg.wait_for_timeout(800)
    ok(await pg.evaluate("!!navigator.serviceWorker.controller"), 'versi lama dikawal service worker')
    # terbitkan versi baru
    shutil.rmtree(SRV); shutil.copytree(os.path.join(ROOT,'docs'),SRV)
    # pengguna kembali ke app (visibilitychange) — kod LAMA menyemak kemas kini
    await pg.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    got=await wait_build(pg, NEW)
    ok(got==NEW, f'versi lama berpindah sendiri ke versi baru ({old} → {got})')
    st=await pg.evaluate("JSON.parse(localStorage.getItem('temanUmrah.v1'))")
    ok(st['check'].get('b-pasport') and st['check'].get('b-ihram'), 'data pengguna kekal & dimigrasi')
    t=await pg.inner_text('#view') if await pg.query_selector('#view') else ''
    ok('Senarai' in t, 'Utama versi baru dengan kad Senarai')
    # versi baru -> versi seterusnya (kod BARU), dibuka semula seperti app di skrin utama
    sw=open(os.path.join(SRV,'sw.js')).read(); open(os.path.join(SRV,'sw.js'),'w').write(sw.replace("const BUILD='","const BUILD='Z"))
    ix=open(os.path.join(SRV,'index.html')).read(); open(os.path.join(SRV,'index.html'),'w').write(ix.replace(f'window.APP_BUILD="{NEW}"',f'window.APP_BUILD="Z{NEW}"'))
    vj=json.load(open(os.path.join(SRV,'version.json'))); vj['build']='Z'+vj['build']; json.dump(vj,open(os.path.join(SRV,'version.json'),'w'))
    await pg.goto(U); await pg.wait_for_timeout(500)
    got2=await wait_build(pg, 'Z'+NEW)
    ok(got2=='Z'+NEW, f'buka semula app: versi seterusnya dipasang sendiri ({got2})')
    await b.close()
  print('\nGAGAL:' if fails else '\nSEMUA LULUS', fails or '')
try: asyncio.run(main())
finally: srv.terminate()
