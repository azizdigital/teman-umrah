/* ============================================================
   ZIARAH & SIRAH + 4 PANDUAN BELAJAR BARU
   ============================================================ */
if(!S.stamps) S.stamps = {};
/* Label butang navigasi: potong teks asal DAHULU (ikut aksara Unicode), baru escape — elak '&am' / '&qu' terpotong */
const navLbl = (s, n) => { const a = [...String(s ?? '')]; return esc(a.length > n ? a.slice(0, n).join('').trimEnd() + '…' : a.join('')); };
UI.ziarah = L('Ziarah','Ziarah');
TITLES.ziarah = 'ziarah';
const ZCOL = {makkah:'#c99a2e', taif:'#d9628f', hijrah:'#e07b2a', madinah:'#2f9a68', lain:'#b5653d'};
const zById = id => ZIARAH.find(z=>z.id===id);
const zGrp  = id => ZGRP.find(g=>g.id===id);
const zReg  = z => zGrp(z.grp).reg;
function zCard(z){
  const st = S.stamps[z.id];
  return `<div class="zc" data-go="ziarah/p/${z.id}" style="--zc:${ZCOL[zReg(z)]}">${photo(z.f, z.e, 'thumb', T(z.t))}
    ${st?'<span class="zstamp">✓</span>':''}
    <div class="zt"><b>${esc(T(z.t))}</b></div></div>`;
}
function passRing(){
  const n=ZIARAH.filter(z=>S.stamps[z.id]).length, t=ZIARAH.length;
  return `<div class="pass card" data-go="ziarah/pasport">
    ${ring(n/t, '', n, 'ziarah/pasport')}
    <div style="flex:1"><b>🛂 ${T(L('Pasport Ziarah','Ziarah Passport'))}</b>
    <div class="small muted">${T(L(`${n} daripada ${t} tempat telah dicop`,`${n} of ${t} places stamped`))}</div>
    <div class="bar" style="margin-top:6px"><i style="width:${n/t*100}%"></i></div></div><span class="chev">›</span></div>`;
}
function tahukah(){
  const i = (dayIndex() + (S._tkShift||0)) % TAHUKAH.length;
  after(()=>{ const b=$('#tkNext'); if(b) b.onclick=e=>{ e.stopPropagation(); S._tkShift=(S._tkShift||0)+1; const el=$('#tkTxt'); el.classList.remove('pop'); void el.offsetWidth; el.textContent=T(TAHUKAH[(dayIndex()+S._tkShift)%TAHUKAH.length]); el.classList.add('pop'); }; });
  return `<div class="tahu"><span class="tbulb">💡</span><div style="flex:1"><b>${T(L('Tahukah anda?','Did you know?'))}</b><div id="tkTxt" class="pop">${esc(T(TAHUKAH[i]))}</div></div><button class="mini" id="tkNext">↻</button></div>`;
}

VIEWS.ziarah = (r) => {
  if(r.a==='p') return zPlace(r.b);
  if(r.a==='hijrah') return hijrahView();
  if(r.a==='pasport') return passportView();
  const reg = S.zReg || '';
  const regs = ZREG.filter(x=>!reg || x.id===reg);
  return `<div class="banner zban">${photo('tempat-jabal-nur.jpg','🐪','fill',T(L('Jabal Nur','Jabal an-Nur')))}<div class="bshade"></div>
     <div class="btxt"><div class="h1" style="margin:0">🐪 ${T(L('Ziarah & Sirah','Ziarah & Sirah'))}</div>
     <div class="small" style="opacity:.92">${T(L('Kenali tempat, hayati kisahnya — dari Makkah ke Madinah.','Know the places, live their stories — from Makkah to Madinah.'))}</div></div></div>
   <div class="zhead">${passRing()}${tahukah()}</div>
   <div class="chips zchips"><button class="chip ${!reg?'on':''}" data-zreg="">✨ ${u('all')}</button>${ZREG.map(x=>`<button class="chip ${reg===x.id?'on':''}" data-zreg="${x.id}" style="--zc:${ZCOL[x.id]}">${x.e} ${T(x.t)}</button>`).join('')}</div>
   ${regs.map(R=>`<section class="zreg" style="--zc:${ZCOL[R.id]}">
      <div class="zrh"><span class="zdot">${R.e}</span><div><b>${T(R.t)}</b><small>${esc(T(R.d))}</small></div></div>
      ${R.id==='hijrah' ? hijrahTeaser() :
        ZGRP.filter(g=>g.reg===R.id).map(g=>{ const list=ZIARAH.filter(z=>z.grp===g.id); return `<div class="zg"><div class="zgt">${g.e} ${T(g.t)} <span class="muted small">· ${list.length}</span></div>
          <div class="zrow">${list.map(zCard).join('')}</div></div>`; }).join('')}
   </section>`).join('')}
   <div class="warnbox small">${T(L('Kisah sirah diringkaskan. Tempat bertanda ⚠️ belum dapat dipastikan — sila semak dengan mutawwif. Untuk hukum, rujuk ustaz.','Sirah stories are summarised. Places marked ⚠️ are unconfirmed — check with your mutawwif. For rulings, ask an ustaz.'))}</div>
   ${footer()}`;
};
document.addEventListener('click', e=>{ const b=e.target.closest('[data-zreg]'); if(b){ S.zReg=b.dataset.zreg; save(); render(); } });

