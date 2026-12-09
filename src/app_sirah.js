/* ============ GARIS MASA KEHIDUPAN RASULULLAH ﷺ ============
   Laluan: #ziarah/sirah  ·  Paparan: menegak ikut fasa (v) / ular ringkas (s)
   Tekan peristiwa → kad butiran (sumber, khilaf ⚠️, pautan tempat ziarah) */
const srById = id => SIRAH.find(x=>x.id===id);
const srAge  = a => `${T(L('Umur','Age'))} ${a}`;
const srWhen = x => `${x.ce} · ${x.h}`;

function sirahTeaser(){
  const pk=['lahir','wahyu','hijrah','badar','fathmakkah','wafat'].map(srById);
  return `<div class="card srteaser" data-go="ziarah/sirah"><div class="srt-h"><span class="srt-ic">📜</span><div><b>${T(L('Garis Masa Kehidupan Rasulullah ﷺ','Timeline of the Prophet\'s ﷺ Life'))}</b>
    <div class="small muted">${SIRAH.length} ${T(L('peristiwa','events'))} · ${T(L('umur 0–63 · 571–632M','age 0–63 · 571–632 CE'))}</div></div><span class="chev">›</span></div>
    <div class="srt-strip">${pk.map(x=>`<span style="--pc:${SIRAH_PH[x.ph].c}"><i>${x.a}</i><small>${x.e}</small></span>`).join('<b></b>')}</div></div>`;
}

function sirahView(){
  const v=S.srView||'v';
  after(()=>{ document.querySelectorAll('[data-srv]').forEach(b=>b.onclick=()=>{ S.srView=b.dataset.srv; save(); render(); }); });
  return `${zBar(null)}
   <div class="srhero"><div class="h1" style="margin:0">📜 ${T(L('Garis Masa Kehidupan Rasulullah ﷺ','Timeline of the Prophet\'s ﷺ Life'))}</div>
    <div class="small muted">${SIRAH.length} ${T(L('peristiwa','events'))} · ${T(L('dari kelahiran hingga wafat baginda','from his birth to his passing'))}</div></div>
   <div class="segx srseg"><button class="${v==='v'?'on':''}" data-srv="v">📜 ${T(L('Penuh','Full'))}</button><button class="${v==='s'?'on':''}" data-srv="s">〰️ ${T(L('Ringkas','Overview'))}</button></div>
   <div class="srleg">${Object.values(SIRAH_PH).map(p=>`<span><i style="background:${p.c}"></i>${esc(T(p.t))}</span>`).join('')}<span>⚠️ ${T(L('khilaf tarikh','date disputed'))}</span><span>📍 ${T(L('tempat ziarah','ziarah site'))}</span></div>
   ${v==='s' ? sirahSnake() : sirahVert()}
   <div class="warnbox small">${T(L('Umur dikira dalam tahun Qamariah dan merupakan anggaran lazim dalam kitab sirah, jadi mungkin berbeza 1 tahun daripada sumber lain. Tarikh bertanda ⚠️ diperselisihkan ulama; tekan peristiwa untuk lihat pendapat lain dan sumbernya.','Ages are in lunar years and are the usual approximations in the sirah books, so they may differ by a year from other sources. Dates marked ⚠️ are disputed; tap an event to see other views and sources.'))}</div>
   ${footer()}`;
}

function sirahVert(){
  return Object.entries(SIRAH_PH).map(([k,p])=>{ const L1=SIRAH.filter(x=>x.ph===k);
    return `<section class="srph" style="--pc:${p.c}"><div class="srph-h"><span class="srph-e">${p.e}</span><div><b>${esc(T(p.t))}</b><small>${esc(T(p.r))} · ${L1.length} ${T(L('peristiwa','events'))}</small></div></div>
     <div class="srv">${L1.map((x,i)=>{ const prevA=i>0?L1[i-1].a:-1;
       return `<div class="sri" data-sr="${x.id}"><div class="sra ${x.a===prevA?'same':''}"><b>${x.a}</b><small>${T(L('umur','age'))}</small></div><div class="srdot">${x.e}</div>
        <div class="src"><div class="srm">${esc(srWhen(x))} · <span>${SIRAH_CAT[x.c].e} ${esc(T(SIRAH_CAT[x.c].t))}</span></div><b>${esc(T(x.t))}</b><p>${esc(T(x.d))}</p>
        ${(x.kh||x.z||x.go)?`<div class="srb">${x.kh?`<span class="kh">⚠️ ${T(L('Khilaf','Disputed'))}</span>`:''}${x.z?`<span>📍 ${x.z.length} ${T(L('tempat','sites'))}</span>`:''}${x.go?`<span>🗺️ ${T(L('Peta Hijrah','Hijrah map'))}</span>`:''}</div>`:''}</div></div>`; }).join('')}</div></section>`; }).join('');
}

