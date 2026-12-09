/* ============ ZIARAH v2: depan ikut kawasan · halaman kawasan · tempat seimbang · peta Hijrah kitab lama ============ */
const zTitleMain = g => T(g.t).split(' — ')[0];
const zTitleSub  = g => (T(g.t).split(' — ')[1]||'');
function zBar(R, g, v3){
  return `<div class="zbar"><button class="bk" data-go="ziarah">‹ ${T(L('Ziarah','Ziarah'))}</button>
   <span class="crumb">${R?`${R.e} ${esc(T(R.t))}`:''}${g?` › <a data-go="ziarah/g/${g.id}">${esc(zTitleMain(g))}</a>`:''}</span>${v3?`<button class="v3c" data-v360="${v3}">🌐 360°</button>`:''}</div>`;
}
function zAreaCard(g){
  const L1=ZIARAH.filter(z=>z.grp===g.id); const n=L1.length, st=L1.filter(z=>S.stamps[z.id]).length;
  const fs=[...new Set(L1.map(z=>z.f))].slice(0,4);
  return `<div class="acard" data-go="ziarah/g/${g.id}" style="--zc:${ZCOL[g.reg]}"><div class="acol n${fs.length}">${fs.map(f=>`<div>${photo(f,g.e,'fill','')}</div>`).join('')}</div>
   <div class="at"><b>${g.e} ${esc(zTitleMain(g))}</b>${zTitleSub(g)?`<small class="sub">${esc(zTitleSub(g))}</small>`:''}<small>${n} ${T(L('tempat','places'))}${st?` · 🛂 ${st}`:''}</small></div></div>`;
}
function zFront(){
  return `<div class="banner zban2">${photo('tempat-jabal-nur.jpg','🐪','fill',T(L('Jabal Nur','Jabal an-Nur')))}<div class="bshade"></div>
     <div class="btxt"><div class="h1" style="margin:0">🐪 ${T(L('Ziarah & Sirah','Ziarah & Sirah'))}</div>
     <div class="small" style="opacity:.92">${ZIARAH.length} ${T(L('tempat','places'))} · ${T(L('Makkah, Taif, Hijrah, Madinah, Badar & Al-\'Ula','Makkah, Taif, Hijrah, Madinah, Badr & Al-\'Ula'))}</div></div></div>
   <div class="zhead">${passRing()}${tahukah()}</div>
   <div class="card" style="margin-top:12px"><div class="v3front"><span style="font-size:30px">🌐</span><div><b>${T(L('Lawatan maya 360° & 3D','Virtual tour 360° & 3D'))}</b><div class="small muted">${T(L('Lihat tempat suci dari dekat. 📴 3D Kaabah boleh tanpa internet.','See the holy sites up close. 📴 3D Kaaba works offline.'))}</div></div></div>
    <div class="bt3">${[['kaabah','🕋',L('Kaabah','Kaaba')],['haram','🕌',L('Masjidil Haram','Masjid al-Haram')],['nabawi','🌙',L('Masjid Nabawi','Prophet\'s Mosque')],['arafah','⛰️',L('Arafah','Arafah')],['jamarat','🪨',L('Jamarat','Jamarat')]].map(([k,e,t])=>`<button class="btn ghost sm" data-v360="${k}">${e} ${T(t)}</button>`).join('')}</div></div>
   ${ZREG.map(R=>{ const gs=ZGRP.filter(g=>g.reg===R.id); const n=ZIARAH.filter(z=>gs.some(g=>g.id===z.grp)).length;
     return `<section class="zreg2" style="--zc:${ZCOL[R.id]}"><div class="rhd"><span class="zdot">${R.e}</span><div><b>${esc(T(R.t))}</b><small>${esc(T(R.d))}</small></div>${R.id==='hijrah'?'':`<span class="n">${n}</span>`}</div>
      ${R.id==='hijrah' ? petaTeaser() : false ? `<div class="card hteaser2" data-go="ziarah/hijrah"><div class="hmini">${hijrahKitab(-1,true)}</div><div><b>${T(L('Jalan Hijrah 622M','The Hijrah route, 622 CE'))}</b><div class="small muted">${T(L('8 hentian · ±450 km · peta gaya kitab lama','8 stops · ~450 km · old-manuscript style map'))}</div><span class="btn sm" style="margin-top:8px">${T(L('Buka peta','Open map'))} ›</span></div></div>`
        : `<div class="agrid">${gs.map(zAreaCard).join('')}</div>`}</section>`; }).join('')}
   <div class="warnbox small">${T(L('Kisah sirah diringkaskan. Tempat bertanda ⚠️ belum dapat dipastikan — sila semak dengan mutawwif. Untuk hukum, rujuk ustaz.','Sirah stories are summarised. Places marked ⚠️ are unconfirmed — check with your mutawwif. For rulings, ask an ustaz.'))}</div>
   ${footer()}`;
}
function zArea(gid){
  const g=zGrp(gid); if(!g) return zFront(); const R=ZREG.find(x=>x.id===g.reg);
  const L1=ZIARAH.filter(z=>z.grp===g.id);
  return `${zBar(R)}<div class="h1" style="margin:4px 0 2px">${g.e} ${esc(zTitleMain(g))}</div>${zTitleSub(g)?`<div class="muted small">${esc(zTitleSub(g))}</div>`:''}
   <div class="small muted" style="margin:4px 0 12px">${L1.length} ${T(L('tempat','places'))} · 🛂 ${L1.filter(z=>S.stamps[z.id]).length}</div>
   <div class="plist">${L1.map(z=>`<div class="prow" data-go="ziarah/p/${z.id}" style="--zc:${ZCOL[g.reg]}"><div class="pt">${photo(z.f,z.e,'fill','')}</div>
     <div class="pb"><b>${z.e} ${esc(T(z.t))}</b><small>${esc(T(z.lead))}</small></div><span class="st">${S.stamps[z.id]?'🛂':'›'}</span></div>`).join('')}</div>
   ${zNeighbours(g)}`;
}
function zNeighbours(g){
  const gs=ZGRP.filter(x=>x.reg===g.reg); const i=gs.indexOf(g);
  return `<div class="row" style="margin-top:14px">${i>0?`<button class="btn ghost" data-go="ziarah/g/${gs[i-1].id}">‹ ${esc(zTitleMain(gs[i-1]))}</button>`:''}<div class="spacer"></div>${i<gs.length-1?`<button class="btn ghost" data-go="ziarah/g/${gs[i+1].id}">${esc(zTitleMain(gs[i+1]))} ›</button>`:''}</div>`;
}
function zPlace2(id){
  const z = zById(id); if(!z) return zFront();
  const g=zGrp(z.grp), R=ZREG.find(x=>x.id===g.reg);
  const list = ZIARAH.filter(x=>x.grp===z.grp); const i=list.indexOf(z);
  const reg = zReg(z); const st=S.stamps[z.id];
  const mapQ = encodeURIComponent(z.q || T(z.t).replace(/\(.*?\)/g,'') + (reg==='taif'?' Taif':reg==='madinah'?' Madinah':reg==='makkah'?' Makkah':''));
  after(()=>{ const b=$('#stampBtn'); if(b) b.onclick=()=>{ if(S.stamps[z.id]) delete S.stamps[z.id]; else { S.stamps[z.id]=new Date().toISOString().slice(0,10); vib([20,40,30]); } save();
      if(S.stamps[z.id]){ const s=document.createElement('div'); s.className='bigstamp'; s.innerHTML=`<div>🛂<b>${esc(T(z.t))}</b><small>${S.stamps[z.id]}</small></div>`; document.body.appendChild(s); setTimeout(()=>{ s.remove(); render(); },1400); } else render(); }; });
  const v3=V360_PLACE[z.id];
  const cards=[
    `<div class="card zk"><h3>📜 ${T(L('Kisah Sirah','The Story'))}</h3><div class="tl">${z.story.map((s,k)=>`<div class="tli"><span class="tln">${k+1}</span><div>${esc(T(s))}</div></div>`).join('')}</div></div>`,
    z.ghazwah?`<div class="card zk"><h3>🛡️ ${T(L('Senarai 27 Ghazwah','The 27 Ghazawat'))}</h3><div class="gzw">${GHAZWAH.map(([y,n],k)=>`<div><i>${k+1}</i><b>${esc(n)}</b><small>${y}</small></div>`).join('')}</div></div>`:'',
    z.fact?`<div class="tahu solo zk"><span class="tbulb">💡</span><div><b>${T(L('Fakta','Fact'))}</b><div>${esc(T(z.fact))}</div></div></div>`:'',
    z.ayah?`<div class="ayah zk"><div class="ar">${z.ayah.ar}</div><div class="m">${esc(T(z.ayah.m))}</div><small>— ${esc(z.ayah.ref)}</small></div>`:'',
    z.lesson?`<div class="card zk"><h3>🌱 ${T(L('Pengajaran','Lessons'))}</h3><div class="list">${z.lesson.map(x=>`<div class="li"><span class="ic">✨</span><div>${esc(T(x))}</div></div>`).join('')}</div></div>`:'',
    z.tip?`<div class="card zk"><h3>🧳 ${T(L('Tips ziarah','Visiting tips'))}</h3><div class="tipbox" style="margin:0">${esc(T(z.tip))}</div></div>`:'',
    (()=>{ const d=zDoaLinks(z.id); return d?`<div class="card zk zdoa">${d.replace('<div class="h2">','<h3>').replace('</div>','</h3>')}</div>`:''; })(),
    v3?`<div class="card zk"><h3>🌐 ${T(L('Lihat 360° & 3D','View 360° & 3D'))}</h3><div class="v3prev" data-v360="${v3}">${photo(z.f,z.e,'fill','')}<span>🌐 ${T(L('Buka paparan 360°','Open 360° view'))}</span></div><div class="small muted" style="margin-top:6px">${T(L('Perlu internet','Needs internet'))}</div></div>`:'',
    `<div class="card zk"><div class="zbtns" style="margin:0"><a class="btn ghost" href="https://www.google.com/maps/search/?api=1&query=${mapQ}" target="_blank" rel="noopener">📍 ${T(L('Lihat di peta','View on map'))}</a>
      <button class="btn ${st?'ghost':''}" id="stampBtn">${st?T(L('✓ Sudah dicop — batal','✓ Stamped — undo')):T(L('🛂 Dah sampai — cop pasport','🛂 I\'m here — stamp passport'))}</button></div></div>`
  ].filter(Boolean);
  return `${zBar(R,g,v3)}
   <div class="banner zpban" style="--zc:${ZCOL[reg]}">${photo(z.f, z.e, 'fill', T(z.t))}<div class="bshade"></div>
    <div class="btxt"><span class="tag" style="background:var(--zc);color:#fff">${g.e} ${esc(zTitleMain(g))}</span>
    <div class="h1" style="margin:6px 0 0">${z.e} ${esc(T(z.t))}</div></div>${st?`<div class="stampmark">🛂 ${st}</div>`:''}</div>
   <p class="lead">${esc(T(z.lead))}</p>
   ${z.quick?`<div class="qfacts stag">${z.quick.map(([ic,a,b])=>`<div><span>${ic}</span><small>${esc(T(a))}</small><b>${esc(T(b))}</b></div>`).join('')}</div>`:''}
   <div class="zmas">${cards.join('')}</div>
   <div class="row" style="margin-top:6px">
    ${i>0?`<button class="btn ghost" data-go="ziarah/p/${list[i-1].id}">‹ ${esc(T(list[i-1].t)).slice(0,24)}</button>`:''}<div class="spacer"></div>
    ${i<list.length-1?`<button class="btn ghost" data-go="ziarah/p/${list[i+1].id}">${esc(T(list[i+1].t)).slice(0,24)} ›</button>`:''}
   </div>`;
}