function hijrahTeaser(){
  return `<div class="card hteaser" data-go="ziarah/hijrah">${hijrahMap(true)}<div><b>${T(L('Perjalanan Hijrah 622M','The Hijrah journey, 622 CE'))}</b>
   <div class="small muted">${T(L('8 hentian · ±450 km · ikut unta di peta 🐪','8 stops · ~450 km · follow the camel on the map 🐪'))}</div>
   <span class="btn sm" style="margin-top:8px">${T(L('Buka peta Hijrah','Open Hijrah map'))} ›</span></div></div>`;
}
function hijrahMap(mini, sel=-1){
  const P=HIJRAH.steps; const d='M'+P.map(p=>`${p.x} ${p.y}`).join(' L');
  return `<svg class="hmap ${mini?'mini':''}" viewBox="0 0 100 100" aria-label="Hijrah map">
   <defs><linearGradient id="sea" x1="0" x2="1"><stop offset="0" stop-color="#3b8ec2" stop-opacity=".55"/><stop offset="1" stop-color="#3b8ec2" stop-opacity="0"/></linearGradient></defs>
   <rect x="0" y="0" width="100" height="100" rx="6" class="hland"/>
   <path d="M0 0 L18 0 C14 30 20 55 12 100 L0 100 Z" fill="url(#sea)"/>
   ${mini?'':`<text x="5" y="50" class="hsea" transform="rotate(-80 5 50)">${T(L('Laut Merah','Red Sea'))}</text>`}
   <path id="hpath" d="${d}" class="hroute"/>
   <path d="${d}" class="hroute2"/>
   ${P.map((p,i)=>`<g class="hpt ${sel===i?'sel':''}" ${mini?'':`data-hstep="${i}"`}><circle cx="${p.x}" cy="${p.y}" r="${mini?2.2:3.2}"/>${mini?'':`<text x="${p.x}" y="${p.y+1.2}">${i+1}</text>`}</g>`).join('')}
   <text x="${P[0].x-5}" y="${P[0].y+1}" text-anchor="end" class="hcity">${T(L('Makkah','Makkah'))}</text>
   <text x="${P[7].x+4}" y="${P[7].y+2}" class="hcity">${T(L('Madinah','Madinah'))}</text>
   <text class="camel" font-size="${mini?8:9}" text-anchor="middle" dominant-baseline="middle">🐪<animateMotion dur="${mini?10:16}s" repeatCount="indefinite" rotate="0"><mpath href="#hpath"/></animateMotion></text>
  </svg>`;
}
function hijrahView(){
  after(()=>{ $$('[data-hstep]').forEach(g=>g.onclick=()=>{ const i=+g.dataset.hstep; $$('.hstep').forEach((x,j)=>x.classList.toggle('on',i===j)); $$('.hpt').forEach((x,j)=>x.classList.toggle('sel',i===j)); $$('.hstep')[i].scrollIntoView({behavior:'smooth',block:'center'}); });
    $$('.hstep').forEach((x,i)=>x.onclick=()=>{ $$('.hpt').forEach((p,j)=>p.classList.toggle('sel',i===j)); $$('.hstep').forEach((y,j)=>y.classList.toggle('on',i===j)); }); });
  return `<div class="h1">🐪 ${T(L('Hijrah Rasulullah ﷺ','The Hijrah of the Prophet ﷺ'))}</div>
   <div class="hwrap"><div class="card hmapcard">${hijrahMap(false)}<div class="small muted" style="text-align:center">${u('schematic')} ${u('tapNum')}</div></div>
   <div><div class="tipbox">${esc(T(HIJRAH.intro))}</div>
   <div class="tl stag">${HIJRAH.steps.map((s,i)=>`<div class="hstep tli"><span class="tln">${i+1}</span><div><b>${s.e} ${esc(T(s.t))}</b><div class="small">${esc(T(s.d))}</div></div></div>`).join('')}</div></div></div>
   <div class="h2">🌱 ${T(L('Pengajaran','Lessons'))}</div><div class="card list">${HIJRAH.lesson.map(x=>`<div class="li"><span class="ic">✨</span><div>${esc(T(x))}</div></div>`).join('')}</div>
   <div class="h2">📍 ${T(L('Tempat berkaitan','Related places'))}</div>
   <div class="zrow">${['thur','quba','jumuah','abu-ayub','iziq'].map(zById).filter(Boolean).map(zCard).join('')}</div>`;
}

