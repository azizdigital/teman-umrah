/* ============ FIQH UMRAH · GLOSARI · KAD LAPANGAN · ISTILAH BOLEH DITEKAN ============ */

/* ---------- Kad "Kalau berlaku…" ---------- */
function fieldCard(kind, open){
  const F=FIELD[kind]; if(!F) return '';
  return `<div class="h2">🛟 ${T(F.t)}</div>
  <div class="fxl">${F.li.map((x,i)=>`<details class="fx"${open&&i===0?' open':''}><summary><span class="i">${x.ic}</span><b>${esc(T(x.q))}</b><em>›</em></summary><div class="bd">${esc(T(x.a))}</div></details>`).join('')}</div>`;
}

/* Langkah Panduan: tambah kad + butang laluan */
const _stepViewF = stepView;
function ihramWearCard(head){
  return `<div class="h2">${head||'👳 '+T(L('Cara pakai ihram (lelaki)','How to wear ihram (men)'))}</div>
  ${head?`<div class="small muted" style="margin:-4px 2px 8px">👳 ${T(L('Cara pakai ihram (lelaki) · tekan gambar untuk besarkan','How to wear ihram (men) · tap a picture to enlarge'))}</div>`:`<div class="small muted" style="margin:-4px 2px 8px">${T(L('Tekan gambar untuk besarkan','Tap a picture to enlarge'))}</div>`}
  <div class="ihc">${IHRAM_WEAR.map((x,i)=>`<div class="ihcard">${photo(x.f,'🧍','ihp',`${i+1}. ${T(x.c)}`)}<span class="ihn">${i+1}</span><div class="ihcap">${esc(T(x.c))}</div></div>`).join('')}</div>
  <div class="card block" style="margin-top:10px"><h4>${T(L('Ingat','Remember'))}</h4><ul>${IHRAM_WEAR_NOTE.map(x=>`<li>${esc(T(x))}</li>`).join('')}</ul></div>
  <div class="h2">🧕 ${T(L('Pakaian ihram wanita','Women\'s ihram clothing'))}</div>
  <div class="card block"><ul>${IHRAM_WOMEN.map(x=>`<li>${esc(T(x))}</li>`).join('')}</ul></div>`;
}
stepView = function(id){
  let html=_stepViewF(id); const k=FIELD_STEP[id];
  if(id==='s1'){
    const at=html.indexOf('<div class="h2">📿'); const card=ihramWearCard();
    html = at<0 ? html+card : html.slice(0,at)+card+html.slice(at);
  }
  const mapBtn = id==='s5' ? `<button class="btn ghost block" data-go="map/kaabah" style="margin-top:10px">🗺️ ${T(L('Lihat laluan tawaf (rajah)','View the tawaf route (diagram)'))}</button>`
               : id==='s7' ? `<button class="btn ghost block" data-go="map/saie" style="margin-top:10px">🗺️ ${T(L('Lihat laluan saie (rajah)','View the sa\'i route (diagram)'))}</button>` : '';
  if(!k && !mapBtn) return html;
  const at=html.indexOf('<button class="btn block');
  return at<0 ? html+mapBtn+(k?fieldCard(k):'') : html.slice(0,at)+mapBtn+(k?fieldCard(k):'')+'<div style="height:12px"></div>'+html.slice(at);
};

/* Peta perjalanan: kad dalam butiran hentian */
if(typeof jDetail==='function'){
  const _jDetailF = jDetail;
  jDetail = function(id,inPanel){ let h=_jDetailF(id,inPanel); const k=FIELD_NODE[id];
    if(id==='j1') h+=`<div class="h2">📚 ${T(L('Belajar dulu sebelum pergi','Learn before you go'))}</div>
      <details class="fx ihd"><summary><span class="i">👳</span><b>${T(L('Cara pakai ihram (lelaki & wanita)','How to wear ihram (men & women)'))}</b><em>›</em></summary><div class="ihdb">${ihramWearCard()}</div></details>`;
    return k? h+fieldCard(k) : h; };
}

