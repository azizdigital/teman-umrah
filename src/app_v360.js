/* ============ PAPARAN 360° & 3D (dalam talian, tanpa iklan) ============
   Hanya halaman PEMAIN (player) dimuatkan — bukan laman penuh — jadi tiada iklan.
   360riyadh.com: panorama krpano. Sketchfab: pemain embed rasmi. Kredit & pautan asal sentiasa dipaparkan. */
const RY = 'https://360riyadh.com/explore/';
const SKF = id => `https://sketchfab.com/models/${id}/embed?ui_theme=dark&autostart=1&ui_infos=0&ui_watermark_link=0`;
const V360 = {
 'kaaba-360':   {t:L('Kaabah 360°','Kaaba 360°'), ic:'🕋', src:RY+'player-v2/kaaba-360/', by:'360riyadh.com', link:RY+'en/makkah/kaaba-360/'},
 'mataf':       {t:L('Dari mataf','From the mataf'), ic:'🔄', src:RY+'player-v2/haram-scene-111/', by:'360riyadh.com', link:RY+'en/makkah/masjid-al-haram/kaaba-from-mataf/'},
 'kaaba-view':  {t:L('Pandangan Kaabah','Kaaba view'), ic:'👁️', src:RY+'player-v2/kaaba-view/', by:'360riyadh.com', link:RY+'en/makkah/kaaba-view/'},
 'haram':       {t:L('Masjidil Haram','Masjid al-Haram'), ic:'🕌', src:RY+'player-v2/masjid-al-haram/', by:'360riyadh.com', link:RY+'en/makkah/masjid-al-haram/'},
 'haram-luar':  {t:L('Dataran & menara','Courtyards & towers'), ic:'🏙️', src:RY+'player-v2/haram-scene-1/', by:'360riyadh.com', link:RY+'en/makkah/masjid-al-haram/grand-mosque-courtyards-makkah-towers/'},
 'haram-dalam': {t:L('Serambi dalam','Inner arcades'), ic:'🏛️', src:RY+'player-v2/haram-scene-102/', by:'360riyadh.com', link:RY+'en/makkah/masjid-al-haram/grand-mosque-interior-arcades/'},
 'nabawi':      {t:L('Masjid Nabawi 360°','Prophet\'s Mosque 360°'), ic:'🌙', src:RY+'player-v2/prophets-mosque/', by:'360riyadh.com', link:RY+'en/madinah/prophets-mosque/'},
 '3d-kaaba':    {t:L('Model 3D Kaabah','3D Kaaba'), ic:'🧊', src:SKF('43041d42a0ae4cb58e20a86edc572688'), by:'agrees_putra · Sketchfab (CC BY)', link:'https://sketchfab.com/3d-models/kaaba-in-mecca-43041d42a0ae4cb58e20a86edc572688'},
 '3d-haram':    {t:L('Model 3D Masjidil Haram','3D Masjid al-Haram'), ic:'🧊', src:SKF('014cf5f9545b4e9c89f461c114a0c2f4'), by:'kaaba · Sketchfab', link:'https://sketchfab.com/3d-models/great-mosque-of-mecca-014cf5f9545b4e9c89f461c114a0c2f4'},
 '3d-nabawi':   {t:L('Model 3D Masjid Nabawi','3D Prophet\'s Mosque'), ic:'🧊', src:SKF('aa1512bd777247cbbda5d5c565ad3176'), by:'feisalkassim · Sketchfab', link:'https://sketchfab.com/3d-models/masjid-nabawi-madina-al-munawwara-aa1512bd777247cbbda5d5c565ad3176'},
 '3d-arafah':   {t:L('Model 3D Arafah','3D Arafah'), ic:'🧊', src:SKF('8971a7f14c0c427cb25771e6acbfd044'), by:'kaaba · Sketchfab', link:'https://sketchfab.com/3d-models/arafah-8971a7f14c0c427cb25771e6acbfd044'},
 '3d-jamarat':  {t:L('Model 3D Jamarat','3D Jamarat'), ic:'🧊', src:SKF('ec0db00a3587489c9e2f18ebe5a289d3'), by:'Sketchfab', link:'https://sketchfab.com/3d-models/jamaraat-ec0db00a3587489c9e2f18ebe5a289d3'}
};
const V360_SET = {
 haram:['haram','haram-luar','haram-dalam','3d-haram'],
 tawaf:['kaaba-360','mataf','kaaba-view','3d-kaaba'],
 kaabah:['mataf','kaaba-360','3d-kaaba'],
 nabawi:['nabawi','3d-nabawi'],
 arafah:['3d-arafah'],
 jamarat:['3d-jamarat']
};
const V360_STEP = {s4:'haram', s5:'tawaf', s6:'kaabah'};
const V360_NODE = {j6:'haram', j7:'tawaf'};
const V360_PLACE = {kaabah:'tawaf', multazam:'kaabah', 'hajar-aswad':'kaabah', 'maqam-ibrahim':'kaabah', 'hijr-ismail':'kaabah', mizab:'kaabah', 'kunci-kaabah':'kaabah',
  raudhah:'nabawi', makam:'nabawi', 'kubah-hijau':'nabawi', 'masjid-asal':'nabawi', mihrab:'nabawi', mimbar:'nabawi', 'pintu-abubakar':'nabawi', suffah:'nabawi',
  arafah:'arafah', 'jabal-rahmah':'arafah', namirah:'arafah', jamrah:'jamarat', mina:'jamarat'};