function zPlace(id){
  const z = zById(id); if(!z) return VIEWS.ziarah({});
  const list = ZIARAH.filter(x=>x.grp===z.grp); const i=list.indexOf(z);
  const reg = zReg(z); const st=S.stamps[z.id];
  const mapQ = encodeURIComponent(z.q || T(z.t).replace(/\(.*?\)/g,'') + (reg==='taif'?' Taif':reg==='madinah'?' Madinah':reg==='makkah'?' Makkah':''));
  after(()=>{ const b=$('#stampBtn'); if(b) b.onclick=()=>{ if(S.stamps[z.id]) delete S.stamps[z.id]; else { S.stamps[z.id]=new Date().toISOString().slice(0,10); vib([20,40,30]); } save();
      if(S.stamps[z.id]){ const s=document.createElement('div'); s.className='bigstamp'; s.innerHTML=`<div>🛂<b>${esc(T(z.t))}</b><small>${S.stamps[z.id]}</small></div>`; document.body.appendChild(s); setTimeout(()=>{ s.remove(); render(); },1400); } else render(); }; });
  return `<div class="banner zpban" style="--zc:${ZCOL[reg]}">${photo(z.f, z.e, 'fill', T(z.t))}<div class="bshade"></div>
    <div class="btxt"><span class="tag" style="background:var(--zc);color:#fff">${zGrp(z.grp).e} ${esc(T(zGrp(z.grp).t))}</span>
    <div class="h1" style="margin:6px 0 0">${z.e} ${esc(T(z.t))}</div></div>${st?`<div class="stampmark">🛂 ${st}</div>`:''}</div>
   <div class="zplace">
   <div class="zmain">
    <p class="lead">${esc(T(z.lead))}</p>
    ${z.quick?`<div class="qfacts stag">${z.quick.map(([ic,a,b])=>`<div><span>${ic}</span><small>${esc(T(a))}</small><b>${esc(T(b))}</b></div>`).join('')}</div>`:''}
    <div class="h2">📜 ${T(L('Kisah Sirah','The Story'))}</div>
    <div class="tl stag">${z.story.map((s,k)=>`<div class="tli"><span class="tln">${k+1}</span><div>${esc(T(s))}</div></div>`).join('')}</div>
    ${z.ghazwah?`<div class="h2">🛡️ ${T(L('Senarai 27 Ghazwah','The 27 Ghazawat'))}</div><div class="card gzw">${GHAZWAH.map(([y,n],k)=>`<div><i>${k+1}</i><b>${esc(n)}</b><small>${y}</small></div>`).join('')}</div>`:''}
    ${z.ayah?`<div class="ayah"><div class="ar">${z.ayah.ar}</div><div class="m">${esc(T(z.ayah.m))}</div><small>— ${esc(z.ayah.ref)}</small></div>`:''}
   </div>
   <div class="zside">
    ${z.fact?`<div class="tahu solo"><span class="tbulb">💡</span><div><b>${T(L('Fakta','Fact'))}</b><div>${esc(T(z.fact))}</div></div></div>`:''}
    ${z.lesson?`<div class="h2">🌱 ${T(L('Pengajaran','Lessons'))}</div><div class="card list">${z.lesson.map(x=>`<div class="li"><span class="ic">✨</span><div>${esc(T(x))}</div></div>`).join('')}</div>`:''}
    ${z.tip?`<div class="h2">🧳 ${T(L('Tips ziarah','Visiting tips'))}</div><div class="tipbox">${esc(T(z.tip))}</div>`:''}
    ${zDoaLinks(z.id)}
    <div class="zbtns">
     <a class="btn ghost" href="https://www.google.com/maps/search/?api=1&query=${mapQ}" target="_blank" rel="noopener">📍 ${T(L('Lihat di peta','View on map'))}</a>
     <button class="btn ${st?'ghost':''}" id="stampBtn">${st?T(L('✓ Sudah dicop — batal','✓ Stamped — undo')):T(L('🛂 Dah sampai — cop pasport','🛂 I\'m here — stamp passport'))}</button>
    </div>
   </div></div>
   <div class="row" style="margin-top:14px">
    ${i>0?`<button class="btn ghost" data-go="ziarah/p/${list[i-1].id}">‹ ${navLbl(T(list[i-1].t),22)}</button>`:''}<div class="spacer"></div>
    ${i<list.length-1?`<button class="btn ghost" data-go="ziarah/p/${list[i+1].id}">${navLbl(T(list[i+1].t),22)} ›</button>`:''}
   </div>`;
}
function zDoaLinks(id){
  const m={baqi:['baqi'],makam:['salam-nabi'],raudhah:['salam-nabi'],uhud:['uhud'],zamzam:['zamzam'],multazam:['multazam'],kaabah:['lihat-kaabah'],'safa-marwah':['safa','zikir-safa'],'maqam-ibrahim':['solat-tawaf'],quba:['masuk-masjid'],'hajar-aswad':['istilam']}[id];
  return m ? `<div class="h2">📿 ${u('doaRel')}</div>${m.map(doaChip).join('')}` : '';
}
function passportView(){
  const n=ZIARAH.filter(z=>S.stamps[z.id]).length;
  return `<div class="passhead"><div class="pcover"><img class="plogo" src="${APP_LOGO}" alt=""><b>${T(L('PASPORT ZIARAH','ZIARAH PASSPORT'))}</b><small>Teman Umrah</small></div>
    <div><div class="h1" style="margin:0">${n} / ${ZIARAH.length}</div><div class="small muted">${T(L('Tekan "Dah sampai" di setiap tempat untuk mendapatkan cop.','Tap "I\'m here" at each place to get a stamp.'))}</div></div></div>
   ${ZREG.filter(R=>R.id!=='hijrah').map(R=>`<div class="h2" style="color:${ZCOL[R.id]}">${R.e} ${T(R.t)}</div>
    <div class="stamps">${ZIARAH.filter(z=>zReg(z)===R.id).map((z,k)=>{ const st=S.stamps[z.id];
      return `<div class="stp ${st?'on':''}" data-go="ziarah/p/${z.id}" style="--zc:${ZCOL[R.id]};--rot:${(k*37%17)-8}deg"><span>${z.e}</span><b>${esc(T(z.t))}</b>${st?`<small>${st}</small>`:''}</div>`; }).join('')}</div>`).join('')}`;
}