function sirahCols(){ const w=Math.min(window.innerWidth, 1100); return w<480?5:w<760?6:w<1000?8:9; }
function sirahSnake(){
  const n=sirahCols(), rows=[];
  for(let i=0;i<SIRAH.length;i+=n) rows.push(SIRAH.slice(i,i+n));
  return `<div class="snk" style="--n:${n}">${rows.map((r,ri)=>{ const rev=ri%2===1, last=ri===rows.length-1;
    return `<div class="snr ${rev?'rev':''} ${last?'last':''} ${!last?(rev?'tl':'tr'):''}" style="--k:${r.length}">${r.map((x,k)=>{ const i=ri*n+k; const ph=SIRAH_PH[x.ph];
      return `<div class="snc" data-sr="${x.id}" style="--pc:${ph.c}">${i===0||SIRAH[i-1].ph!==x.ph?`<em class="snp">${ph.e} ${esc(T(ph.s))}</em>`:''}<div class="snb"><b>${x.a}</b>${x.kh?'<u>⚠️</u>':''}</div><span class="sne">${x.e}</span><small>${esc(T(x.t).replace(/\s*\(.*?\)/g,''))}</small></div>`; }).join('')}</div>`; }).join('')}</div>`;
}

function openSirah(id){
  const i=SIRAH.findIndex(x=>x.id===id); if(i<0) return; const x=SIRAH[i], ph=SIRAH_PH[x.ph], cat=SIRAH_CAT[x.c];
  const pv=SIRAH[i-1], nx=SIRAH[i+1];
  openSheet(`<div class="srsheet" style="--pc:${ph.c}">
   <div class="srs-top"><span class="srs-e">${x.e}</span><div><div class="srs-ph">${ph.e} ${esc(T(ph.t))} · ${cat.e} ${esc(T(cat.t))}</div><div class="h2" style="margin:2px 0 0">${esc(T(x.t))}</div></div></div>
   <div class="srs-when"><div><b>${x.a}</b><small>${T(L('Umur baginda','His age'))}</small></div><div><b>${esc(x.ce)}</b><small>${T(L('Masihi','CE'))}</small></div><div><b>${esc(x.h)}</b><small>${T(L('Hijri','Hijri'))}</small></div></div>
   <p class="srs-d">${esc(T(x.d))}</p>
   ${x.kh?`<div class="warnbox"><b>⚠️ ${T(L('Khilaf ulama','Scholarly difference'))}</b><div>${esc(T(x.kh))}</div></div>`:''}
   ${(x.z||x.go)?`<div class="h3s">📍 ${T(L('Tempat ziarah berkaitan','Related ziarah sites'))}</div><div class="srs-z">${(x.z||[]).map(id=>{ const z=zById(id); return z?`<div class="srz" data-go="ziarah/p/${z.id}"><div class="srzp">${photo(z.f,z.e,'fill','')}</div><b>${esc(T(z.t))}</b></div>`:''; }).join('')}
     ${x.go?`<div class="srz srz-go" data-go="${x.go}"><div class="srzp">${typeof hijrahKitab==='function'?`<div class="hmini">${hijrahKitab(-1,true)}</div>`:'<div class="ph fill"><div class="phfb"><span>🗺️</span></div></div>'}</div><b>${T(L('Peta perjalanan Hijrah','Hijrah route map'))}</b></div>`:''}</div>`:''}
   <div class="h3s">📚 ${T(L('Sumber','Sources'))}</div><div class="srs-src">${x.src.map(s=>`<span>${esc(s)}</span>`).join('')}</div>
   <div class="row" style="margin-top:14px">${pv?`<button class="btn ghost" data-srs="${pv.id}">‹ ${pv.a} · ${esc(T(pv.t)).slice(0,22)}…</button>`:''}<div class="spacer"></div>${nx?`<button class="btn ghost" data-srs="${nx.id}">${nx.a} · ${esc(T(nx.t)).slice(0,22)}… ›</button>`:''}</div>
  </div>`);
  $('#sheetBody').scrollTop=0;
}

document.addEventListener('click', e=>{
  const s=e.target.closest('[data-sr],[data-srs]'); if(!s) return;
  e.preventDefault(); e.stopPropagation(); openSirah(s.dataset.sr||s.dataset.srs);
}, true);
let srRz; window.addEventListener('resize',()=>{ if(route().v==='ziarah' && route().a==='sirah' && (S.srView||'v')==='s'){ clearTimeout(srRz); srRz=setTimeout(()=>{ if($('.snk')?.style.getPropertyValue('--n')!=String(sirahCols())) render(); },200); } });

/* sambung ke Ziarah: laluan #ziarah/sirah + kad di halaman depan Ziarah */
const _ziarahV2 = VIEWS.ziarah;
VIEWS.ziarah = r => r.a==='sirah' ? sirahView() : _ziarahV2(r);
const _zFront1 = zFront;
zFront = () => _zFront1().replace('<section class="zreg2"', sirahTeaser()+'<section class="zreg2"');