/* Dam: guna jadual baharu */
const _guideF = VIEWS.guide;
VIEWS.guide = (r)=>{
  if(r.a==='dam') return fiqhView('dam');
  const h=_guideF(r);
  if(r.a==='ihram') return h+`<button class="btn ghost block" data-go="learn/fiqh/dam" style="margin-top:12px">🐑 ${T(L('Jadual dam penuh','Full dam table'))} ›</button>`;
  return h;
};

/* ---------- Belajar ---------- */
function fiqhTiles(){
  return `<div class="h2">📘 ${T(L('Fiqh Umrah','Umrah Fiqh'))}</div>
  <div class="fgrid stag">${FIQH.map(f=>`<div class="ftile" data-go="${f.go||'learn/fiqh/'+f.id}"><span class="i">${f.ic}</span><div><b>${T(f.t)}</b><small>${T(f.s)}</small></div></div>`).join('')}
   <div class="ftile wide" data-go="learn/glosari"><span class="i">📖</span><div><b>${T(L('Glosari istilah','Glossary'))}</b><small>${T(L(`${GLOSS.length} istilah umrah & ziarah, BM/EN + Arab`,`${GLOSS.length} Umrah & ziyarah terms, with Arabic`))}</small></div><span class="chev">›</span></div></div>`;
}
const _learnF = VIEWS.learn;
VIEWS.learn = (r)=>{
  if(r.a==='fiqh') return fiqhView(r.b);
  if(r.a==='glosari') return glossView(r.b);
  const html=_learnF(r); if(r.a) return html;
  const i=html.indexOf('<div class="h2">📚');
  return i<0 ? html+fiqhTiles() : html.slice(0,i)+fiqhTiles()+html.slice(i);
};

function rowCards(tb){
  return `<div class="rcards">${tb.rows.map(row=>`<div class="rcard"><b class="rh">${esc(T(row[0]))}</b>
   ${row.slice(1).map((c,j)=>`<div class="rc"><span>${esc(T(tb.cols[j+1]))}</span><div>${esc(T(c))}</div></div>`).join('')}</div>`).join('')}</div>`;
}
function fiqhView(id){
  const f=FIQH.find(x=>x.id===id);
  if(!f) return `<div class="h1">📘 ${T(L('Fiqh Umrah','Umrah Fiqh'))}</div><div class="muted small">${T(L('Ringkasan mazhab Syafi\'i untuk jemaah Malaysia.','A Shafi\'i summary for Malaysian pilgrims.'))}</div>${fiqhTiles().replace(/<div class="h2">.*?<\/div>/,'')}`;
  if(f.go) { after(()=>go(f.go)); return ''; }
  const nav=`<div class="chips" style="margin:10px 0 4px">${FIQH.filter(x=>!x.go).map(x=>`<button class="chip ${x.id===id?'on':''}" data-go="learn/fiqh/${x.id}">${x.ic} ${T(x.t)}</button>`).join('')}</div>`;
  let body='';
  if(f.field) body=f.field.map((k,i)=>fieldCard(k,i===0)).join('');
  if(f.table) body+=rowCards(f.table);
  if(f.sec) body+=f.sec.map(s=>`<div class="card block" style="margin-top:12px"><h4>${T(s.h)}</h4><ul>${s.li.map(x=>`<li>${esc(T(x))}</li>`).join('')}</ul></div>
    ${s.more==='WOMEN_INFO'?`<div class="h2">🌸 ${T(L('Panduan haid praktikal','Practical menstruation guide'))}</div>${WOMEN_INFO.map(x=>`<div class="tipbox">${esc(T(x))}</div>`).join('')}`:''}`).join('');
  return `<div class="h1">${f.ic} ${T(f.t)}</div>${nav}${body}
   <div class="warnbox small" style="margin-top:14px">${u('disclaimer')}</div>`;
}