function v360Btn(set, label){
  if(!V360_SET[set]) return '';
  return `<button class="btn block v3b" data-v360="${set}">🌐 ${label||T(L('Lihat 360° & 3D','View 360° & 3D'))} <small>${T(L('· perlu internet','· needs internet'))}</small></button>`;
}
function openV360(set, k){
  const keys=V360_SET[set]; if(!keys) return; k = k && keys.includes(k) ? k : keys[0]; const v=V360[k];
  const off = navigator.onLine===false;
  openSheet(`<div class="h2" style="margin-top:0">🌐 ${T(L('Paparan 360° & 3D','360° & 3D view'))}</div>
   ${keys.length>1?`<div class="segx">${keys.map(x=>`<button class="${x===k?'on':''}" data-v3k="${x}" data-v3s="${set}">${V360[x].ic} ${T(V360[x].t)}</button>`).join('')}</div>`:''}
   <div class="v3wrap" id="v3wrap">${off?`<div class="v3off">📶 ${T(L('Tiada internet. Paparan 360° & 3D perlu sambungan internet.','No internet. The 360° & 3D view needs a connection.'))}</div>`
     :`<iframe id="v3f" src="${v.src}" title="${esc(T(v.t))}" allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer" allowfullscreen></iframe>
       <div class="v3load">⏳ ${T(L('Memuatkan…','Loading…'))}</div>`}
    <button class="v3fs" id="v3fs" aria-label="Fullscreen">⤢</button></div>
   <div class="small muted" style="margin-top:8px">${T(L('Seret untuk pusing · cubit untuk zum','Drag to look around · pinch to zoom'))} · ${T(L('Sumber','Source'))}: <a href="${v.link}" target="_blank" rel="noopener">${esc(v.by)}</a></div>`);
  const f=$('#v3f'); if(f) f.addEventListener('load',()=>$('.v3load')?.remove(),{once:true});
  const fs=$('#v3fs'); if(fs) fs.onclick=()=>{ const w=$('#v3wrap'); (w.requestFullscreen||w.webkitRequestFullscreen||function(){}).call(w); };
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-v360]'); if(b){ e.preventDefault(); openV360(b.dataset.v360); return; }
  const t=e.target.closest('[data-v3k]'); if(t){ openV360(t.dataset.v3s, t.dataset.v3k); }
});

/* Panduan: butang dalam langkah */
const _stepViewV = stepView;
stepView = function(id){
  const h=_stepViewV(id); const set=V360_STEP[id]; if(!set) return h;
  const at=h.indexOf('<div class="h2">📿'); const btn=`<div style="margin:12px 0">${v360Btn(set)}</div>`;
  return at<0 ? h+btn : h.slice(0,at)+btn+h.slice(at);
};
/* Peta perjalanan */
if(typeof jDetail==='function'){
  const _jDetailV = jDetail;
  jDetail = function(id,p){ const h=_jDetailV(id,p); const set=V360_NODE[id]; return set? h+`<div style="margin-top:12px">${v360Btn(set)}</div>` : h; };
}
/* Madinah & Raudhah */
const _madinahV = VIEWS.madinah;
VIEWS.madinah = (r)=>{ const h=_madinahV(r); const at=h.indexOf('<div class="warnbox">'); const btn=`<div style="margin:12px 0">${v360Btn('nabawi',T(L('Lihat Masjid Nabawi 360° & 3D','View the Prophet\'s Mosque in 360° & 3D')))}</div>`; return at<0? h+btn : h.slice(0,at)+btn+h.slice(at); };
/* Peta Kaabah / Nabawi */
const _mapViewV = VIEWS.map;
VIEWS.map = (r)=>{ const h=_mapViewV(r); const k=MAPS[r.a]?r.a:'kaabah'; const set={kaabah:'tawaf',nabawi:'nabawi',saie:'haram'}[k]; return set? h+`<div style="margin-top:12px">${v360Btn(set)}</div>` : h; };
