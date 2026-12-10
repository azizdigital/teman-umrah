/* ============ CARIAN MENYELURUH (🔍 di header) ============ */

/* Normalisasi longgar: abaikan huruf besar, tanda ', baris Arab; th→t, dh→d, sh→s; ie→i; vokal+y→i; huruf berganda → satu */
function srNorm(s){
  s=String(s||''); let n='', map=[]; const low=s.toLowerCase();
  for(let i=0;i<low.length;i++){
    let c=low[i].normalize('NFD')[0];
    if(/[\u064B-\u065F\u0670'\u2018\u2019`\u02BC\u02BB]/.test(c)) continue;
    if(!/[a-z0-9\u0621-\u064A ]/.test(c)){ c=' '; }
    const last=n[n.length-1];
    if(c===' '){ if(!n.length || last===' ') continue; n+=' '; map.push(i); continue; }
    if(c==='h' && (last==='t'||last==='d'||last==='s')) continue;
    if(c==='y' && last && 'aeiou'.includes(last)) c='i';
    if(c==='e' && last==='i') continue;
    if(c===last) continue;
    n+=c; map.push(i);
  }
  return {n, map};
}
function srCollect(o, out){
  out=out||[];
  if(o==null) return out;
  if(typeof o==='string'){ if(!/[؀-ۿ]/.test(o) && !/\.(jpg|png|mp3)$/.test(o)) out.push(o); return out; }
  if(Array.isArray(o)){ o.forEach(x=>srCollect(x,out)); return out; }
  if(typeof o==='object'){ if('bm' in o && 'en' in o){ out.push(T(o)); return out; }
    for(const [k,v] of Object.entries(o)){ if(['id','f','img','e','ic','grp','audio','c','k','go','cat','who','src','ar','ar2','x','y'].includes(k)) continue; srCollect(v,out); } }
  return out;
}

const SR_GROUPS = [
 ['langkah','🧭',L('Langkah & Panduan','Steps & Guide')],
 ['doa','📿',L('Doa','Duas')],
 ['belajar','📘',L('Belajar & Fiqh','Learn & Fiqh')],
 ['tips','💡',L('Tips & info','Tips & info')],
 ['check','✅',L('Checklist','Checklist')],
 ['ziarah','🐪',L('Ziarah','Ziyarah')]
];
let _srIdx=null, _srLang=null;
function srIndex(){
  if(_srIdx && _srLang===S.lang) return _srIdx;
  const I=[]; const add=(g,ic,t,b,act)=>{ const tt=String(t||''), bb=String(b||''); I.push(Object.assign({g,ic,t:tt,b:bb,tn:srNorm(tt),bn:srNorm(bb)},act)); };
  STEPS.forEach((s,i)=>add('langkah',s.icon,`${T(L('Langkah','Step'))} ${i+1} · ${T(s.t)}`, srCollect([s.sum,s.blocks,s.tips]).join(' · '), {go:'guide/'+s.id}));
  IHRAM_RULES.forEach(r=>add('langkah','🚫',T(L('Pantang larang ihram','Ihram prohibitions')), T(r.t)+(r.ok?' · '+T(r.ok):''), {go:'guide/ihram'}));
  [['guide/women','🌸',L('Wanita & haid','Women & menses'),WOMEN_INFO],['guide/repeat','🔁',L('Umrah kedua & wada\'','Repeat Umrah & farewell'),REPEAT_INFO],['guide/prayer','🕌',L('Solat musafir','Travel prayers'),PRAYER_TRAVEL]]
    .forEach(([go,ic,t,arr])=>arr.forEach(x=>add('langkah',ic,T(t),T(x),{go})));
  Object.entries(MAPS).forEach(([k,m])=>m.pts.forEach(p=>add('langkah','🗺️',`${T(m.t)} · ${T(p[3])}`, T(p[4]), {go:`map/${k}/${p[0]}`})));
  add('langkah','👳',T(L('Cara pakai ihram','How to wear ihram')), srCollect([IHRAM_WEAR.map(x=>x.c),IHRAM_WEAR_NOTE,IHRAM_WOMEN]).join(' · '), {go:'guide/s1'});
  DOA.forEach(d=>add('doa','📿',T(d.t), [d.rumi, T(d.m), d.note?T(d.note):''].filter(Boolean).join(' · '), {doa:d.id}));
  FIQH.forEach(f=>add('belajar',f.ic,T(f.t), srCollect([f.s,f.sec,f.table]).join(' · '), {go:f.go||'learn/fiqh/'+f.id}));
  Object.values(FIELD).forEach(F=>F.li.forEach(x=>add('belajar',x.ic,`${T(F.t)} · ${T(x.q)}`, T(x.a), {go:'learn/fiqh/masalah'})));
  GLOSS.forEach(g=>add('belajar','📖',`${T(L('Glosari','Glossary'))} · ${T(g.t)}`, T(g.d)+' '+(g.v||[]).join(' '), {go:'learn/glosari/'+g.k}));
  if(typeof LEARN_NEW!=='undefined'){ const src={jq:JQ,veh:VEH,jenazah:JENAZAH,sujud:SUJUD,arab:ARAB};
    Object.entries(LEARN_NEW).forEach(([k,x])=>add('belajar',x.e,T(x.t), srCollect([x.d, src[k]]).join(' · '), {go:'learn/'+k})); }
  MUSTAJAB.forEach(m=>add('belajar','🤲',T(L('Tempat mustajab doa','Places where dua is answered')), T(m), {go:'learn/mustajab'}));
  TIPS.forEach(t=>add('tips','💡',T(t.t),'', {tip:t}));
  NEWS.forEach(n=>add('tips',n.icon,T(n.t),T(n.d),{go:'news'}));
  SCAMS.forEach(n=>add('tips',n.icon,T(n.t),T(n.d),{go:'mod/scam'}));
  PREP.forEach(c=>add('check','✅',T(c.t), c.tip?T(c.tip):'', {go:'check/prep/'+c.g}));
  PACK.forEach(c=>add('check','🧳',T(c.t), c.tip?T(c.tip):'', {go:'check/pack'}));
  LEGS.forEach(l=>l.groups.forEach(g=>g.items.forEach(x=>{ if(x!==FINAL) add('check','🛫',`${l.code} · ${T(x.t)}`, x.tip?T(x.tip):'', {go:'check/leg/'+l.id}); })));
  ZIARAH.forEach(z=>add('ziarah',z.e||'📍',T(z.t), srCollect(z).join(' · '), {go:'ziarah/p/'+z.id}));
  _srIdx=I; _srLang=S.lang; return I;
}
function srPos(h,qq){ if(qq.length>=5) return h.indexOf(qq); let p=-1; while((p=h.indexOf(qq,p+1))>=0){ if(p===0||h[p-1]===' ') return p; } return -1; }
function srHL(orig, nn, p, len){
  const a=nn.map[p], b=nn.map[p+len-1]+1;
  return {a,b};
}
function srSnippet(item, q){
  const src=item.b; if(!src) return '';
  let p=srPos(item.bn.n,q);
  if(p<0) return esc(src.length>110?src.slice(0,110)+'…':src);
  const {a,b}=srHL(src,item.bn,p,q.length);
  const s0=Math.max(0,a-45), s1=Math.min(src.length,b+70);
  return (s0>0?'…':'')+esc(src.slice(s0,a))+'<mark>'+esc(src.slice(a,b))+'</mark>'+esc(src.slice(b,s1))+(s1<src.length?'…':'');
}
function srTitle(item,q){
  const p=srPos(item.tn.n,q); if(p<0) return esc(item.t);
  const {a,b}=srHL(item.t,item.tn,p,q.length);
  return esc(item.t.slice(0,a))+'<mark>'+esc(item.t.slice(a,b))+'</mark>'+esc(item.t.slice(b));
}
function srRun(raw){
  let q=srNorm(raw).n.trim(); if(q.length<2) return {q, res:[]};
  [['miqot','miqat'],['meqat','miqat'],['umroh','umrah'],['umra ','umrah '],['salat','solat'],['hajarul','hajar'],['dua','doa'],['tahalul','tahalul'],['mekah','makah'],['mecca','makah'],['medina ','madinah ']].forEach(([a,b])=>{ q=(' '+q+' ').replace(new RegExp(' '+a+' ','g'),' '+b+' ').trim(); if(q===a.trim()) q=b.trim(); });
  const I=srIndex(); let res=[];
  const pos=srPos;
  const score=(it,qq)=>{ const t=pos(it.tn.n,qq), b=pos(it.bn.n,qq); if(t<0&&b<0) return 0;
    let s=0; if(t>=0) s+=10+(t===0||it.tn.n[t-1]===' '?5:0); if(b>=0) s+=2+(b===0||it.bn.n[b-1]===' '?1:0); return s; };
  I.forEach((it,i)=>{ const s=score(it,q); if(s) res.push({it,s,i}); });
  if(!res.length || q.includes(' ')){ // cuba tanpa jarak: "zam zam" ↔ "zamzam"
    const qq=q.replace(/ /g,'');
    I.forEach((it,i)=>{ const t=it.tn.n.replace(/ /g,''), b=it.bn.n.replace(/ /g,''); if((t.includes(qq)||b.includes(qq)) && !res.some(r=>r.i===i)) res.push({it,s:t.includes(qq)?10:2,i}); });
  }
  res.sort((x,y)=>y.s-x.s || x.i-y.i);
  return {q, res};
}
function srAlt(raw){
  const q=srNorm(raw).n.trim(); const typed=String(raw).trim().toLowerCase();
  const alts=[["saie","sa'i","sa'ie"],["tawaf","thawaf"],["zamzam","zam zam"],["solat","salat","sholat","shalat"],["wuduk","wudhu","wudu"],["miqat","miqot","meeqat"],["umrah","umroh"],["idtiba'","idhtiba'"],["tahallul","tahalul"]];
  for(const g of alts) if(g.some(x=>srNorm(x).n===q)) return g.filter(x=>x!==typed).join(', ');
  return '';
}
function srRender(){
  const raw=S._sq||''; const g=S._sg||'all';
  const {q,res}=srRun(raw);
  const box=$('#sres'), chips=$('#sgrp'), meta=$('#smeta'); if(!box) return;
  if(q.length<2){ chips.innerHTML=''; meta.innerHTML='';
    box.innerHTML=`<div class="srhint">${T(L('Taip sekurang-kurangnya 2 huruf. Contoh:','Type at least 2 letters. Try:'))}<div class="chips" style="margin-top:8px">${['miqat','sai','hajar aswad','haid','dam','raudhah','jamak','zamzam'].map(x=>`<button class="chip" data-sq="${x}">${x}</button>`).join('')}</div></div>`;
    return; }
  const cnt={}; res.forEach(r=>cnt[r.it.g]=(cnt[r.it.g]||0)+1);
  const alt=srAlt(raw);
  meta.innerHTML = `${alt?`${T(L('Turut mencari','Also matching'))}: <b>${esc(alt)}</b> · `:''}${res.length} ${T(L('hasil','results'))}`;
  chips.innerHTML = `<button class="chip ${g==='all'?'on':''}" data-sg="all">${u('all')} ${res.length}</button>`+SR_GROUPS.filter(x=>cnt[x[0]]).map(([id,ic,t])=>`<button class="chip ${g===id?'on':''}" data-sg="${id}">${ic} ${T(t)} ${cnt[id]}</button>`).join('');
  if(!res.length){ box.innerHTML=`<div class="empty">${T(L('Tiada hasil. Cuba perkataan lain.','No results. Try another word.'))}</div>`; return; }
  const out=[]; window._srList=[];
  SR_GROUPS.forEach(([id,ic,t])=>{
    if(g!=='all' && g!==id) return; const list=res.filter(r=>r.it.g===id); if(!list.length) return;
    const lim = g==='all'?4:200;
    out.push(`<div class="grp"><span>${ic} ${T(t)}</span><span>${list.length}</span></div>`);
    list.slice(0,lim).forEach(r=>{ const it=r.it; const n=window._srList.push(it)-1;
      out.push(`<div class="res" data-sr="${n}"><span class="ri">${it.ic}</span><div><b>${srTitle(it,q)}</b>${it.b?`<small>${srSnippet(it,q)}</small>`:''}</div></div>`); });
    if(list.length>lim) out.push(`<button class="srmore" data-sg="${id}">${T(L('Lihat semua','See all'))} ${list.length} ›</button>`);
  });
  box.innerHTML=out.join('');
}
VIEWS.search = ()=>{
  after(()=>{
    $('#sub').textContent=T(L('Cari','Search'));
    const inp=$('#sq'); inp.addEventListener('input',e=>{ S._sq=e.target.value; S._sg='all'; srRender(); });
    $('#sqx').onclick=()=>{ S._sq=''; inp.value=''; srRender(); inp.focus(); };
    $('#view .view').addEventListener('click',e=>{
      const c=e.target.closest('[data-sg]'); if(c){ S._sg=c.dataset.sg; srRender(); window.scrollTo(0,0); return; }
      const x=e.target.closest('[data-sq]'); if(x){ S._sq=x.dataset.sq; inp.value=S._sq; srRender(); return; }
      const r=e.target.closest('[data-sr]'); if(r){ const it=window._srList[+r.dataset.sr]; if(!it) return;
        if(it.doa) return openDoa(it.doa);
        if(it.tip){ const tc=TIP_CATS.find(z=>z.id===it.tip.cat); return openSheet(`<div class="h2" style="margin-top:0">💡 ${tc?T(tc.t):u('tips')}</div><div class="tipbox">${esc(T(it.tip.t))}</div><button class="btn ghost block" data-go="tips/${it.tip.cat}" style="margin-top:10px">${T(L('Semua tips kategori ini','All tips in this category'))} ›</button>`); }
        if(it.go) go(it.go); }
    });
    srRender(); if(!S._sq) inp.focus();
  });
  return `<div class="srbar"><input type="search" id="sq" placeholder="${T(L('Cari doa, langkah, tips, tempat, istilah…','Search duas, steps, tips, places, terms…'))}" value="${esc(S._sq||'')}" autocomplete="off"><button class="iconbtn" id="sqx" aria-label="Clear">✕</button></div>
  <div class="small muted" id="smeta" style="margin:6px 2px"></div>
  <div class="chips" id="sgrp" style="margin:4px 0"></div>
  <div id="sres"></div>`;
};
