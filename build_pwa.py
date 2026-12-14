#!/usr/bin/env python3
"""Bina versi PWA Teman Umrah ke folder docs/ (untuk GitHub Pages).
   docs/index.html  — app (tanpa media dibenamkan)
   docs/foto, docs/audio, docs/img — media dioptimumkan
   docs/sw.js, manifest.webmanifest, assets.json, version.json, icons/
Guna:  python3 build_pwa.py
"""
import hashlib, io, json, os, re, shutil
from PIL import Image, ImageDraw, ImageFilter
R=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(R,'src'); D=os.path.join(R,'docs')
rd=lambda f: open(os.path.join(S,f),encoding='utf-8').read()
JS=['prelude.js','data_doa.js','data_steps.js','data_check.js','data_tips.js','data_quiz.js','data_foto.js','data_kredit.js',
    'data_ziarah1.js','data_ziarah2.js','data_ziarah3.js','data_sirah.js','data_peta.js','data_belajar.js','data_fiqh.js','app.js','app_check.js','app_ziarah.js','app_jalan.js','app_fiqh.js','app_cari.js','app_v360.js','app_ziarah2.js','app_sirah.js','app_peta.js','pwa.js']
APP_VER=re.search(r"const APP_VER = '([^']+)'",rd('app.js')).group(1)

if os.path.isdir(D): shutil.rmtree(D)
for d in ['foto','audio','img','icons']: os.makedirs(os.path.join(D,d))
h8=lambda b: hashlib.sha1(b).hexdigest()[:10]
assets=[]
def add(rel,data):
  os.makedirs(os.path.dirname(os.path.join(D,rel)),exist_ok=True); open(os.path.join(D,rel),'wb').write(data); assets.append({'p':rel,'s':len(data),'h':h8(data)})

# ---- media ----
fp=os.path.join(R,'media/foto')
for f in sorted(os.listdir(fp)):
  if not f.lower().endswith(('.jpg','.jpeg','.png','.webp')): continue
  im=Image.open(os.path.join(fp,f)).convert('RGB'); mw=900 if f.startswith('z-') else 1200
  if im.width>mw: im=im.resize((mw,round(im.height*mw/im.width)),Image.LANCZOS)
  b=io.BytesIO(); im.save(b,'JPEG',quality=70 if f.startswith('z-') else 75,optimize=True,progressive=True)
  add('foto/'+f.rsplit('.',1)[0]+'.jpg', b.getvalue())
for sub in ['audio','img','3d']:
  p=os.path.join(R,'media',sub)
  for f in sorted(os.listdir(p)) if os.path.isdir(p) else []:
    if f.startswith('.'): continue
    add(f'{sub}/{f}', open(os.path.join(p,f),'rb').read())

# ---- ikon ----
LOGO=os.path.join(R,'media/icon/logo.png')   # logo Teman Umrah (1254x1254, bingkai emas); tiada fail = ikon dilukis
def icon(size, maskable=False):
  if os.path.exists(LOGO): return logo_icon(size, maskable)
  return icon_drawn(size, maskable)
def logo_icon(size, maskable):
  im=Image.open(LOGO).convert('RGBA'); N=im.width
  if maskable:   # iOS/Android memotong bucu sendiri: guna bahagian dalam bingkai emas, bucu diisi warna latar logo
    k=round(N*36/1254); im=im.crop((k,k,N-k,N-k)); M=im.width
    m=Image.new('L',(M,M),0); ImageDraw.Draw(m).rounded_rectangle([0,0,M-1,M-1],radius=round(N*300/1254),fill=255)
    bg=Image.new('RGBA',(M,M),(4,28,34,255)); bg.paste(im,(0,0),m); im=bg
  else:          # bucu luar bingkai dijadikan lutsinar
    m=Image.new('L',(N,N),0); ImageDraw.Draw(m).rounded_rectangle([0,0,N-1,N-1],radius=round(N*350/1254),fill=255); im.putalpha(m)
  return im.resize((size,size),Image.LANCZOS)
