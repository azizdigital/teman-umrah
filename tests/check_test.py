"""Ujian 3 checklist: migrasi, tick, paparan Barang, kuantiti, jadual, kad Utama, semakan akhir, reset."""
import asyncio, os, json, datetime
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.path.join(ROOT,'tests','out'); os.makedirs(OUT,exist_ok=True)
U='file://'+os.path.join(ROOT,'dist','Teman_Umrah.html')
fails=[]
def ok(c,m):
  print(('PASS ' if c else 'FAIL ')+m)
  if not c: fails.append(m)

async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':844})
    errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    # --- data lama (senarai c0..c69) + item sendiri
    old={'lang':'bm','check':{'c0':True,'c2':True,'c28':True,'c64':True,'c41':True},'custom':[{'id':'u1','cat':'dok','t':{'bm':'Item lama saya','en':'Item lama saya'},'mine':True},{'id':'u2','cat':'hari','t':{'bm':'Hari lama','en':'Hari lama'},'mine':True}],'depart':''}
    await pg.goto(U); await pg.evaluate(f"localStorage.setItem('temanUmrah.v1',JSON.stringify({json.dumps(old)}))")
    await pg.goto(U+'#check'); await pg.reload(); await pg.wait_for_timeout(200)
    st=await pg.evaluate("JSON.parse(localStorage.getItem('temanUmrah.v1'))")
    ok(st['check'].get('b-pasport') and st['check'].get('p-vaksin') and st['check'].get('b-ihram') and st['check'].get('lA25') and st['check'].get('b-powerbank'), 'migrasi tick lama ke id baru')
    ok(not any(k.startswith('c') and k[1:].isdigit() for k in st['check']), 'id lama dibuang')
    cu={c['id']:c for c in st['custom']}
    ok(cu['u1'].get('list')=='prep' and cu['u2'].get('list')=='leg' and cu['u2'].get('leg')=='A', 'item sendiri dipindah (prep & 3A)')
    # --- tab Persiapan
    await pg.goto(U+'#check/prep/w1'); await pg.wait_for_timeout(150)
    t=await pg.inner_text('#view'); ok('Item lama saya' in t, 'item sendiri muncul dalam Persiapan > Minggu terakhir')
    await pg.click('[data-chk="p-luput"]'); await pg.wait_for_timeout(100)
    ok(await pg.evaluate("S.check['p-luput']===true"), 'tick Persiapan disimpan')
    await pg.screenshot(path=os.path.join(OUT,'ck_prep.png'),full_page=True)
    # --- tab Barang: kuantiti ikut hari & dobi
    await pg.goto(U+'#check/pack'); await pg.wait_for_timeout(150)
    await pg.click('[data-pc="baju"]'); await pg.wait_for_timeout(100)
    q=await pg.inner_text('[data-chk="b-dalam"] .ckqty'); ok(q=='×7', f'pakaian dalam 12 hari + dobi = ×7 (dapat {q})')
    await pg.click('[data-dobi="0"]'); await pg.wait_for_timeout(100)
    q=await pg.inner_text('[data-chk="b-dalam"] .ckqty'); ok(q=='×12', f'tanpa dobi = ×12 (dapat {q})')
    await pg.click('[data-days="1"]'); await pg.wait_for_timeout(100)
    q=await pg.inner_text('[data-chk="b-dalam"] .ckqty'); ok(q=='×13', f'+1 hari = ×13 (dapat {q})')
    await pg.click('[data-dobi="1"]'); await pg.wait_for_timeout(100)
    await pg.click('[data-pv="b"]'); await pg.wait_for_timeout(100); await pg.click('[data-pb="M"]'); await pg.wait_for_timeout(100)
    t=await pg.inner_text('#view'); ok('Botol air lipat' in t and 'Pakaian dalam' not in t, 'paparan Beg sahaja: Masjid')
    await pg.click('[data-pv="cb"]'); await pg.click('[data-pc="ubat"]'); await pg.wait_for_timeout(100)
    t=await pg.inner_text('#view'); ok('KIT UBAT ASAS' in t.upper() and 'Antibiotik' in t, 'Kesihatan & ubat dengan sub-kumpulan')
    await pg.screenshot(path=os.path.join(OUT,'ck_pack.png'),full_page=True)
    # --- Hari bertolak: jadual & susunan pakej
    today=datetime.date.today(); dA=(today+datetime.timedelta(days=2)).isoformat(); dD=(today+datetime.timedelta(days=13)).isoformat()
    await pg.goto(U+'#check/leg'); await pg.wait_for_timeout(150)
    await pg.fill('[data-date="A"]', dA); await pg.dispatch_event('[data-date="A"]','change'); await pg.wait_for_timeout(100)
    await pg.fill('[data-date="D"]', dD); await pg.dispatch_event('[data-date="D"]','change'); await pg.wait_for_timeout(100)
    ok(await pg.evaluate("S.depart")==dA, 'tarikh 3A = tarikh berlepas (kiraan detik)')
    ok(await pg.evaluate("tripDays()")==12, 'tempoh trip dikira dari tarikh = 12 hari')
    t=await pg.inner_text('#view'); ok('3E' not in t.split('Pilih perjalanan')[1].split('Tunjuk')[0], 'Makkah dulu: 3E disembunyikan')
    await pg.click('[data-order="md"]'); await pg.wait_for_timeout(100)
    t=await pg.inner_text('#view'); ok('3E' in t and '3B' in t, 'Madinah dulu: 3E & 3B dipapar')
    await pg.click('[data-order="mk"]'); await pg.wait_for_timeout(100)
    await pg.click('[data-lg="A:n"]'); await pg.wait_for_timeout(100)
    t=await pg.inner_text('#view'); ok('Hari lama' in t and 'Semakan akhir beg' in t, '3A Malam sebelum: item sendiri lama + baris semakan akhir')
    await pg.click('[data-chk="lA12"]'); await pg.wait_for_timeout(100)
    await pg.screenshot(path=os.path.join(OUT,'ck_leg.png'),full_page=True)
    pg.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
    await pg.click('[data-resetleg="A"]'); await pg.wait_for_timeout(200)
    ok(not await pg.evaluate("S.check['lA12']") and not await pg.evaluate("S.check['lA25']"), 'Reset 3A kosongkan tick 3A')
    ok(await pg.evaluate("S.check['p-luput']===true"), 'Reset 3A tidak sentuh Persiapan')
    # --- Utama: kad pintasan
    await pg.goto(U+'#home'); await pg.wait_for_timeout(200)
    t=await pg.inner_text('#view'); ok('Bertolak ke KLIA dalam 2 hari' in t, 'kad emas di Utama (2 hari sebelum)')
    ok('Persiapan' in t and 'Barang' in t and 'Hari bertolak' in t, 'kad Senarai 3 baris di Utama')
    await pg.screenshot(path=os.path.join(OUT,'ck_home.png'))
    # --- semakan akhir
    await pg.click('.ckgo [data-go="check/final/A"]'); await pg.wait_for_timeout(150)
    await pg.click('[data-fin="A|b-pasport@K"]'); await pg.wait_for_timeout(100)
    ok(await pg.evaluate("S.fin.A['b-pasport@K']===true") and await pg.evaluate("S.check['b-pasport']===true"), 'tick semakan akhir berasingan; tick Barang kekal')
    await pg.screenshot(path=os.path.join(OUT,'ck_final.png'),full_page=True)
    await pg.click('[data-resetfin="A"]'); await pg.wait_for_timeout(100)
    ok(not await pg.evaluate("(S.fin.A||{})['b-pasport@K']"), 'Reset semakan akhir')
    # --- EN + tema cerah
    await pg.evaluate("S.lang='en';S.theme='light';save()"); await pg.goto(U+'#check/pack'); await pg.reload(); await pg.wait_for_timeout(200)
    t=await pg.inner_text('#view'); ok('Trip length' in t and 'Packing' in t, 'teks EN')
    await pg.screenshot(path=os.path.join(OUT,'ck_pack_en_light.png'),full_page=True)
    await pg.goto(U+'#learn/sujud'); await pg.wait_for_timeout(150); await pg.screenshot(path=os.path.join(OUT,'sujud_en.png'),full_page=True)
    await pg.evaluate("S.lang='bm';S.theme='zamrud';save()"); await pg.goto(U+'#learn/sujud'); await pg.reload(); await pg.wait_for_timeout(150)
    await pg.screenshot(path=os.path.join(OUT,'sujud_bm.png'),full_page=True)
    await pg.goto(U+'#tips/sejuk'); await pg.wait_for_timeout(150); t=await pg.inner_text('#view'); ok('10°C' in t, 'tips Musim sejuk')
    ok(not errs, f'tiada ralat JS {errs}')
    await b.close()
  print('\nGAGAL:' if fails else '\nSEMUA LULUS', fails or '')
asyncio.run(main())