/* ---------- Peta Hijrah gaya kitab lama (geografi sebenar, lat/long) ---------- */
const HJ_BOX={lo0:37.7,lo1:40.6,la0:20.9,la1:24.95,W:100,H:140};
const hjP=(lo,la)=>[ (lo-HJ_BOX.lo0)/(HJ_BOX.lo1-HJ_BOX.lo0)*HJ_BOX.W, (HJ_BOX.la1-la)/(HJ_BOX.la1-HJ_BOX.la0)*HJ_BOX.H ];
/* koordinat hentian (anggaran laluan sirah); 6–8 dijarakkan sedikit supaya jelas (Quba'–Madinah hanya ±5 km) */
const HJ_STOPS=[[39.826,21.423,0,0],[39.85,21.33,4,3],[39.10,21.78,0,0],[39.06,22.30,0,0],[39.28,22.78,0,0],[39.617,24.39,-1,3],[39.60,24.45,4,0],[39.611,24.50,0,-3]];
const HJ_WAY={4:[[39.08,23.25],[39.22,23.75],[39.45,24.15]]}; /* titik laluan antara 5 → 6 */
function hjPts(){ return HJ_STOPS.map(([lo,la,dx,dy])=>{ const [x,y]=hjP(lo,la); return [x+dx,y+dy]; }); }
function hjPath(){ const P=hjPts(); let d=`M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; P.forEach((p,i)=>{ if(i) d+=` L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; (HJ_WAY[i]||[]).forEach(([lo,la])=>{ const [x,y]=hjP(lo,la); d+=` L${x.toFixed(1)} ${y.toFixed(1)}`; }); }); return d; }
function hijrahKitab(sel, mini){
  const P=hjPts();
  const coast=[[39.25,20.9],[39.17,21.3],[39.15,21.55],[39.05,21.8],[38.98,22.2],[39.05,22.6],[38.95,22.95],[38.75,23.3],[38.5,23.6],[38.25,23.85],[38.05,24.1],[37.85,24.35],[37.6,24.7],[37.4,25]].map(([a,b])=>hjP(a,b));
  const sea='M-5 -5 L'+coast.slice().reverse().map(p=>p.map(v=>v.toFixed(1)).join(' ')).join(' L')+' L-5 145 Z';
  const cd='M'+coast.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join(' L');
  const mts=[[39.9,22.3],[40.15,22.9],[39.95,23.4],[40.2,23.95],[39.8,23.0],[40.05,21.9],[39.55,23.7],[40.3,22.45],[40.35,23.5],[39.7,22.6],[40.0,24.3],[39.45,21.9]].map(([a,b])=>hjP(a,b));
  const names=[T(L('Makkah','Makkah')),T(L('Gua Thur','Thawr')),'','','',"Quba'",'',T(L('Madinah','Madinah'))];
  const [cx,cy]= sel>=0? P[sel] : P[0];
  return `<svg class="hjk ${mini?'mini':''}" viewBox="0 0 100 140" aria-label="Hijrah map">
   <defs><radialGradient id="hjpar" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#f4e4bc"/><stop offset=".7" stop-color="#e8cf98"/><stop offset="1" stop-color="#c9a466"/></radialGradient>
   <pattern id="hjwv" width="8" height="5" patternUnits="userSpaceOnUse"><path d="M0 3 Q2 1 4 3 T8 3" fill="none" stroke="#5a7a8a" stroke-width=".35" opacity=".6"/></pattern></defs>
   <rect width="100" height="140" fill="url(#hjpar)"/>
   <path d="${sea}" fill="#a9c2c0" opacity=".55"/><path d="${sea}" fill="url(#hjwv)"/>
   <path d="${cd}" fill="none" stroke="#4a3a28" stroke-width=".8"/>
   ${mini?'':`<text x="10" y="74" class="hjsea" transform="rotate(-62 10 74)">${T(L('Laut Merah','Red Sea'))}</text>`}
   ${mts.map(([x,y])=>`<path d="M${(x-3).toFixed(1)} ${(y+2).toFixed(1)} L${x.toFixed(1)} ${(y-3).toFixed(1)} L${(x+3).toFixed(1)} ${(y+2).toFixed(1)}" class="hjmt"/><path d="M${x.toFixed(1)} ${(y-3).toFixed(1)} L${(x+1.1).toFixed(1)} ${(y+2).toFixed(1)}" class="hjmt2"/>`).join('')}
   <g class="hjdots">${Array.from({length:70},(_,i)=>`<circle cx="${(i*37)%95+3}" cy="${(i*53)%132+4}" r=".33"/>`).join('')}</g>
   <path id="hjroute" d="${hjPath()}" class="hjroute"/>
   ${P.map(([x,y],i)=>`<g class="hjs ${i===sel?'sel':''}" data-hj="${i}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${mini?2.6:3}"/>${mini?'':`<text x="${x.toFixed(1)}" y="${(y+1.1).toFixed(1)}" class="hjn">${i+1}</text>`}</g>
     ${!mini&&names[i]?`<text x="${(x+(i===5?-4.6:4.6)).toFixed(1)}" y="${(y+1.3).toFixed(1)}" class="hjl" text-anchor="${i===5?'end':'start'}">${esc(names[i])}</text>`:''}`).join('')}
   <g id="hjcamel" class="hjcamel" style="transform:translate(${cx.toFixed(1)}px,${(cy-5).toFixed(1)}px)"><text font-size="${mini?10:8}" text-anchor="middle">🐪</text></g>
   ${mini?'':`<g transform="translate(13 20)"><circle r="6.5" fill="none" stroke="#5a3d22" stroke-width=".4"/><path d="M0 -7.5 L1.3 0 L0 7.5 L-1.3 0 Z" fill="#5a3d22"/><text y="-8.6" class="hjl" text-anchor="middle" style="font-style:normal">U</text></g>
   <g transform="translate(7 131)"><rect width="${(100/(HJ_BOX.lo1-HJ_BOX.lo0)/1.03).toFixed(1)}" height="1.4" fill="#3b2412"/><text y="-1.3" class="hjs2">0</text><text x="${(100/(HJ_BOX.lo1-HJ_BOX.lo0)/1.03).toFixed(1)}" y="-1.3" class="hjs2" text-anchor="end">100 km</text></g>
   <text x="50" y="9" class="hjtt" text-anchor="middle">${T(L('Jalan Hijrah · 622M','The Hijrah Route · 622 CE'))}</text>`}
   <rect x="1" y="1" width="98" height="138" fill="none" stroke="#6b4a2a" stroke-width="1.2"/><rect x="2.5" y="2.5" width="95" height="135" fill="none" stroke="#6b4a2a" stroke-width=".3"/>
  </svg>`;
}
function hijrahView2(){
  const sel = S._hj ?? 0;
  after(()=>{
    const P=hjPts(); const cam=$('#hjcamel'); let anim=null;
    const setSel=(i,move=true)=>{ S._hj=i; $$('.hjs').forEach((g,j)=>g.classList.toggle('sel',i===j)); $$('.hstep').forEach((x,j)=>x.classList.toggle('on',i===j));
      if(move&&cam) cam.style.transform=`translate(${P[i][0]}px,${P[i][1]-5}px)`;
      const c=$('#hjcard'); if(c){ const s=HIJRAH.steps[i]; c.innerHTML=`<div class="row"><span class="chip on">${i+1}</span><b>${s.e} ${esc(T(s.t))}</b></div><div class="small" style="margin-top:6px">${esc(T(s.d))}</div>`; } };
    const stop=()=>{ if(anim){ cancelAnimationFrame(anim); anim=null; cam&&cam.classList.remove('run'); $('#hjPlay').textContent='▶ '+T(L('Perjalanan penuh','Full journey')); } };
    $$('.hjs').forEach(g=>g.onclick=()=>{ stop(); setSel(+g.dataset.hj); });
    $$('.hstep').forEach((x,i)=>x.onclick=()=>{ stop(); setSel(i); $('#hjmap').scrollIntoView({behavior:'smooth',block:'nearest'}); });
    $('#hjPrev').onclick=()=>{ stop(); setSel(Math.max(0,(S._hj||0)-1)); };
    $('#hjNext').onclick=()=>{ stop(); setSel(Math.min(P.length-1,(S._hj||0)+1)); };
    $('#hjPlay').onclick=()=>{ if(anim){ stop(); return; }
      const path=$('#hjroute'), len=path.getTotalLength(); const stopsAt=P.map(([x,y])=>{ let best=0,bd=1e9; for(let l=0;l<=len;l+=0.5){ const q=path.getPointAtLength(l); const d=(q.x-x)**2+(q.y-y)**2; if(d<bd){bd=d;best=l;} } return best; });
      const dur=14000, t0=performance.now(); cam.classList.add('run'); $('#hjPlay').textContent='⏸ '+T(L('Berhenti','Stop')); setSel(0,false);
      const step=t=>{ const k=Math.min(1,(t-t0)/dur), l=k*len, q=path.getPointAtLength(l); cam.style.transform=`translate(${q.x}px,${q.y-5}px)`;
        let cur=0; stopsAt.forEach((s,i)=>{ if(l>=s-0.5) cur=i; }); if(cur!==S._hj) setSel(cur,false);
        if(k<1) anim=requestAnimationFrame(step); else { anim=null; cam.classList.remove('run'); $('#hjPlay').textContent='▶ '+T(L('Perjalanan penuh','Full journey')); } };
      anim=requestAnimationFrame(step); };
    setSel(sel);
  });
  const R=ZREG.find(x=>x.id==='hijrah');
  return `${zBar(R)}<div class="h1" style="margin:4px 0 8px">🐪 ${T(L('Hijrah Rasulullah ﷺ','The Hijrah of the Prophet ﷺ'))}</div>
   <div class="hwrap2"><div class="hjcol"><div class="hjframe" id="hjmap">${hijrahKitab(sel,false)}</div>
     <div class="segx hjbtn"><button id="hjPrev">◀ ${T(L('Sebelum','Prev'))}</button><button class="on" id="hjPlay">▶ ${T(L('Perjalanan penuh','Full journey'))}</button><button id="hjNext">${T(L('Seterus','Next'))} ▶</button></div>
     <div class="card" id="hjcard" style="border-color:var(--acc)"></div>
     <div class="small muted" style="text-align:center;margin-top:6px">${T(L('Kedudukan ikut peta sebenar; laluan tepat ialah anggaran ahli sirah. Quba\'–Madinah dijarakkan supaya jelas.','Positions follow the real map; the exact route is the sirah historians\' estimate. Quba\'–Madinah spread out for clarity.'))}</div></div>
   <div><div class="tipbox">${esc(T(HIJRAH.intro))}</div>
   <div class="tl stag">${HIJRAH.steps.map((s,i)=>`<div class="hstep tli"><span class="tln">${i+1}</span><div><b>${s.e} ${esc(T(s.t))}</b><div class="small">${esc(T(s.d))}</div></div></div>`).join('')}</div></div></div>
   <div class="h2">🌱 ${T(L('Pengajaran','Lessons'))}</div><div class="card list">${HIJRAH.lesson.map(x=>`<div class="li"><span class="ic">✨</span><div>${esc(T(x))}</div></div>`).join('')}</div>
   <div class="h2">📍 ${T(L('Tempat berkaitan','Related places'))}</div>
   <div class="zrow">${['thur','quba','jumuah','abu-ayub','iziq'].map(zById).filter(Boolean).map(zCard).join('')}</div>`;
}

const _ziarahV1 = VIEWS.ziarah;
VIEWS.ziarah = (r)=>{
  if(r.a==='p') return zPlace2(r.b);
  if(r.a==='g') return zArea(r.b);
  if(r.a==='hijrah') return hijrahView2();
  if(r.a==='pasport') return zBar(null)+_ziarahV1(r);
  if(r.a) return _ziarahV1(r);
  return zFront();
};