def icon_drawn(size, maskable=False):
  W=size*4; im=Image.new('RGBA',(W,W),(0,0,0,0)); d=ImageDraw.Draw(im)
  # latar kecerunan zamrud
  bg=Image.new('RGBA',(W,W)); gd=ImageDraw.Draw(bg)
  for y in range(W):
    t=y/W; c=(int(16+(6-16)*t),int(92+(35-92)*t),int(69+(26-69)*t),255); gd.line([(0,y),(W,y)],fill=c)
  mask=Image.new('L',(W,W),0); ImageDraw.Draw(mask).rounded_rectangle([0,0,W-1,W-1],radius=0 if maskable else int(W*.22),fill=255)
  im.paste(bg,(0,0),mask)
  s=.50 if maskable else .60   # zon selamat maskable
  k=W*s; x0=(W-k)/2; y0=(W-k)/2+W*.03
  # bayang
  sh=Image.new('RGBA',(W,W),(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle([x0+W*.02,y0+W*.04,x0+k+W*.02,y0+k+W*.04],radius=int(W*.02),fill=(0,0,0,110))
  im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(W*.025)))
  d=ImageDraw.Draw(im)
  d.rounded_rectangle([x0,y0,x0+k,y0+k],radius=int(W*.015),fill=(17,17,17,255))
  band=k*.13; by=y0+k*.2
  d.rectangle([x0,by,x0+k,by+band],fill=(232,195,104,255))
  for i in range(7):  # corak kaligrafi ringkas
    cx=x0+k*(.08+i*.14); d.ellipse([cx,by+band*.3,cx+k*.06,by+band*.7],fill=(170,130,50,255))
  dw=k*.17; d.rounded_rectangle([x0+k*.66,y0+k*.5,x0+k*.66+dw,y0+k*.92],radius=int(W*.008),fill=(232,195,104,255))
  # bulan sabit (lapisan berasingan supaya latar tidak berlubang)
  r=W*.075; cx,cy=W*.5,y0-W*.105
  cres=Image.new('L',(W,W),0); cd=ImageDraw.Draw(cres)
  cd.ellipse([cx-r,cy-r,cx+r,cy+r],fill=255); cd.ellipse([cx-r*.45,cy-r*1.1,cx+r*1.45,cy+r*.8],fill=0)
  gold=Image.new('RGBA',(W,W),(243,217,143,255)); im.paste(gold,(0,0),cres)
  return im.resize((size,size),Image.LANCZOS)
for n,sz,mk in [('icon-192.png',192,False),('icon-512.png',512,False),('maskable-512.png',512,True),('apple-touch-icon.png',180,True),('favicon-32.png',32,False)]:
  b=io.BytesIO(); im=icon(sz,mk)
  if n=='apple-touch-icon.png': im=im.convert('RGB')
  im.save(b,'PNG'); open(os.path.join(D,'icons',n),'wb').write(b.getvalue())

# ---- index.html ----
js='\n'.join(rd(f) for f in JS)
media_hash=h8(json.dumps(assets,sort_keys=True).encode())
os.makedirs(os.path.join(D,'fonts'),exist_ok=True); shutil.copy(os.path.join(R,'media/font/DigitalKhattIndoPak.woff2'),os.path.join(D,'fonts/DigitalKhattIndoPak.woff2')); shutil.copy(os.path.join(R,'media/font/OFL.txt'),os.path.join(D,'fonts/OFL.txt'))
for fn in ['IMFellEnglish-Regular.woff2','IMFellEnglish-Italic.woff2','OFL-IMFellEnglish.txt']: shutil.copy(os.path.join(R,'media/font',fn),os.path.join(D,'fonts',fn))
css=rd('style.css').replace('/*__FONTFACE__*/',"@font-face{font-family:'DK IndoPak';src:url(fonts/DigitalKhattIndoPak.woff2) format('woff2');font-display:swap}@font-face{font-family:'Fell';font-style:normal;src:url(fonts/IMFellEnglish-Regular.woff2) format('woff2');font-display:swap}@font-face{font-family:'Fell';font-style:italic;src:url(fonts/IMFellEnglish-Italic.woff2) format('woff2');font-display:swap}")
tmp=rd('index.html').replace('/*__CSS__*/',css).replace('/*__JS__*/',js)
core_hash=h8(tmp.encode()+(open(LOGO,'rb').read() if os.path.exists(LOGO) else b''))   # logo baru = build baru (ikon dikemas kini)
BUILD=f"{APP_VER}.{core_hash[:6]}"
head='''<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="icons/favicon-32.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Teman Umrah">
</head>'''
html=tmp.replace('/*__EMBED__*/',f'window.APP_BUILD="{BUILD}";').replace('</head>',head,1)
open(os.path.join(D,'index.html'),'w',encoding='utf-8').write(html)

