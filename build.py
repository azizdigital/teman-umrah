#!/usr/bin/env python3
"""Bina Teman_Umrah.html (satu fail). Benamkan media dari media/audio & media/img jika ada."""
import base64, json, os, sys
R=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(R,'src')
rd=lambda f: open(os.path.join(S,f),encoding='utf-8').read()
js='\n'.join(rd(f) for f in ['prelude.js','data_doa.js','data_steps.js','data_check.js','data_tips.js','data_quiz.js','data_foto.js','data_kredit.js','data_ziarah1.js','data_ziarah2.js','data_ziarah3.js','data_sirah.js','data_peta.js','data_belajar.js','data_fiqh.js','app.js','app_check.js','app_ziarah.js','app_jalan.js','app_fiqh.js','app_cari.js','app_v360.js','app_ziarah2.js','app_sirah.js','app_peta.js','pwa.js'])
emb={'audio':{},'img':{},'foto':{}}
if '--embed' in sys.argv:
  for k,d,mime in [('audio','media/audio','audio/mpeg'),('img','media/img','image/png')]:
    p=os.path.join(R,d)
    for f in sorted(os.listdir(p)) if os.path.isdir(p) else []:
      if f.startswith('.'): continue
      data=base64.b64encode(open(os.path.join(p,f),'rb').read()).decode()
      key=f.rsplit('.',1)[0] if k=='audio' else f
      m=mime if not f.lower().endswith(('.jpg','.jpeg')) else 'image/jpeg'
      if f.lower().endswith('.m4a'): m='audio/mp4'
      emb[k][key]=f'data:{m};base64,{data}'
  fp=os.path.join(R,'media/foto')
  if os.path.isdir(fp):
    from PIL import Image; import io
    for f in sorted(os.listdir(fp)):
      if not f.lower().endswith(('.jpg','.jpeg','.png','.webp')): continue
      im=Image.open(os.path.join(fp,f)).convert('RGB')
      mw=900 if f.startswith('z-') else 1200
      if im.width>mw: im=im.resize((mw,round(im.height*mw/im.width)),Image.LANCZOS)
      b=io.BytesIO(); im.save(b,'JPEG',quality=70 if f.startswith('z-') else 75,optimize=True,progressive=True)
      emb['foto'][f.rsplit('.',1)[0]+'.jpg']='data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
  d3=os.path.join(R,'media/3d')
  if os.path.isdir(d3):
    emb['d3']={'js':open(os.path.join(d3,'tu3d.js'),encoding='utf-8').read(),'glb':'data:model/gltf-binary;base64,'+base64.b64encode(open(os.path.join(d3,'kaabah.glb'),'rb').read()).decode()}
css=rd('style.css')
fpath=os.path.join(R,'media/font/DigitalKhattIndoPak.woff2')
if os.path.exists(fpath): css=css.replace('/*__FONTFACE__*/',"@font-face{font-family:'DK IndoPak';src:url(data:font/woff2;base64,"+base64.b64encode(open(fpath,'rb').read()).decode()+") format('woff2');font-display:swap}/*__FONTFACE__*/")
for st,fn in [('normal','IMFellEnglish-Regular.woff2'),('italic','IMFellEnglish-Italic.woff2')]:
  css=css.replace('/*__FONTFACE__*/',"@font-face{font-family:'Fell';font-style:"+st+";src:url(data:font/woff2;base64,"+base64.b64encode(open(os.path.join(R,'media/font',fn),'rb').read()).decode()+") format('woff2');font-display:swap}/*__FONTFACE__*/")
html=rd('index.html').replace('/*__CSS__*/',css).replace('/*__EMBED__*/','window.EMBED='+json.dumps(emb).replace('</','<\\/')+';').replace('/*__JS__*/',js)
os.makedirs(os.path.join(R,'dist'),exist_ok=True); out=os.path.join(R,'dist','Teman_Umrah.html'); open(out,'w',encoding='utf-8').write(html)
print(out, round(len(html.encode())/1024,1),'KB', 'embedded:',len(emb['audio']),'audio',len(emb['img']),'img',len(emb['foto']),'foto')