/* ---------- Glosari ---------- */
function glossList(q,c){
  const nq=q? srNorm(q).n : '';
  const list=GLOSS.filter(g=>(c==='all'||g.c===c) && (!nq || srNorm(T(g.t)+' '+T(g.d)+' '+(g.v||[]).join(' ')).n.includes(nq)))
    .sort((a,b)=>T(a.t).localeCompare(T(b.t)));
  return list.map(g=>`<div class="gent" id="g-${g.k}"><span class="a">${g.ar}</span><b>${esc(T(g.t))}</b><div>${esc(T(g.d))}</div></div>`).join('') || `<div class="empty">—</div>`;
}
function glossView(k){
  const c=S._gc||'all', q=S._gq||'';
  after(()=>{
    const inp=$('#gq'); inp && inp.addEventListener('input',e=>{ S._gq=e.target.value; $('#glist').innerHTML=glossList(S._gq, S._gc||'all'); });
    $$('[data-gc]').forEach(b=>b.onclick=()=>{ S._gc=b.dataset.gc; render(); });
    if(k){ const el=$('#g-'+k); if(el){ el.classList.add('hl'); setTimeout(()=>el.scrollIntoView({block:'center',behavior:'smooth'}),80); } }
  });
  return `<div class="h1">📖 ${T(L('Glosari istilah','Glossary'))}</div>
  <div class="muted small">${T(L('Istilah yang selalu didengar dalam kursus & semasa umrah. Tekan istilah bergaris dalam app untuk maksud ringkas.','Terms you will hear in classes and during Umrah. Tap an underlined term anywhere in the app for a quick meaning.'))}</div>
  <input type="search" id="gq" style="margin-top:10px" placeholder="${T(L('Cari istilah… (cth: miqat)','Search terms… (e.g. miqat)'))}" value="${esc(q)}">
  <div class="chips" style="margin:10px 0 4px"><button class="chip ${c==='all'?'on':''}" data-gc="all">${u('all')}</button>${GLOSS_CATS.map(x=>`<button class="chip ${c===x.id?'on':''}" data-gc="${x.id}">${x.ic} ${T(x.t)}</button>`).join('')}</div>
  <div id="glist">${glossList(q,c)}</div>`;
}