# ---- manifest ----
man={"name":"Teman Umrah","short_name":"Teman Umrah","description":"Panduan umrah interaktif — langkah, doa, ziarah, kaunter tawaf & saie. Boleh digunakan tanpa internet.",
 "lang":"ms","start_url":"./","scope":"./","id":"./","display":"standalone","orientation":"any","background_color":"#06231a","theme_color":"#06231a",
 "icons":[{"src":"icons/icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icons/icon-512.png","sizes":"512x512","type":"image/png"},
          {"src":"icons/maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}],
 "categories":["travel","lifestyle","education"]}
open(os.path.join(D,'manifest.webmanifest'),'w',encoding='utf-8').write(json.dumps(man,ensure_ascii=False,indent=1))
open(os.path.join(D,'assets.json'),'w').write(json.dumps({'build':BUILD,'files':assets}))
open(os.path.join(D,'version.json'),'w').write(json.dumps({'build':BUILD,'app':APP_VER}))
open(os.path.join(D,'.nojekyll'),'w').write('')

# ---- service worker ----
CORE=['./','index.html','fonts/DigitalKhattIndoPak.woff2','fonts/IMFellEnglish-Regular.woff2','fonts/IMFellEnglish-Italic.woff2','manifest.webmanifest','assets.json','version.json','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png']
sw=f"""/* Teman Umrah service worker — dijana oleh build_pwa.py */
const BUILD='{BUILD}';
const CORE_CACHE='tu-core-'+BUILD, MEDIA_CACHE='tu-media';
const CORE={json.dumps(CORE)};
self.addEventListener('install',e=>{{ e.waitUntil(caches.open(CORE_CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{{cache:'reload'}})))).then(()=>self.skipWaiting())); }});
self.addEventListener('activate',e=>{{ e.waitUntil((async()=>{{ for(const k of await caches.keys()) if(k.startsWith('tu-core-') && k!==CORE_CACHE) await caches.delete(k); await self.clients.claim(); }})()); }});
self.addEventListener('message',e=>{{ if(e.data==='SKIP_WAITING') self.skipWaiting(); }});
self.addEventListener('fetch',e=>{{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==location.origin) return;
  const p=url.pathname;
  if(/\\/(assets|version)\\.json$/.test(p)){{ e.respondWith(fetch(req,{{cache:'no-store'}}).catch(()=>caches.match(req,{{ignoreSearch:true}}))); return; }}
  if(/\\/(foto|audio|img)\\//.test(p)){{
    e.respondWith((async()=>{{ const c=await caches.open(MEDIA_CACHE); const hit=await c.match(req,{{ignoreSearch:true,ignoreVary:true}});
      const rng=req.headers.get('range');
      if(hit && rng){{ const b=await hit.blob(); const m=/bytes=(\\d+)-(\\d*)/.exec(rng); const st=+m[1], en=m[2]?+m[2]:b.size-1;
        return new Response(b.slice(st,en+1),{{status:206,headers:{{'Content-Type':hit.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${{st}}-${{en}}/${{b.size}}`,'Content-Length':String(en-st+1),'Accept-Ranges':'bytes'}}}}); }}
      if(hit) return hit;
      try{{ const r=await fetch(req); if(r.ok && r.status===200 && !req.headers.has('range')) c.put(new Request(url.pathname),r.clone()); return r; }}catch(x){{ return new Response('',{{status:504}}); }} }})()); return;
  }}
  if(req.mode==='navigate'){{ e.respondWith(caches.match('index.html',{{cacheName:CORE_CACHE}}).then(r=>r||fetch(req)).catch(()=>caches.match('./'))); return; }}
  e.respondWith(caches.match(req,{{ignoreSearch:true}}).then(r=>r||fetch(req)));
}});
"""
open(os.path.join(D,'sw.js'),'w').write(sw)
tot=sum(a['s'] for a in assets)
print('docs/ siap · build',BUILD,'· index',round(len(html.encode())/1024),'KB ·',len(assets),'fail media',round(tot/1e6,1),'MB')