/* ============ BELAJAR: 4 PANDUAN BARU ============ */
const LEARN_NEW = {
 jq:{e:'🔗',f:'z-unta.jpg',t:L('Panduan Solat Jamak & Qasar','Guide to Jama\' & Qasr Prayers'),d:L('Pemeriksa + niat','Checker + intentions'),c:'#2f9a68'},
 veh:{e:'✈️',f:'z-taif.jpg',t:L('Solat dalam Kenderaan','Praying in a Vehicle'),d:L('Pesawat & bas','Plane & bus'),c:'#3b7fd1'},
 jenazah:{e:'🤍',f:'hero-1-kaabah.jpg',t:L('Panduan Solat Jenazah','Funeral Prayer Guide'),d:L('4 takbir di Haramain','4 takbirs at the Haramain'),c:'#7a5bc4'},
 sujud:{e:'🙇',f:'hero-1-kaabah.jpg',t:L('Sujud Tilawah','Sujud Tilawah'),d:L('Bila imam terus sujud','When the imam prostrates'),c:'#c2862f'},
 arab:{e:'🗣️',f:'z-manakhah.jpg',t:L('Bahasa Arab Mudah','Easy Arabic'),d:L('Kad imbas 8 kategori','Flashcards, 8 topics'),c:'#d9628f'}
};
function learnNewTiles(){
  return `<div class="h2">📘 ${T(L('Panduan ibadah musafir','Traveller\'s worship guides'))}</div>
   <div class="lnew stag">${Object.entries(LEARN_NEW).map(([k,x])=>`<div class="lnt" data-go="learn/${k}" style="--lc:${x.c}"><span class="lne">${x.e}</span><b>${T(x.t)}</b><small>${T(x.d)}</small></div>`).join('')}</div>`;
}
function niatCard(n){ return `<div class="card niat"><b class="small">${esc(T(n.t))}</b><div class="ar">${n.ar}</div>${n.r?`<div class="rumi">${esc(n.r)}</div>`:''}<div class="small">${esc(T(n.m))}</div></div>`; }
function lHead(k){ const x=LEARN_NEW[k]; return `<div class="lhead" style="--lc:${x.c}"><span>${x.e}</span><div class="h1" style="margin:0">${T(x.t)}</div></div>`; }