/* ---------- Istilah boleh ditekan ---------- */
const GL_SKIP = new Set(['umrah','haji','rukun','wajib','sunat','tertib','kaabah','tawaf','saie','safa','marwah','ihram','zamzam','haid','ziarah','nusuk','mutawwif','musafir','jamak','qasar','nabawi','manasik','tawaf-sunat','tahallul','hadas']);
let _glRe=null, _glLang=null, _glMap=null;
function glBuild(){
  if(_glRe && _glLang===S.lang) return;
  _glMap={}; const vs=[];
  GLOSS.forEach(g=>{ if(GL_SKIP.has(g.k)) return;
    const base=[T(g.t).replace(/\s*\(.*?\)\s*/g,'').toLowerCase()].concat(g.v||[]);
    [...new Set(base)].filter(v=>v.length>2).forEach(v=>{ _glMap[v.toLowerCase()]=g.k; vs.push(v.toLowerCase()); });
  });
  vs.sort((a,b)=>b.length-a.length);
  _glRe=new RegExp('(^|[^\\p{L}\'])('+vs.map(v=>v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?=$|[^\\p{L}])','iu');
  _glLang=S.lang;
}
function glossify(root, used){
  if(!root || typeof GLOSS==='undefined') return; glBuild(); used=used||new Set();
  const blocks=root.querySelectorAll('.card.block li, .card.block p, .tipbox, .warnbox, .fx .bd, .note, p.muted, .jside li, .rcard .rc div');
  blocks.forEach(bl=>{
    const tw=document.createTreeWalker(bl, NodeFilter.SHOW_TEXT, {acceptNode:n=>n.parentElement.closest('.gl,.ar,.arabic,button,a,input,.glb')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
    const nodes=[]; while(tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach(nd=>{
      let txt=nd.nodeValue, guard=0;
      while(guard++<4){
        const m=_glRe.exec(txt); if(!m) break;
        const k=_glMap[m[2].toLowerCase()];
        const start=m.index+m[1].length, end=start+m[2].length;
        if(!k || used.has(k)){ txt=txt.slice(0,start)+'\u0000'.repeat(m[2].length)+txt.slice(end); continue; }
        used.add(k);
        const orig=nd.nodeValue; const before=orig.slice(0,start), word=orig.slice(start,end), rest=orig.slice(end);
        const sp=document.createElement('span'); sp.className='gl'; sp.dataset.gl=k; sp.textContent=word;
        const restNode=document.createTextNode(rest);
        nd.nodeValue=before; nd.after(sp, restNode);
        nd=restNode; txt=rest;
      }
    });
  });
}
const _afterRenderF = afterRender;
afterRender = function(r){ _afterRenderF(r); if(!(r.v==='learn' && r.a==='glosari') && r.v!=='search') glossify($('#view')); };
const _openSheetF = openSheet;
openSheet = function(html){ _openSheetF(html); glossify($('#sheetBody')); };

document.addEventListener('click', e=>{
  const g=e.target.closest('.gl');
  if(g){ e.stopPropagation();
    const old=$('.glb'); const same=old && old.dataset.k===g.dataset.gl; old && old.remove(); if(same) return;
    const x=GLOSS.find(z=>z.k===g.dataset.gl); if(!x) return;
    const b=document.createElement('div'); b.className='glb'; b.dataset.k=x.k;
    b.innerHTML=`<div class="row"><b>${esc(T(x.t))}</b><span class="a">${x.ar}</span></div><div>${esc(T(x.d))}</div><div class="glmore" data-go="learn/glosari/${x.k}">📖 ${T(L('Lihat dalam glosari','Open in glossary'))} ›</div>`;
    const host=g.closest('li, .tipbox, .warnbox, .bd, .note, p, .rc, div'); (host||g.parentElement).appendChild(b);
    return;
  }
  if(!e.target.closest('.glb')) $('.glb')?.remove();
}, true);

/* ---------- Peta Kaabah/Saie: doa berkaitan pada setiap titik + zon Rukun Yamani ---------- */
const MAP_DOA = {kaabah:{1:['istilam'],3:['multazam'],8:['rukun-yamani'],9:['solat-tawaf'],11:['niat-tawaf','istilam']},
                 saie:{1:['safa','zikir-safa'],2:['zikir-safa'],3:['lampu-hijau']},
                 nabawi:{1:['salam-nabi'],6:['baqi']}};
const _mapViewF = VIEWS.map;
VIEWS.map = (r)=>{
  let h=_mapViewF(r); const k=MAPS[r.a]?r.a:'kaabah'; const n=+(r.b||0); const ids=MAP_DOA[k]?.[n];
  if(ids && (S.mapMode||'rajah')==='rajah'){ const at=h.indexOf('<div class="legend');
    if(at>0) h=h.slice(0,at)+`<div class="h2" style="margin-top:12px">📿 ${T(L('Bacaan di sini','Recite here'))}</div>${ids.map(doaChip).join('')}`+h.slice(at); }
  return h;
};
const _mapSVGF = mapSVG;
mapSVG = function(k, sel, showAll){
  let s=_mapSVGF(k, sel, showAll);
  if(k==='kaabah'){ const at=s.indexOf('<g class="hs'); if(at>0) s=s.slice(0,at)+'<path d="M102 247 L214 247" stroke="#e6b422" stroke-width="7" stroke-linecap="round" opacity=".75"/>'+s.slice(at); }
  return s;
};

/* Foto cara pakai ihram perlu diperiksa oleh probeMedia (mod PWA) */
const _allFotosF = allFotos;
allFotos = function(){ return [..._allFotosF(), ...IHRAM_WEAR.map(x=>x.f)]; };