function jqView(){
  const A=S.jqA||{};
  after(()=>{ const rs=$('#jqReset'); if(rs) rs.onclick=()=>{ S.jqA={}; save(); render(); }; $$('[data-jq]').forEach(b=>b.onclick=()=>{ const [q,v]=b.dataset.jq.split(':'); S.jqA={...(S.jqA||{}),[q]:v}; save(); render(); }); });
  const qs=[
   ['d',L('Jarak perjalanan anda?','Your travel distance?'),[['y',L('≥ 81 km (2 marhalah)','≥ 81 km (2 marhalah)')],['n',L('Kurang 81 km','Under 81 km')]]],
   ['h',L('Tujuan perjalanan?','Purpose of travel?'),[['y',L('Harus (ibadah, kerja, ziarah)','Permissible (worship, work, visit)')],['n',L('Maksiat','Sinful')]]],
   ['w',L('Di mana anda sekarang?','Where are you now?'),[['jalan',L('Dalam perjalanan','On the road / in transit')],['lama',L('Sudah tiba — tinggal > 3 hari','Arrived — staying > 3 days')],['singkat',L('Sudah tiba — tinggal ≤ 3 hari','Arrived — staying ≤ 3 days')]]],
   ['i',L('Solat bersama imam yang solat penuh?','Praying behind an imam praying in full?'),[['n',L('Tidak / solat sendiri','No / alone')],['y',L('Ya (cth. imam Haram)','Yes (e.g. Haram imam)')]]]
  ];
  let v=null;
  if(Object.keys(A).length===4){
    if(A.d==='n'||A.h==='n') v=['no',L('❌ Tidak boleh jamak/qasar — syarat perjalanan tidak dipenuhi.','❌ No jama\'/qasr — travel conditions not met.')];
    else if(A.w==='lama') v=['no',L('❌ Mazhab Syafie: anda sudah dikira mukim — solat penuh di hotel. (Ada ulama lain membenarkan — lihat "Pandangan lain".)','❌ Shafi\'i: you are now a resident — pray in full at the hotel. (Some scholars allow it — see "Other views".)')];
    else if(A.i==='y') v=['mid',L('⚠️ Boleh jamak, tetapi apabila bermakmum dengan imam yang solat penuh, anda WAJIB solat 4 rakaat penuh.','⚠️ You may combine, but when following an imam praying in full you MUST pray 4 full rakaat.')];
    else v=['ok',L('✅ Boleh jamak & qasar. Pilih Taqdim (dalam waktu pertama) atau Takhir (dalam waktu kedua).','✅ You may combine & shorten. Choose Taqdim (first time) or Ta\'khir (second time).')];
  }
  return `${lHead('jq')}
   <div class="grid2 stag">${JQ.what.map(([ic,a,b])=>`<div class="card jqw"><span class="ic">${ic}</span><b>${T(a)}</b><div class="small">${esc(T(b))}</div></div>`).join('')}</div>
   <div class="h2">🧭 ${T(L('Boleh jamak/qasar?','Can I combine/shorten?'))} <span class="sub"><button class="mini" id="jqReset">↺ ${u('reset')}</button></span></div>
   <div class="card jqck">${qs.map(([k,q,opts])=>`<div class="jqq"><b class="small">${T(q)}</b><div class="chips">${opts.map(([val,l])=>`<button class="chip ${A[k]===val?'on':''}" data-jq="${k}:${val}">${T(l)}</button>`).join('')}</div></div>`).join('')}
    ${v?`<div class="verdict ${v[0]} pop">${esc(T(v[1]))}</div>`:`<div class="small muted">${T(L('Jawab 4 soalan di atas.','Answer the 4 questions above.'))}</div>`}</div>
   <div class="h2">📊 ${T(L('Jadual ringkas','Quick table'))}</div>
   <div class="card"><table class="jqt"><tr><th>${T(L('Solat','Prayer'))}</th><th>${T(L('Qasar','Qasr'))}</th><th>${T(L('Jamak dengan','Combine with'))}</th></tr>
    ${[[L('Subuh','Fajr'),'2 → ✗',L('✗ tidak boleh','✗ none')],[L('Zuhur','Zuhr'),'4 → 2',L('Asar','Asr')],[L('Asar','Asr'),'4 → 2',L('Zuhur','Zuhr')],[L('Maghrib','Maghrib'),'3 → ✗',L('Isyak','Isha')],[L('Isyak','Isha'),'4 → 2',L('Maghrib','Maghrib')]].map(([a,b,c])=>`<tr><td><b>${T(a)}</b></td><td>${b}</td><td>${T(c)}</td></tr>`).join('')}</table></div>
   <div class="h2">📋 ${T(L('Syarat jamak & qasar','Conditions'))}</div><div class="card list nums stag">${JQ.syarat.map((x,i)=>`<div class="li"><span class="ic">${i+1}</span><div>${esc(T(x))}</div></div>`).join('')}</div>
   <div class="grid2 jq2"><div><div class="h2">⏪ Jamak Taqdim</div><div class="card block"><ul>${JQ.taqdim.map(x=>`<li>${esc(T(x))}</li>`).join('')}</ul></div></div>
    <div><div class="h2">⏩ Jamak Takhir</div><div class="card block"><ul>${JQ.takhir.map(x=>`<li>${esc(T(x))}</li>`).join('')}</ul></div></div></div>
   <div class="h2">🕌 ${T(L('Lafaz niat','Intentions (niyyah)'))}</div><div class="niats">${NIAT_JAMAK.map(niatCard).join('')}</div>
   <div class="warnbox"><b>🏨 ${T(L('Di hotel Makkah/Madinah?','At your Makkah/Madinah hotel?'))}</b><br>${esc(T(JQ.mukim))}</div>
   <div class="tipbox"><b>${T(L('Pandangan lain','Other views'))}:</b> ${esc(T(JQ.other))}</div>
   <div class="h2">💡 ${T(L('Tips','Tips'))}</div><div class="card list">${JQ.tips.map(x=>`<div class="li"><span class="ic">✔️</span><div>${esc(T(x))}</div></div>`).join('')}</div>
   <div class="warnbox small">${u('disclaimer')}</div>`;
}
function vehView(){
  return `${lHead('veh')}<div class="tipbox">${esc(T(VEH.intro))}</div>
   <div class="h2">🪑 ${T(L('Cara solat di tempat duduk','How to pray in your seat'))}</div>
   <div class="tl stag">${VEH.steps.map((s,i)=>`<div class="tli"><span class="tln">${i+1}</span><div>${esc(T(s))}</div></div>`).join('')}</div>
   <div class="h2">⚖️ ${T(L('Perlu diulang?','Must it be repeated?'))}</div>
   <div class="grid2 jq2"><div class="card view1"><b>✅ ${esc(T(VEH.view1.t))}</b><div class="small" style="margin-top:6px">${esc(T(VEH.view1.d))}</div></div>
    <div class="card view2"><b>🔎 ${esc(T(VEH.view2.t))}</b><div class="small" style="margin-top:6px">${esc(T(VEH.view2.d))}</div></div></div>
   <div class="h2">💡 ${T(L('Tips praktikal','Practical tips'))}</div><div class="card list">${VEH.tips.map(x=>`<div class="li"><span class="ic">✔️</span><div>${esc(T(x))}</div></div>`).join('')}</div>
   <div class="tipbox">🔗 <a data-go="learn/jq">${T(L('Lihat juga: Panduan Jamak & Qasar','See also: Jama\' & Qasr guide'))}</a></div>
   <div class="warnbox small">${u('disclaimer')}</div>`;
}
function jenazahView(){
  const J=JENAZAH;
  return `${lHead('jenazah')}
   <div class="ayah"><div class="m">${esc(T(J.why.m))}</div></div>
   <div class="warnbox">🕋 ${esc(T(J.haram))}</div>
   <div class="h2">🤍 ${T(L('Niat (makmum di Haramain)','Intention (following at the Haramain)'))}</div>
   ${niatCard({t:L('Niat solat jenazah','Funeral prayer intention'),ar:J.niat.ar,r:J.niat.r,m:J.niat.m})}
   <div class="h2">4️⃣ ${T(L('Empat takbir','Four takbirs'))}</div>
   <div class="jsteps stag">${J.steps.map(s=>`<div class="jst"><span class="jn">${s.n}</span><div><b>${esc(T(s.t))}</b><div class="small">${esc(T(s.d))}</div>${s.ar?`<div class="ar">${s.ar}</div>`:''}${s.r?`<div class="rumi small">${esc(s.r)}</div>`:''}</div></div>`).join('')}</div>
   <div class="h2">🔁 ${T(L('Tukar ganti nama dalam doa','Changing the pronoun in the dua'))}</div>
   <div class="card"><table class="jqt"><tr><th>${T(L('Jenazah','Deceased'))}</th><th>Arab</th><th>Rumi</th></tr>${J.forms.map(([a,b,c])=>`<tr><td>${T(a)}</td><td class="ar" style="font-size:20px">${b}</td><td>${c}</td></tr>`).join('')}</table>
   <div class="small muted" style="margin-top:6px">${T(L('Tidak pasti? Doa dengan "lahum" (mereka) — sah untuk semua.','Unsure? Use "lahum" (them) — valid for all.'))}</div></div>
   ${niatCard({t:L('Jenazah kanak-kanak','A child\'s funeral'),ar:J.child.ar,r:J.child.r,m:J.child.m})}
   <div class="h2">📌 ${T(L('Perkara penting','Key points'))}</div><div class="card list">${J.notes.map(x=>`<div class="li"><span class="ic">•</span><div>${esc(T(x))}</div></div>`).join('')}</div>
   ${doaChip('jenazah')}
   <div class="warnbox small">${u('disclaimer')}</div>`;
}
function sujudView(){
  const J=SUJUD;
  return `${lHead('sujud')}
   <div class="tipbox">${esc(T(J.why))}</div>
   <div class="h2">🕋 ${T(L('Apa berlaku di Haramain','What happens at the Haramain'))}</div>
   <div class="tl stag">${J.steps.map((s,i)=>`<div class="tli"><span class="tln">${i+1}</span><div>${esc(T(s))}</div></div>`).join('')}</div>
   <div class="h2">⚖️ ${T(L("Hukum makmum (mazhab Syafi'i)","Rulings for followers (Shafi'i)"))}</div>
   <div class="card"><table class="jqt"><tr><th>${T(L('Keadaan','Situation'))}</th><th>${T(L('Hukum','Ruling'))}</th></tr>
    ${J.rules.map(([a,b,c])=>`<tr><td>${esc(T(a))}</td><td><b style="color:var(--${c})">${esc(T(b))}</b></td></tr>`).join('')}</table>
    <div class="small muted" style="margin-top:6px">${esc(T(J.rulesSrc))}</div></div>
   <div class="h2">🤲 ${T(L('Doa sujud tilawah','Dua of sujud tilawah'))}</div>
   ${niatCard({t:L('Dibaca semasa sujud','Recited in sujud'),ar:J.doa.ar,r:J.doa.r,m:J.doa.m})}
   <div class="h2">📖 ${T(L("Ayat sajdah (mazhab Syafi'i, 14 tempat)","Verses of prostration (Shafi'i, 14)"))}</div>
   <div class="small muted" style="margin-bottom:6px">${esc(T(J.mushaf))}</div>
   <div class="card"><table class="jqt"><tr><th>Surah</th><th>${T(L('Ayat','Verse'))}</th></tr>${J.ayat.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table></div>
   <div class="warnbox small">${u('disclaimer')}</div>`;
}
function arabView(){
  const c = S.arCat || ARAB[0].id; const cat = ARAB.find(x=>x.id===c)||ARAB[0];
  after(()=>{ $$('.fc').forEach(x=>x.onclick=()=>{ x.classList.toggle('flip'); vib(10); }); $$('[data-arcat]').forEach(b=>b.onclick=()=>{ S.arCat=b.dataset.arcat; save(); render(); });
    const sh=$('#arShow'); if(sh) sh.onclick=()=>{ const all=$$('.fc'); const on=!all.every(x=>x.classList.contains('flip')); all.forEach(x=>x.classList.toggle('flip',on)); }; });
  return `${lHead('arab')}
   <div class="small muted">${T(L('Tekan kad untuk lihat maksud. Sebutan rumi ialah panduan kasar.','Tap a card to see its meaning. Transliteration is a rough guide.'))}</div>
   <div class="chips" style="margin-top:8px">${ARAB.map(x=>`<button class="chip ${x.id===cat.id?'on':''}" data-arcat="${x.id}">${x.e} ${T(x.t)}</button>`).join('')}</div>
   <div class="row" style="margin:4px 0 8px"><b>${cat.e} ${T(cat.t)}</b><div class="spacer"></div><button class="mini" id="arShow">🔄 ${T(L('Balik semua','Flip all'))}</button></div>
   <div class="fcs stag">${cat.w.map(([a,r,m])=>`<div class="fc"><div class="fci"><div class="fcf"><div class="ar">${a}</div><small>${esc(r)}</small></div><div class="fcb"><b>${esc(T(m))}</b><small>${esc(r)}</small></div></div></div>`).join('')}</div>
   <div class="tipbox small">${T(L('Di Saudi, "abgha" (saya mahu) dan "yalla" (jom) sangat biasa didengar. Senyum dan salam membuka banyak pintu 😊','In Saudi you\'ll often hear "abgha" (I want) and "yalla" (let\'s go). A smile and salam open many doors 😊'))}</div>`;
}
const _learnOrig = VIEWS.learn;
VIEWS.learn = (r) => {
  if(r.a==='jq') return jqView(); if(r.a==='veh') return vehView(); if(r.a==='jenazah') return jenazahView(); if(r.a==='arab') return arabView(); if(r.a==='sujud') return sujudView();
  const html=_learnOrig(r); if(r.a) return html;
  const i=html.indexOf('<div class="grid2 stag"');
  return html.slice(0,i) + learnNewTiles() + `<div class="h2">📚 ${T(L('Topik lain','More topics'))}</div>` + html.slice(i);
};

/* ============ JUBIN ZIARAH DI UTAMA ============ */
function ziarahHomeTile(){
  return `<div class="zhome" data-go="ziarah">${photo('tempat-jabal-nur.jpg','🐪','fill','')}<div class="bshade"></div><div class="btxt"><b>🐪 ${T(L('Ziarah & Sirah','Ziarah & Sirah'))}</b><small>${T(L(`${ZIARAH.length} tempat · Makkah, Taif, Hijrah, Madinah, Badar & Al-'Ula`,`${ZIARAH.length} places · Makkah, Taif, Hijrah, Madinah, Badr & Al-'Ula`))}</small></div><span class="chev">›</span></div>`;
}
