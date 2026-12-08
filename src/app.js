/* ============================================================
   TEMAN UMRAH — enjin app (satu fail, offline)
   ============================================================ */
const APP_VER = '2.1';
const KEY = 'temanUmrah.v1';
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- STATE ---------- */
const DEF = {lang:'bm', theme:'zamrud', arSize:30, done:{}, check:{}, custom:[], profile:{m:true,f:true,k:false,o:false},
  depart:'', fav:[], quizBest:null, quizRuns:0, tawaf:{n:0,log:[]}, saie:{n:0,log:[]}, mine:{}, rate:1.20, slotInt:10, qr:[], qCity:''};
let S = load();
function load(){ try{ return Object.assign(structuredClone(DEF), JSON.parse(localStorage.getItem(KEY)||'{}')); }catch(e){ return structuredClone(DEF); } }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }

/* ---------- I18N ---------- */
const T = o => (o && typeof o==='object') ? (o[S.lang] ?? o.bm) : (o ?? '');
const UI = {
 home:L('Utama','Home'), learn:L('Belajar','Learn'), mod:L('Tanah Suci','Holy Land'), modT:L('Mod Tanah Suci','Holy Land Mode'), exitMod:L('Keluar','Exit'),
 gallery:L('Galeri tempat ziarah','Places to visit'), qr:L('QR Permit','Permit QR'), qibla:L('Arah Kiblat','Qibla Direction'), guide:L('Panduan','Guide'), doa:L('Doa','Duas'), check:L('Senarai','Checklist'), tools:L('Alat','Tools'),
 appsub:L('Teman perjalanan umrah anda','Your Umrah companion'),
 greet:L('Assalamualaikum, tetamu Allah','Assalamu alaikum, guest of Allah'),
 heroT:L('Persiapkan hati & langkah ke Baitullah','Prepare your heart & steps to the House of Allah'),
 days:L('hari','days'), hrs:L('jam','hrs'), mins:L('minit','mins'),
 setDate:L('Tarikh berlepas','Departure date'), noDate:L('Tetapkan tarikh berlepas untuk kiraan detik','Set your departure date for a countdown'),
 departed:L('Selamat beribadah di Tanah Suci! 🤲','Have a blessed time in the Holy Land! 🤲'),
 progress:L('Kemajuan anda','Your progress'), steps:L('Langkah','Steps'), checklist:L('Senarai','Checklist'), quiz:L('Kuiz','Quiz'),
 atHaram:L('Mod di Tanah Suci','At the Holy Land'),
 explore:L('Terokai','Explore'), tipDay:L('Tip hari ini','Tip of the day'), another:L('Tip lain','Another tip'),
 umrahSteps:L('Umrah langkah demi langkah','Umrah step by step'), more:L('Topik penting','Key topics'),
 markDone:L('Tandakan selesai','Mark as done'), doneLbl:L('Selesai ✓','Done ✓'),
 whatDo:L('Apa nak buat','What to do'), tipsJ:L('Tips jemaah','Pilgrim tips'), doaRel:L('Doa & bacaan','Duas & recitations'),
 openTool:L('Buka kaunter','Open counter'), next:L('Seterusnya','Next'), prev:L('Sebelum','Previous'),
 search:L('Cari doa…','Search duas…'), fav:L('Kegemaran','Favourites'), all:L('Semua','All'),
 play:L('Main audio','Play audio'), stop:L('Henti','Stop'), copy:L('Salin','Copy'), copied:L('Disalin','Copied'),
 qnote:L('Gambar ayat Quran belum dimasukkan','Quran verse image not added yet'),
 addItem:L('Tambah item sendiri…','Add your own item…'), add:L('Tambah','Add'), profile:L('Tunjuk untuk:','Show for:'),
 men:L('Lelaki','Men'), women:L('Wanita','Women'), kids:L('Bawa anak','With kids'), elder:L('Warga emas','Elderly'),
 tawafC:L('Kaunter Tawaf','Tawaf Counter'), saieC:L('Kaunter Saie','Sa\'i Counter'), raudhah:L('Raudhah & Nusuk','Rawdah & Nusuk'),
 emergency:L('Kecemasan','Emergency'), scam:L('Amaran Scam','Scam Alerts'), phrases:L('Frasa Arab','Arabic Phrases'),
 currency:L('Penukar RM ⇄ SAR','RM ⇄ SAR Converter'), mine:L('Maklumat saya','My info'), map:L('Peta Interaktif','Interactive Maps'),
 tips:L('Tips Jemaah','Pilgrim Tips'), news:L('Apa Yang Berubah','What\'s Changed'), settings:L('Tetapan','Settings'),
 madinah:L('Madinah & Raudhah','Madinah & Rawdah'), mustajab:L('Tempat mustajab doa','Places where duas are answered'),
 undo:L('Undur','Undo'), reset:L('Set semula','Reset'), tapPlus:L('Tekan selepas setiap pusingan','Tap after each round'),
 keepAwake:L('Skrin kekal hidup','Keep screen on'),
 theme:L('Tema','Theme'), lang:L('Bahasa','Language'), arSize:L('Saiz tulisan Arab','Arabic text size'),
 data:L('Data anda','Your data'), exp:L('Eksport (JSON)','Export (JSON)'), imp:L('Import','Import'), wipe:L('Padam semua data','Erase all data'),
 media:L('Audio & gambar ayat','Audio & verse images'), sources:L('Sumber rujukan','Sources'), about:L('Tentang app','About'),
 found:L('ada','found'), missing:L('tiada','missing'),
 start:L('Mula kuiz','Start quiz'), again:L('Cuba lagi','Try again'), best:L('Skor terbaik','Best score'),

 schematic:L('Rajah ringkas — bukan berskala.','Simplified diagram — not to scale.'),
 showLabels:L('Tunjuk semua label','Show all labels'), tapNum:L('Tekan nombor untuk penerangan.','Tap a number for details.'),
 disclaimer:L('Kandungan ialah ringkasan buku panduan, perkongsian jemaah & sumber rasmi — bukan fatwa. Untuk hukum, rujuk ustaz/mutawwif anda. Peraturan Saudi boleh berubah; semak semula sebelum berangkat.',
   'Content summarises guidebooks, pilgrim experiences & official sources — not a fatwa. For rulings, ask your ustaz/mutawwif. Saudi rules change; re-check before travelling.')
};
const u = k => T(UI[k]);

/* ---------- THEME / LANG ---------- */
function applyPrefs(){
  document.documentElement.dataset.theme = S.theme;
  document.documentElement.lang = S.lang==='en'?'en':'ms';
  document.documentElement.style.setProperty('--ar-size', S.arSize+'px');
  const tc = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  const m = $('meta[name=theme-color]'); if(m) m.content = tc || '#06231a';
  $('#langBtn').textContent = S.lang==='bm' ? 'EN' : 'BM';
  $('#bnav').innerHTML = '<div class="in">'+[['home','🏠'],['guide','🧭'],['doa','📿'],['ziarah','🐪'],['learn','🎓'],['mod','🕋']]
    .map(([k,ic])=>`<button data-go="${k}" class="${(route().v===k||(k==='home'&&route().v==='check'))?'on':''} ${k==='mod'?'modbtn':''}"><span class="ic">${ic}</span>${u(k)}</button>`).join('')+'</div>';
}
const THEMES = ['zamrud','dark','light'];

/* ---------- MEDIA DETECTION ---------- */
const MEDIA = {audio:{}, img:{}, foto:{}};
const EMB = window.EMBED || {audio:{}, img:{}, foto:{}};
function fotoSrc(f){ return EMB.foto?.[f] || `foto/${f}`; }
function allFotos(){ return [...FOTO_HERO.map(x=>x.f), ...Object.values(FOTO_STEP), ...Object.values(FOTO_PLACE).flatMap(o=>Object.values(o)), ...FOTO_SITES.map(x=>x.f), ...new Set(Object.values(FOTO_DOA)), ...new Set(Object.values(FOTO_TIP)), FOTO_MOD].filter((v,i,a)=>a.indexOf(v)===i); }
function photo(f, emoji, cls='', cap=''){ const has=MEDIA.foto[f]; return `<div class="ph ${cls} ${has?'has':''}" data-photo="${f}" data-cap="${esc(cap)}"><div class="phfb"><span>${emoji||'🕋'}</span></div><img src="${fotoSrc(f)}" alt="" loading="lazy" onerror="this.remove()" onload="this.parentNode.classList.add('has');MEDIA.foto['${f}']=true"></div>`; }
function audioSrc(k){ return EMB.audio?.[k] || `audio/${k}.mp3`; }
function imgSrc(f){ return EMB.img?.[f] || `img/${f}`; }
function probeMedia(){
  const keys = [...new Set(DOA.filter(d=>d.audio).map(d=>d.audio))];
  keys.forEach(k=>{
    if(EMB.audio?.[k]){ MEDIA.audio[k]=true; return; }
    const a = new Audio(); a.preload='metadata';
    a.addEventListener('loadedmetadata',()=>{ MEDIA.audio[k]=true; refreshMedia(); },{once:true});
    a.addEventListener('error',()=>{ MEDIA.audio[k]=false; },{once:true});
    a.src = audioSrc(k);
  });
  allFotos().forEach(f=>{ if(EMB.foto?.[f]){ MEDIA.foto[f]=true; return; } const i=new Image(); i.onload=()=>{ MEDIA.foto[f]=true; }; i.onerror=()=>{ MEDIA.foto[f]=false; }; i.src=fotoSrc(f); });
  QURAN_IMAGES.forEach(q=>{
    if(EMB.img?.[q.file]){ MEDIA.img[q.file]=true; return; }
    const i = new Image();
    i.onload=()=>{ MEDIA.img[q.file]=true; refreshMedia(); };
    i.onerror=()=>{ MEDIA.img[q.file]=false; };
    i.src = imgSrc(q.file);
  });
}
let refreshT; function refreshMedia(){ clearTimeout(refreshT); refreshT=setTimeout(()=>{ const r=route(); if(['doa','guide','settings'].includes(r.v)) render(); },300); }
let player = null, playingKey = null;
function playAudio(k, btn){
  if(player){ player.pause(); player=null; if(playingKey===k){ playingKey=null; $$('.mini.play').forEach(b=>{b.classList.remove('play'); b.innerHTML='▶ '+u('play');}); return; } }
  $$('.mini.play').forEach(b=>{b.classList.remove('play'); b.innerHTML='▶ '+u('play');});
  player = new Audio(audioSrc(k)); playingKey = k;
  player.play().catch(()=>toast(S.lang==='bm'?'Audio tidak dapat dimainkan':'Audio could not play'));
  if(btn){ btn.classList.add('play'); btn.innerHTML='⏹ '+u('stop'); }
  player.onended=()=>{ playingKey=null; if(btn){ btn.classList.remove('play'); btn.innerHTML='▶ '+u('play'); } };
}

/* ---------- ROUTER ---------- */
function route(){ const h=(location.hash||'#home').slice(1).split('/'); let v=h[0]||'home'; if(v==='tools') v='mod'; return {v, a:h[1]||'', b:h[2]||''}; }
function go(h){ if(location.hash==='#'+h) render(); else location.hash = h; }
window.addEventListener('hashchange', ()=>{ render(); window.scrollTo(0,0); });

const TITLES = {home:'home',guide:'guide',doa:'doa',check:'check',learn:'learn',mod:'modT',map:'map',quiz:'quiz',tips:'tips',news:'news',settings:'settings',madinah:'madinah'};
function render(){ document.querySelectorAll(".lightbox,.bigshow").forEach(x=>x.remove());
  const r = route(); const fn = VIEWS[r.v] || VIEWS.home;
  const main = $('#view');
  document.body.classList.toggle('modmode', r.v==='mod');
  if(window._slideI){ clearInterval(window._slideI); window._slideI=null; }
  main.innerHTML = `<div class="view ${r.v==='mod'?'modview':''}">${fn(r)}</div>`;
  $('#back').classList.toggle('hide', r.v==='home' || (!r.a && ['guide','doa','ziarah','learn'].includes(r.v)));
  $$('.stag').forEach(el=>[...el.children].forEach((c,i)=>c.style.setProperty('--i',i)));
  requestAnimationFrame(()=>setTimeout(()=>$$('[data-to]').forEach(c=>c.style.strokeDashoffset=c.dataset.to),60));
  $('#sub').textContent = r.v==='home' ? u('appsub') : u(TITLES[r.v]||'home');
  applyPrefs(); afterRender(r);
}
let afterHooks = [];
function afterRender(r){ afterHooks.forEach(f=>f(r)); afterHooks=[]; }
function after(f){ afterHooks.push(f); }

/* ---------- HELPERS ---------- */
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('on'); clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('on'),1800); }
function vib(p){ try{ navigator.vibrate && navigator.vibrate(p); }catch(e){} }
function ring(pct, label, val, go){
  const r=30, c=2*Math.PI*r, off=c*(1-Math.min(1,pct));
  return `<div class="ring" data-go="${go}"><svg viewBox="0 0 74 74"><circle cx="37" cy="37" r="${r}" fill="none" stroke="var(--card2)" stroke-width="8"/>
   <circle cx="37" cy="37" r="${r}" fill="none" stroke="var(--acc)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c}" style="stroke-dashoffset:${c}" data-to="${off}" class="rarc" transform="rotate(-90 37 37)"/>
   <text x="37" y="38" text-anchor="middle" dominant-baseline="middle" class="val">${val}</text></svg>${label}</div>`;
}
function checkVisible(){ return CHECK.filter(c=> c.who==='a' || S.profile[c.who]); }
function checkStats(){ const vis=checkVisible(); const all=[...vis, ...S.custom]; const done=all.filter(c=>S.check[c.id]).length; return {done,total:all.length}; }
function stepStats(){ return {done:STEPS.filter(s=>S.done[s.id]).length,total:STEPS.length}; }
function dayIndex(){ return Math.floor(Date.now()/86400000); }
const KAABAH_SVG = `<svg viewBox="0 0 120 120" class="kaabah" aria-hidden="true"><defs><linearGradient id="kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b1b1b"/><stop offset="1" stop-color="#000"/></linearGradient></defs>
 <path d="M20 44 L64 30 L104 42 L104 102 L62 116 L20 102 Z" fill="url(#kg)"/><path d="M20 44 L64 30 L104 42 L62 56 Z" fill="#2a2a2a"/><path d="M62 56 L62 116" stroke="#333" stroke-width="1"/>
 <path d="M20 58 L62 70 L104 56 L104 64 L62 78 L20 66 Z" fill="#d8b35a"/><path d="M76 82 L88 78 L88 100 L76 104 Z" fill="#d8b35a"/></svg>`;

/* ============================================================
   VIEWS
   ============================================================ */
const VIEWS = {};

/* ---------- HOME ---------- */
VIEWS.home = () => {
  const cs=checkStats();
  let cd = `<div class="small" style="margin-top:12px;opacity:.9">${u('noDate')}</div>`;
  if(S.depart){
    const ms = new Date(S.depart+'T00:00:00') - Date.now();
    if(ms>0){ const d=Math.floor(ms/864e5), h=Math.floor(ms%864e5/36e5), m=Math.floor(ms%36e5/6e4);
      cd = `<div class="count"><div class="u"><b id="cdD">${d}</b><small>${u('days')}</small></div><div class="u"><b id="cdH">${h}</b><small>${u('hrs')}</small></div><div class="u"><b id="cdM">${m}</b><small>${u('mins')}</small></div></div>`;
    } else cd = `<div style="margin-top:12px;font-weight:700">${u('departed')}</div>`;
  }
  const tip = TIPS[(dayIndex()+(S._tipShift||0)) % TIPS.length];
  after(()=>{
    $('#dep').addEventListener('change',e=>{ S.depart=e.target.value; save(); render(); });
    $('#nextTip').onclick=()=>{ S._tipShift=(S._tipShift||0)+1; render(); };
    let k=0; const sl=$$('.slide'), dt=$$('.dots i');
    const show=i=>{ sl.forEach((x,j)=>x.classList.toggle('on',j===i)); dt.forEach((x,j)=>x.classList.toggle('on',j===i)); $('#slideCap').textContent=T(FOTO_HERO[i].t); };
    window._slideI=setInterval(()=>{ k=(k+1)%sl.length; show(k); },5500);
    dt.forEach((d,i)=>d.onclick=e=>{ e.stopPropagation(); k=i; show(i); });
  });
  return `
  <div class="hero slider">
    <div class="slides">${FOTO_HERO.map((p,i)=>`<div class="slide ${i===0?'on':''}">${photo(p.f,p.e,'fill',T(p.t))}</div>`).join('')}</div>
    <div class="shade"></div>
    <div class="sparkles">${Array.from({length:14},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${(i*0.7)%6}s"></i>`).join('')}</div>
    <div class="herotxt">
      <div class="greet">${u('greet')}</div>
      <h2>${u('heroT')}</h2>
      <div class="ar">لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ</div>
      ${cd}
      <div class="set"><span class="small" style="opacity:.85">${u('setDate')}:</span><input type="date" id="dep" value="${S.depart||''}"></div>
      <div class="row" style="margin-top:12px"><small id="slideCap" class="cap">${T(FOTO_HERO[0].t)}</small><div class="spacer"></div><div class="dots">${FOTO_HERO.map((_,i)=>`<i class="${i===0?'on':''}"></i>`).join('')}</div></div>
    </div>
  </div>

  <div class="h2">🧭 ${u('explore')}</div>
  ${typeof ziarahHomeTile==='function'?ziarahHomeTile():''}
  <div class="grid2 stag">
    ${ptile('guide',FOTO_STEP.s5,'🧭',u('guide'),L('Ihram hingga tahallul, langkah demi langkah','Ihram to tahallul, step by step'))}
    ${ptile('doa',FOTO_DOA.all,'📿',u('doa'),L('Arab, rumi & maksud + audio','Arabic, transliteration & meaning + audio'))}
    ${ptile('map',FOTO_PLACE.kaabah[9],'🗺️',u('map'),L('Kaabah, saie & Masjid Nabawi','Kaabah, sa\'i & Prophet\'s Mosque'))}
    ${ptile('madinah',FOTO_HERO[1].f,'🌙',u('madinah'),L('Nusuk, Raudhah & adab ziarah','Nusuk, Rawdah & etiquette'))}
    ${ptile('learn/gallery',FOTO_SITES[0].f,'🖼️',u('gallery'),L('Quba, Uhud, Jabal Nur & lagi','Quba, Uhud, Jabal Nur & more'))}
    ${ptile('tips',FOTO_TIP.all,'💬',u('tips'),L('Petua sebenar dari jemaah','Real advice from pilgrims'))}
    ${ptile('news',FOTO_HERO[2].f,'🆕',u('news'),L('Untuk yang lama tak pergi','For returning pilgrims'))}
    ${ptile('quiz',FOTO_HERO[4].f,'🎯',u('quiz'),L('Uji kefahaman anda','Test your understanding'))}
  </div>
  <div class="h2">💡 ${u('tipDay')} <span class="sub"><button class="mini" id="nextTip">↻ ${u('another')}</button></span></div>
  <div class="tipbox pop">${esc(T(tip.t))}</div>

  <div class="card hcl" data-go="check"><div class="row"><b>✅ ${T(L('Senarai persiapan','Preparation checklist'))}</b><div class="spacer"></div><b class="small">${cs.done}/${cs.total}</b><span class="chev">›</span></div>
   <div class="bar" style="margin-top:8px"><i style="width:${cs.total?cs.done/cs.total*100:0}%"></i></div>
   <div class="small muted" style="margin-top:6px">${cs.total&&cs.done===cs.total?T(L('🎉 Semua siap! Semoga dipermudahkan.','🎉 All done! May it be made easy.')):T(L('Tekan untuk tanda dokumen, pakaian, ubat & lain-lain.','Tap to tick documents, clothing, medicine & more.'))}</div></div>
  ${footer()}`;
};
function ptile(go,f,ic,b,s){ return `<div class="tile ptile" data-go="${go}">${photo(f,ic,'thumb')}<div class="pt"><b>${tx(b)}</b><small>${tx(s)}</small></div></div>`; }
function tx(v){ return v && typeof v==='object' ? T(v) : (v??''); }
function tile(go,ic,b,s){ return `<div class="tile" data-go="${go}"><span class="ic">${ic}</span><b>${tx(b)}</b><small>${tx(s)}</small></div>`; }
function footer(){ return `<div class="footer"><b>Teman Umrah</b> v${APP_VER} — Aziz Mohamad, Faith Development Division<br>Works offline · Data stays on this device</div>`; }

/* ---------- GUIDE ---------- */
VIEWS.guide = (r) => {
  if(r.a && r.a.startsWith('s')) return stepView(r.a);
  if(r.a==='ihram') return ihramView();
  if(r.a==='women') return listView('🌸', L('Wanita & haid','Women & menstruation'), WOMEN_INFO, 'tipbox');
  if(r.a==='repeat') return listView('🔁', L('Umrah kedua & tawaf wada\'','Repeat Umrah & farewell tawaf'), REPEAT_INFO, 'tipbox');
  if(r.a==='prayer') return listView('🕌', L('Solat musafir & dalam pesawat','Travel & in-flight prayer'), PRAYER_TRAVEL, 'tipbox');
  if(r.a==='dam') return listView('⚖️', DAM_INFO.t, DAM_INFO.li, 'warnbox');
  const ss=stepStats();
  return `
  <div class="h1">${u('umrahSteps')}</div>
  <div class="muted small">${T(L('5 rukun: niat ihram → tawaf → saie → tahallul → tertib. Tekan setiap langkah untuk butiran, doa & tips.','5 pillars: ihram → tawaf → sa\'i → tahallul → order. Tap a step for details, duas & tips.'))}</div>
  <div class="row" style="margin:12px 0 14px"><div class="bar" style="flex:1"><i style="width:${ss.done/ss.total*100}%"></i></div><b class="small">${ss.done}/${ss.total}</b></div>
  <div class="steps stag">${STEPS.map((s,i)=>`
    <div class="step ${S.done[s.id]?'done':''}" data-go="guide/${s.id}">
      <div class="sthumb">${photo(FOTO_STEP[s.id],s.icon,'thumb')}${S.done[s.id]?'<span class="okmark">✓</span>':`<span class="snum">${i+1}</span>`}</div>
      <div><div class="meta"><span class="tag ${s.tag}">${tagName(s.tag)}</span><span class="small muted">${i+1}/${STEPS.length}</span></div>
      <b>${T(s.t)}</b><div class="small muted">${T(s.sum)}</div></div><div class="chev">›</div>
    </div>`).join('')}</div>
  <div class="h2">📚 ${u('more')}</div>
  <div class="grid2">
    ${tile('guide/ihram','🚫',L('Pantang larang ihram','Ihram prohibitions'),L('Apa yang dilarang & dibenarkan','What is forbidden & allowed'))}
    ${tile('guide/women','🌸',L('Wanita & haid','Women & menses'),L('Niat bersyarat, pil, hukum','Conditional intention, pills, rulings'))}
    ${tile('guide/repeat','🔁',L('Umrah kedua & wada\'','Repeat Umrah & farewell'),L('Tan\'im, Ji\'ranah, tawaf wada\'','Tan\'im, Ji\'ranah, farewell tawaf'))}
    ${tile('guide/prayer','🕌',L('Solat musafir','Travel prayers'),L('Jamak, qasar, dalam pesawat','Combine, shorten, in-flight'))}
    ${tile('guide/dam','⚖️',L('Dam ringkas','Dam in brief'),L('Jika terlanggar pantang','If a rule is broken'))}
    ${tile('madinah','🌙',u('madinah'),L('Ziarah & Raudhah','Ziyarah & Rawdah'))}
  </div>`;
};
function tagName(t){ return T({rukun:L('Rukun','Pillar'),wajib:L('Wajib','Obligatory'),sunat:L('Sunat','Sunnah'),info:L('Info','Info')}[t]); }
function stepView(id){
  const i = STEPS.findIndex(s=>s.id===id); const s=STEPS[i]; if(!s) return VIEWS.guide({});
  after(()=>{ $('#doneBtn').onclick=()=>{ S.done[s.id]=!S.done[s.id]; save(); if(S.done[s.id]){ vib(30); toast('✓ '+T(s.t)); } render(); }; });
  return `
  <div class="banner">${photo(FOTO_STEP[s.id],s.icon,'fill',T(s.t))}<div class="bshade"></div>
   <div class="btxt"><span class="tag ${s.tag}">${tagName(s.tag)}</span> <span class="small" style="opacity:.85">${T(L('Langkah','Step'))} ${i+1}/${STEPS.length}</span><div class="h1" style="margin:4px 0 0">${s.icon} ${T(s.t)}</div></div></div>
  <p class="muted">${T(s.sum)}</p>
  <div class="card block" style="margin-top:12px">${s.blocks.map(b=>`<h4>${T(b.h)}</h4><ul>${b.li.map(x=>`<li>${esc(T(x))}</li>`).join('')}</ul>`).join('')}</div>
  ${s.doa?.length?`<div class="h2">📿 ${u('doaRel')}</div>${s.doa.map(doaChip).join('')}`:''}
  ${s.tips?.length?`<div class="h2">💬 ${u('tipsJ')}</div>${s.tips.map(t=>`<div class="tipbox">${esc(T(t))}</div>`).join('')}`:''}
  <button class="btn block ${S.done[s.id]?'ghost':''}" id="doneBtn" style="margin-top:16px">${S.done[s.id]?u('doneLbl'):'☑ '+u('markDone')}</button>
  <div class="row" style="margin-top:10px">
    ${i>0?`<button class="btn ghost" data-go="guide/${STEPS[i-1].id}">‹ ${u('prev')}</button>`:''}<div class="spacer"></div>
    ${i<STEPS.length-1?`<button class="btn ghost" data-go="guide/${STEPS[i+1].id}">${u('next')} ›</button>`:''}
  </div>`;
}
function doaChip(id){ const d=DOA.find(x=>x.id===id); if(!d) return '';
  return `<div class="doachip" data-doa="${d.id}"><span>📿</span><b class="small">${T(d.t)}</b>${d.ar?`<span class="ar">${d.ar}</span>`:''}</div>`; }
function listView(icon, title, arr, cls){
  return `<div class="h1">${icon} ${T(title)}</div>${arr.map(x=>`<div class="${cls}">${esc(T(x))}</div>`).join('')}
  <div class="warnbox small">${u('disclaimer')}</div>`;
}
function ihramView(){
  const f = route().b || 'a';
  const rows = IHRAM_RULES.filter(r=> f==='a' || r.who==='a' || r.who===f);
  return `<div class="h1">🚫 ${T(L('Pantang larang ihram','Ihram prohibitions'))}</div>
  <div class="muted small">${T(L('Bermula selepas niat ihram hingga tahallul.','From the intention of ihram until tahallul.'))}</div>
  <div class="chips" style="margin-top:10px">${[['a',u('all')],['m',u('men')],['f',u('women')]].map(([k,l])=>`<button class="chip ${f===k?'on':''}" data-go="guide/ihram/${k}">${l}</button>`).join('')}</div>
  ${rows.map(r=>`<div class="card"><div class="row" style="align-items:flex-start"><span style="font-size:20px">⛔</span><div><b>${esc(T(r.t))}</b>
    ${r.who!=='a'?`<span class="who">${r.who==='m'?u('men'):u('women')}</span>`:''}
    ${r.ok?`<div class="small muted" style="margin-top:6px">✅ ${esc(T(r.ok))}</div>`:''}</div></div></div>`).join('')}
  <div class="h2">⚖️ ${T(DAM_INFO.t)}</div>${DAM_INFO.li.map(x=>`<div class="warnbox">${esc(T(x))}</div>`).join('')}`;
}

/* ---------- DOA ---------- */
VIEWS.doa = (r) => {
  const cat = r.a || 'all'; const q = (S._doaQ||'').toLowerCase();
  let list = DOA.filter(d => cat==='all' || (cat==='fav' ? S.fav.includes(d.id) : d.cat===cat));
  if(q) list = list.filter(d => [T(d.t),d.rumi,T(d.m)].join(' ').toLowerCase().includes(q));
  after(()=>{ const i=$('#dq'); i.addEventListener('input',e=>{ S._doaQ=e.target.value; const p=e.target.selectionStart; render(); const n=$('#dq'); n.focus(); n.setSelectionRange(p,p); }); });
  const cobj = DOA_CATS.find(c=>c.id===cat);
  return `
  <div class="banner short">${photo(FOTO_DOA[cat]||FOTO_DOA.all, cobj?.icon||'📿','fill')}<div class="bshade"></div><div class="btxt"><div class="h1" style="margin:0">📿 ${cobj?T(cobj.t):cat==='fav'?'⭐ '+u('fav'):u('doa')}</div><div class="small" style="opacity:.85">${list.length} ${T(L('doa & bacaan','duas & recitations'))}</div></div></div>
  <input type="search" id="dq" placeholder="${u('search')}" value="${esc(S._doaQ||'')}">
  <div class="chips" style="margin-top:10px">
    <button class="chip ${cat==='all'?'on':''}" data-go="doa">${u('all')}</button>
    <button class="chip ${cat==='fav'?'on':''}" data-go="doa/fav">⭐ ${u('fav')}</button>
    ${DOA_CATS.map(c=>`<button class="chip ${cat===c.id?'on':''}" data-go="doa/${c.id}">${c.icon} ${T(c.t)}</button>`).join('')}
  </div>
  ${list.length? list.map(doaCard).join('') : `<div class="empty">${cat==='fav'?T(L('Tekan ☆ pada doa untuk simpan di sini.','Tap ☆ on a dua to save it here.')):'—'}</div>`}
  <div class="small muted" style="margin-top:8px">${T(L('Ayat al-Quran dipaparkan sebagai gambar. Rumi ialah panduan sebutan sahaja — belajar sebutan sebenar dengan guru.','Quranic verses are shown as images. Transliteration is a guide only — learn proper pronunciation from a teacher.'))}</div>`;
};
function doaCard(d){
  const fav = S.fav.includes(d.id);
  const qimg = d.quran ? (MEDIA.img[d.quran.img] ? `<div class="qimg"><img src="${imgSrc(d.quran.img)}" alt="${d.quran.ref}"></div>`
                       : `<div class="qph"><b>📖 ${d.quran.ref}</b>${u('qnote')} <span class="kbd">img/${d.quran.img}</span></div>`) : '';
  return `<div class="doa" id="d-${d.id}">
   <div class="hd"><b>${T(d.t)}</b><button class="star ${fav?'on':''}" data-fav="${d.id}" aria-label="fav">${fav?'★':'☆'}</button></div>
   ${qimg}
   ${d.ar?`<div class="arabic">${d.ar}</div>`:''}
   ${d.ar2?`<div class="arabic">${d.ar2}</div>`:''}
   ${d.rumi?`<div class="rumi">${esc(d.rumi)}</div>`:''}
   <div class="maksud">${esc(T(d.m))}</div>
   ${d.note?`<div class="note">ℹ️ ${esc(T(d.note))}</div>`:''}
   <div class="tools">
     ${d.audio && MEDIA.audio[d.audio] ? `<button class="mini" data-play="${d.audio}">▶ ${u('play')}</button>`:''}
     <button class="mini" data-copy="${d.id}">⧉ ${u('copy')}</button>
   </div>${audioNote(d.audio)}${(typeof DOA_YT!=='undefined' && DOA_YT[d.id])?`<a class="ytlink" href="https://youtu.be/${DOA_YT[d.id][0]}" target="_blank" rel="noopener">▶️ ${T(L('Dengar di YouTube','Listen on YouTube'))} — ${esc(DOA_YT[d.id][1])} <small>(${T(L('perlu internet','needs internet'))})</small></a>`:''}</div>`;
}
function audioNote(k){ if(!k || !MEDIA.audio[k] || typeof AUDIO_CREDIT==='undefined') return ''; const c=AUDIO_CREDIT.find(x=>x[0]===k); if(!c) return '';
  const jm = c[2].startsWith('CC BY-NC');
  return `<div class="small muted" style="margin-top:6px">🔊 ${esc(c[1])}${jm?' — '+T(L('versi panduan Indonesia; lafaz mungkin berbeza sedikit daripada teks di atas','Indonesian guide version; wording may differ slightly from the text above')):''}${c[0]==='doa-maqam-ibrahim'||c[0]==='doa-multazam'?' — '+T(L('ayat penuh','full verse')):''}</div>`; }
function openDoa(id){ const d=DOA.find(x=>x.id===id); if(!d) return; openSheet(doaCard(d)); }

/* ---------- CHECKLIST ---------- */
VIEWS.check = (r) => {
  const cat = r.a || CHECK_CATS[0].id;
  const items = checkVisible().filter(c=>c.cat===cat);
  const cust = S.custom.filter(c=>c.cat===cat);
  const st = checkStats();
  after(()=>{
    $('#addBtn').onclick=()=>{ const v=$('#addIn').value.trim(); if(!v) return; S.custom.push({id:'u'+Date.now(), cat, t:{bm:v,en:v}, mine:true}); save(); render(); };
    $$('[data-prof]').forEach(b=>b.onclick=()=>{ const k=b.dataset.prof; S.profile[k]=!S.profile[k]; save(); render(); });
  });
  const catStat = c => { const all=[...checkVisible().filter(x=>x.cat===c), ...S.custom.filter(x=>x.cat===c)]; return all.length? `${all.filter(x=>S.check[x.id]).length}/${all.length}`:'0'; };
  return `
  <div class="h1">✅ ${T(L('Senarai persiapan','Preparation checklist'))}</div>
  <div class="row" style="margin:6px 0 12px"><div class="bar" style="flex:1"><i style="width:${st.total?st.done/st.total*100:0}%"></i></div><b class="small">${st.done}/${st.total}</b></div>
  <div class="small muted" style="margin-bottom:6px">${u('profile')}</div>
  <div class="chips">${[['m',u('men'),'👳'],['f',u('women'),'🧕'],['k',u('kids'),'👶'],['o',u('elder'),'👴']].map(([k,l,ic])=>`<button class="chip ${S.profile[k]?'on':''}" data-prof="${k}">${ic} ${l}</button>`).join('')}</div>
  <div class="chips">${CHECK_CATS.map(c=>`<button class="chip ${cat===c.id?'on':''}" data-go="check/${c.id}">${c.icon} ${T(c.t)} <span style="opacity:.7">${catStat(c.id)}</span></button>`).join('')}</div>
  <div class="card" style="padding:4px 6px">
   ${[...items,...cust].map(c=>`<div class="ci ${S.check[c.id]?'on':''}" data-chk="${c.id}"><div class="box">${S.check[c.id]?'✓':''}</div>
     <div class="txt" style="flex:1">${esc(T(c.t))}${c.who&&c.who!=='a'?`<span class="who">${{m:u('men'),f:u('women'),k:u('kids'),o:u('elder')}[c.who]}</span>`:''}
     ${c.tip?`<span class="tip">💡 ${esc(T(c.tip))}</span>`:''}</div>${c.mine?`<button class="mini" data-del="${c.id}">✕</button>`:''}</div>`).join('') || `<div class="empty">—</div>`}
  </div>
  <div class="row" style="margin-top:10px"><input type="text" id="addIn" placeholder="${u('addItem')}"><button class="btn" id="addBtn">${u('add')}</button></div>`;
};

/* ---------- TOOLS ---------- */
/* ============ MOD TANAH SUCI (skrin penuh, berasingan) ============ */
const MOD_ITEMS = [
 ['tawaf','🕋',()=>u('tawafC'),L('Kira 7 pusingan + doa','Count 7 rounds + duas')],
 ['saie','⛰️',()=>u('saieC'),L('Safa ⇄ Marwah + doa','Safa ⇄ Marwah + duas')],
 ['raudhah','🌿',()=>T(L('Raudhah','Rawdah')),L('Pemasa slot Instant Track','Instant Track slot timer')],
 ['qr','🔳',()=>u('qr'),L('Simpan & papar QR','Save & show your QR')],
 ['kiblat','🧭',()=>u('qibla'),L('Kompas kiblat','Qibla compass')],
 ['sos','🆘',()=>u('emergency'),L('Nombor penting','Key numbers')],
 ['mine','🪪',()=>u('mine'),L('Hotel, mutawwif, titik jumpa','Hotel, mutawwif, meeting point')],
 ['phrases','💬',()=>u('phrases'),L('Cakap dengan peniaga','Talk to sellers')],
 ['money','💱',()=>'RM ⇄ SAR',L('Tukar harga','Convert prices')],
 ['scam','🛡️',()=>u('scam'),L('Taktik penipu','Scammer tricks')]
];
VIEWS.mod = (r) => {
  const a = r.a==='emergency'?'sos':r.a==='currency'?'money':r.a;
  const it = MOD_ITEMS.find(x=>x[0]===a);
  const head = `<div class="modhead">${it?`<button class="modback" data-go="mod">‹</button>`:'<span style="font-size:26px">🕋</span>'}
    <div class="ttl"><b>${it?it[2]():u('modT')}</b><small>${it?u('modT'):T(L('Alat semasa di Makkah & Madinah','Tools for Makkah & Madinah'))}</small></div>
    <button class="modexit" data-go="home">✕ ${u('exitMod')}</button></div>`;
  let body='';
  if(!it){
    body = `<div class="modbg">${photo(FOTO_MOD,'🕋','fill')}<div class="bshade"></div><div class="btxt"><div class="ar" style="font-family:var(--font-ar);font-size:26px;direction:rtl">حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ</div><div class="small">${T(L('Butang besar, senang ditekan sambil berjalan.','Big buttons, easy to tap on the move.'))}</div></div></div>
    <div class="modgrid stag">${MOD_ITEMS.map(([k,ic,t,d])=>`<button class="modtile" data-go="mod/${k}"><span class="ic">${ic}</span><b>${t()}</b><small>${T(d)}</small></button>`).join('')}</div>`;
  }
  else if(a==='tawaf'||a==='saie') body=counterView(a);
  else if(a==='raudhah') body=raudhahTool();
  else if(a==='qr') body=qrTool();
  else if(a==='kiblat') body=qiblaTool();
  else if(a==='sos') body=sosView();
  else if(a==='mine') body=mineView();
  else if(a==='phrases') body=phrasesView();
  else if(a==='money') body=currencyView();
  else if(a==='scam') body=scamView();
  return head + `<div class="modbody">${body}</div>`;
};
let wakeLock=null;
async function toggleWake(on){ try{ if(on && 'wakeLock' in navigator){ wakeLock=await navigator.wakeLock.request('screen'); } else if(wakeLock){ await wakeLock.release(); wakeLock=null; } }catch(e){ toast(S.lang==='bm'?'Tidak disokong pada peranti ini':'Not supported on this device'); } }
function confetti(){ const cols=['#d9b45b','#f3d98f','#3ecf8e','#5aa9ff','#ffffff','#ff7b72'];
  for(let i=0;i<60;i++){ const c=document.createElement('i'); c.className='conf'; c.style.left=Math.random()*100+'vw'; c.style.background=cols[i%cols.length];
    c.style.animationDelay=(Math.random()*.4)+'s'; c.style.animationDuration=(1.6+Math.random()*1.4)+'s'; c.style.transform=`rotate(${Math.random()*360}deg)`; document.body.appendChild(c); setTimeout(()=>c.remove(),3400); } }
function qdoa(ar, rumi, m){ return `<div class="qd">${ar?`<div class="qar">${ar}</div>`:''}${rumi?`<div class="qrm">${esc(rumi)}</div>`:''}${m?`<div class="qm">${esc(T(m))}</div>`:''}</div>`; }
function counterView(kind){
  const c = S[kind]; const n=c.n;
  const segs = Array.from({length:7},(_,i)=>{ const a0=-90+i*(360/7)+2, a1=a0+(360/7)-4; return arc(150,150,128,a0,a1, i<n, i===n-1 && S._pop); }).join('');
  let dir='', hint='', doas='';
  if(kind==='tawaf'){
    dir = n>=7 ? T(L('Tawaf selesai! 🎉','Tawaf complete! 🎉')) : T(L('Pusingan ','Round '))+(n+1);
    hint = n>=7 ? T(L('Solat sunat tawaf 2 rakaat, berdoa di Multazam & minum zamzam. Kemudian ke Safa.','Pray 2 rakaat, dua at Multazam & drink Zamzam. Then go to Safa.'))
       : n===0 ? T(L('Mula di garisan Hajar Aswad (lampu hijau). Niat, istilam & takbir.','Start at the Black Stone line (green light). Intend, istilam & takbir.'))
       : T(L('Tekan apabila tiba semula di garisan Hajar Aswad.','Tap when you reach the Black Stone line again.')) + (n<3?T(L(' Lelaki: ramal pada 3 pusingan pertama.',' Men: ramal in the first 3 rounds.')):'');
    doas = n>=7 ? qdoa('اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ','Allahumma inni as\'aluka \'ilman nafi\'a, wa rizqan wasi\'a, wa syifa\'an min kulli da\'.',L('Doa minum zamzam','Dua for Zamzam'))
      : `<div class="qlabel">📍 ${T(L('Di garisan Hajar Aswad','At the Black Stone line'))}</div>${qdoa('بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ','Bismillahi wallahu akbar',null)}
         <div class="qlabel">📍 ${T(L('Rukun Yamani → Hajar Aswad','Yemeni Corner → Black Stone'))}</div>${qdoa(null,'Rabbana atina fid dunya hasanah, wa fil akhirati hasanah, wa qina \'azaban nar.',L('Ayat Al-Baqarah 2:201 — lihat Doa untuk gambar ayat','Al-Baqarah 2:201 — see Duas for the verse image'))}
         <div class="qlabel">📿 ${T(L('Sepanjang tawaf','During tawaf'))}</div>${qdoa('سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ','Subhanallah, walhamdulillah, wa la ilaha illallah, wallahu akbar.',L('Atau doa apa sahaja dalam bahasa sendiri.','Or any dua in your own language.'))}`;
  } else {
    dir = n>=7 ? T(L('Saie selesai di Marwah! 🎉','Sa\'i complete at Marwah! 🎉')) : (n%2===0 ? 'Safa → Marwah' : 'Marwah → Safa');
    hint = n>=7 ? T(L('Teruskan dengan tahallul (bergunting/bercukur). Alhamdulillah!','Proceed to tahallul (trim/shave). Alhamdulillah!'))
       : n===0 ? T(L('Naik Safa, hadap Kaabah. Baca ayat (sekali), zikir 3x & berdoa. Kemudian jalan ke Marwah.','Climb Safa, face the Kaabah. Recite the verse (once), dhikr 3x & dua. Then walk to Marwah.'))
       : T(L('Tekan apabila sampai di ','Tap on reaching ')) + (n%2===1?'Marwah':'Safa') + '.';
    doas = n>=7 ? `<div class="okbox">✂️ ${T(L('Gunting sekurang-kurangnya 3 helai rambut. Lelaki afdal bercukur.','Cut at least 3 strands. Men preferably shave.'))}</div>`
      : `${n===0?`<div class="qlabel">📍 ${T(L('Mula di Safa (sekali sahaja)','Start at Safa (once only)'))}</div>${qdoa('أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ','Innas Safa wal Marwata min sya\'a\'irillah… Abda\'u bima bada\'allahu bih.',L('Bahagian pertama ialah ayat 2:158.','The first part is verse 2:158.'))}`:''}
         <div class="qlabel">⛰️ ${T(L('Di atas Safa / Marwah (3x)','On Safa / Marwah (3x)'))}</div>${qdoa('اللَّهُ أَكْبَرُ (٣) لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ','Allahu akbar (3x). La ilaha illallahu wahdahu la syarika lah, lahul mulku wa lahul hamdu wa huwa \'ala kulli syai\'in qadir…',null)}
         <div class="qlabel">💚 ${T(L('Antara lampu hijau','Between the green lights'))}</div>${qdoa('رَبِّ اغْفِرْ وَارْحَمْ، إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ','Rabbighfir warham, innaka antal a\'azzul akram.',L('Lelaki lari-lari anak; wanita berjalan biasa.','Men jog; women walk normally.'))}`;
  }
  after(()=>{
    $('#tap').onclick=()=>{ if(c.n>=7) return; c.n++; c.log.push(new Date().toTimeString().slice(0,5)); save(); vib(c.n>=7?[80,60,80,60,200]:60); S._pop=true; render(); S._pop=false; if(c.n>=7) confetti(); };
    $('#undo').onclick=()=>{ if(c.n>0){ c.n--; c.log.pop(); save(); render(); } };
    $('#reset').onclick=()=>{ if(confirm(S.lang==='bm'?'Set semula kaunter?':'Reset counter?')){ c.n=0; c.log=[]; save(); render(); } };
    $('#wake').onclick=e=>{ const on=!e.currentTarget.classList.contains('on'); e.currentTarget.classList.toggle('on',on); toggleWake(on); };
  });
  const orbit = kind==='tawaf' ? `<div class="orbit"><span class="kb"></span><i class="walker"></i></div>` : `<div class="saiebar"><span>S</span><i class="walker2 ${n%2?'rev':''}"></i><span>M</span></div>`;
  return `<div class="counter">
   <div class="big"><svg viewBox="0 0 300 300">${segs}</svg>
     <div class="center">${orbit}<div class="n ${S._pop?'popn':''}">${Math.min(n,7)}</div><div class="of">/ 7</div></div></div>
   <div class="dir">${dir}</div><div class="hint">${hint}</div>
   <button class="btn tapbtn" id="tap" ${n>=7?'disabled style="opacity:.5"':''}>＋ ${u('tapPlus')}</button>
   <div class="row" style="margin-top:10px"><button class="btn ghost" id="undo" style="flex:1">↶ ${u('undo')}</button><button class="btn ghost" id="reset" style="flex:1">⟲ ${u('reset')}</button></div>
   ${c.log.length?`<div class="log">${c.log.map((t,i)=>`<span>${i+1} · ${t}</span>`).join('')}</div>`:''}
   <div class="row" style="margin-top:10px;gap:8px"><a class="btn ghost" style="flex:1" href="${panoUrl(kind==='tawaf'?PANO.kaabah[0]:PANO.saie[0])}" target="_blank" rel="noopener">🌐 ${T(L('Lihat 360°','View 360°'))}</a><button class="btn ghost" style="flex:1" data-go="map/${kind==='tawaf'?'kaabah':'saie'}">🗺️ ${T(L('Peta & foto','Map & photos'))}</button></div>
   <div class="qdoas">${doas}</div>
   <div class="row card" style="margin-top:14px;text-align:left"><div style="flex:1"><b class="small">${u('keepAwake')}</b><div class="small muted">${T(L('Elak skrin padam di tengah tawaf/saie.','Prevents the screen sleeping mid-ritual.'))}</div></div><button class="toggle ${wakeLock?'on':''}" id="wake"></button></div>
   <div class="warnbox small" style="text-align:left">${kind==='tawaf'?T(L('Ragu-ragu bilangan? Ambil yang kecil (yakin). Kaabah sentiasa di kiri; jangan masuk Hijr Ismail.','Unsure of the count? Take the lower (certain) number. Kaabah always on the left; do not enter Hijr Ismail.'))
      :T(L('Safa→Marwah = 1, Marwah→Safa = 2. Perjalanan ke-7 berakhir di Marwah.','Safa→Marwah = 1, Marwah→Safa = 2. The 7th leg ends at Marwah.'))}</div>
  </div>`;
}
function arc(cx,cy,r,a0,a1,on,fresh){ const p=a=>[cx+r*Math.cos(a*Math.PI/180), cy+r*Math.sin(a*Math.PI/180)]; const [x0,y0]=p(a0),[x1,y1]=p(a1);
  return `<path d="M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}" fill="none" stroke="${on?'var(--acc)':'var(--card2)'}" stroke-width="26" stroke-linecap="round" ${fresh?'class="segnew"':''}/>`; }

function raudhahTool(){
  after(()=>{
    $$('[data-int]').forEach(b=>b.onclick=()=>{ S.slotInt=+b.dataset.int; save(); render(); });
    const tick=()=>{ const el=$('#slotT'); if(!el){ clearInterval(window._slotI); return; }
      const now=new Date(), m=now.getMinutes(), sec=now.getSeconds(), I=S.slotInt;
      const left = ((I - (m % I)) * 60 - sec) % (I*60) || I*60;
      el.textContent = String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');
      const nx=new Date(now.getTime()+left*1000); $('#slotN').textContent=nx.toTimeString().slice(0,5);
      el.classList.toggle('urgent', left<=120); if(left===120) vib([100,80,100]); };
    clearInterval(window._slotI); window._slotI=setInterval(tick,1000); tick();
  });
  return `<div class="card" style="text-align:center"><div class="small muted">${T(L('Slot baru dikatakan dibuka setiap:','New slots reportedly open every:'))}</div>
   <div class="chips" style="justify-content:center;margin:8px 0">${[10,20,30].map(v=>`<button class="chip ${S.slotInt===v?'on':''}" data-int="${v}">${v} min</button>`).join('')}</div>
   <div class="timer" id="slotT">--:--</div><div class="small muted">${T(L('ke pembukaan seterusnya pada','until the next opening at'))} <b id="slotN">--:--</b></div>
   <div class="small muted" style="margin-top:6px">${T(L('Bergetar 2 minit sebelum. Standby di skrin tempahan; cari simbol kilat hijau.','Vibrates 2 minutes before. Wait on the booking screen; look for the green lightning icon.'))}</div></div>
  <div class="warnbox small">${T(L('Rasmi: permit PERCUMA melalui Nusuk sahaja · sekali setiap 365 hari · ~10 minit di dalam · batalkan jika tidak dapat hadir.','Official: FREE permit via Nusuk only · once every 365 days · ~10 minutes inside · cancel if you cannot attend.'))}</div>
  <div class="card block small"><ul>
   <li>${T(L('Lokasi Nusuk: "Always". Tempahan secara individu.','Nusuk location: "Always". Bookings are individual.'))}</li>
   <li>${T(L('"Not enough capacity"? Undur & cuba lagi — ada yang cuba 10–15 kali.','"Not enough capacity"? Go back & retry — some try 10–15 times.'))}</li>
   <li>${T(L('Lelaki: slot 18:00–18:29 boleh kekal hingga Isyak. Wanita: cuba dari 8 pagi.','Men: 18:00–18:29 slot lasts until Isha. Women: try from 8am.'))}</li>
   <li>${T(L('Beratur paling lewat 45 minit sebelum slot. Jangan tunjuk QR kepada orang lain.','Queue 45 minutes before. Never show your QR to strangers.'))}</li></ul></div>
  <button class="btn block" data-go="mod/qr">🔳 ${u('qr')}</button>`;
}
function qrTool(){
  after(()=>{
    $('#qrIn').onchange=e=>{ const f=e.target.files[0]; if(!f) return; const rd=new FileReader(); rd.onload=()=>{ const im=new Image(); im.onload=()=>{
      const k=Math.min(1,700/Math.max(im.width,im.height)); const cv=document.createElement('canvas'); cv.width=im.width*k; cv.height=im.height*k; cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
      S.qr.push({id:Date.now(), label:$('#qrLbl').value||f.name, img:cv.toDataURL('image/jpeg',.85)}); save(); render(); toast('✓'); }; im.src=rd.result; }; rd.readAsDataURL(f); };
    $$('[data-qrshow]').forEach(b=>b.onclick=()=>{ const q=S.qr.find(x=>x.id==b.dataset.qrshow); const d=document.createElement('div'); d.className='bigshow'; d.innerHTML=`<img src="${q.img}" style="max-width:92vw;max-height:70vh"><div style="font-size:20px;margin-top:14px">${esc(q.label)}</div><small>${S.lang==='bm'?'Naikkan kecerahan skrin · tekan untuk tutup':'Raise brightness · tap to close'}</small>`; d.onclick=()=>d.remove(); document.body.appendChild(d); });
    $$('[data-qrdel]').forEach(b=>b.onclick=()=>{ if(confirm('?')){ S.qr=S.qr.filter(x=>x.id!=b.dataset.qrdel); save(); render(); } });
  });
  return `<div class="card"><b>${T(L('Tambah screenshot QR','Add a QR screenshot'))}</b>
   <input type="text" id="qrLbl" placeholder="${T(L('Label, cth: Raudhah 12 Dis 18:00','Label, e.g. Rawdah 12 Dec 18:00'))}" style="margin:8px 0">
   <label class="btn block">📷 ${T(L('Pilih gambar','Choose image'))}<input type="file" id="qrIn" accept="image/*" hidden></label>
   <div class="small muted" style="margin-top:6px">${T(L('Disimpan dalam peranti ini sahaja. Boleh dibuka tanpa internet.','Stored on this device only. Opens without internet.'))}</div></div>
  ${S.qr.length?S.qr.map(q=>`<div class="card row"><img src="${q.img}" style="width:64px;height:64px;object-fit:cover;border-radius:10px"><div style="flex:1"><b class="small">${esc(q.label)}</b></div><button class="btn" data-qrshow="${q.id}">🔍</button><button class="mini" data-qrdel="${q.id}">✕</button></div>`).join('')
   :`<div class="empty">🔳<br>${T(L('Belum ada QR disimpan.','No QR saved yet.'))}</div>`}`;
}
const QCITY = {mad:['Madinah',24.4672,39.6111], jed:['Jeddah',21.4858,39.1925], taif:['Taif',21.2703,40.4158], kl:['Kuala Lumpur',3.139,101.6869]};
function qBearing(lat,lon){ const r=Math.PI/180, f1=lat*r, f2=21.4225*r, dl=(39.8262-lon)*r;
  return (Math.atan2(Math.sin(dl)*Math.cos(f2), Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(dl))/r+360)%360; }
function qiblaTool(){
  const loc = S.qCity && (QCITY[S.qCity] || (S.qCity.startsWith('gps:') ? ['GPS',...S.qCity.slice(4).split(',').map(Number)] : null));
  const brg = loc ? qBearing(loc[1],loc[2]) : null;
  after(()=>{
    $$('[data-city]').forEach(b=>b.onclick=()=>{ S.qCity=b.dataset.city; save(); render(); });
    $('#gps').onclick=()=>{ if(!navigator.geolocation) return toast('✗ GPS'); navigator.geolocation.getCurrentPosition(p=>{ S.qCity='gps:'+p.coords.latitude.toFixed(4)+','+p.coords.longitude.toFixed(4); save(); render(); }, ()=>toast(S.lang==='bm'?'Lokasi tidak dapat dibaca — pilih bandar':'Location unavailable — pick a city'), {enableHighAccuracy:true,timeout:10000}); };
    $('#comp').onclick=async()=>{ try{ if(typeof DeviceOrientationEvent!=='undefined' && DeviceOrientationEvent.requestPermission){ const st=await DeviceOrientationEvent.requestPermission(); if(st!=='granted') return toast('✗'); } }catch(e){}
      const on=e=>{ let h = e.webkitCompassHeading ?? (e.absolute||e.type==='deviceorientationabsolute' ? 360-e.alpha : null); if(h==null||isNaN(h)) return;
        const dial=$('#dial'); if(!dial) return; dial.style.transform=`rotate(${-h}deg)`; $('#hdg').textContent=Math.round(h)+'°';
        if(brg!=null){ const diff=((brg-h+540)%360)-180; $('#qok').classList.toggle('on', Math.abs(diff)<5); } };
      window.addEventListener('deviceorientationabsolute', on); window.addEventListener('deviceorientation', on); toast(S.lang==='bm'?'Pegang telefon rata':'Hold the phone flat'); };
  });
  return `<div class="card" style="text-align:center">
   <div class="compass"><div id="dial" class="dial">
     ${['N','E','S','W'].map((d,i)=>`<b style="transform:rotate(${i*90}deg) translateY(-118px) rotate(${-i*90}deg)">${d}</b>`).join('')}
     ${brg!=null?`<div class="qneedle" style="transform:rotate(${brg}deg)"><span>🕋</span></div>`:''}</div>
     <div class="pointer"></div><div id="qok" class="qok">✓</div></div>
   <div class="h1" style="margin:6px 0 0">${brg!=null?Math.round(brg)+'°':'—'}</div>
   <div class="small muted">${brg!=null?T(L('arah kiblat dari Utara','qibla bearing from North'))+' · '+esc(loc[0]):T(L('Pilih lokasi di bawah','Choose a location below'))} · ${T(L('Arah telefon','Phone heading'))}: <b id="hdg">–</b></div>
   <button class="btn block" id="comp" style="margin-top:10px">🧭 ${T(L('Hidupkan kompas','Start compass'))}</button></div>
  <div class="chips"><button class="chip" id="gps">📍 ${T(L('Lokasi saya','My location'))}</button>${Object.entries(QCITY).map(([k,v])=>`<button class="chip ${S.qCity===k?'on':''}" data-city="${k}">${v[0]}</button>`).join('')}</div>
  <div class="tipbox small">${T(L('Di Masjidil Haram, ikut saf menghadap Kaabah — kompas tidak diperlukan. Kompas telefon dipengaruhi besi & magnet; gerakkan telefon bentuk "8" untuk kalibrasi. Semak dengan arah kiblat di hotel.','In Masjid al-Haram, follow the rows facing the Kaabah — no compass needed. Phone compasses are affected by metal & magnets; move the phone in a figure "8" to calibrate. Cross-check with the hotel\'s qibla sign.'))}</div>`;
}
function sosView(){
  return `<div class="card">${NUMBERS.map(([n,d])=>`<a class="sosrow" href="tel:${n.replace(/\s/g,'')}"><span class="n">${n}</span><span class="small">${esc(T(d))}</span><span class="call">📞</span></a>`).join('')}</div>
  <div class="tipbox small">${T(L('Jika sesat dalam masjid: pergi ke pusat orang hilang (Lost Persons) atau beritahu pegawai keselamatan. Barang hilang: pusat barang hilang di dataran timur Masjidil Haram (sebelah Perpustakaan Makkah). Anak & warga emas: ambil gelang keselamatan percuma di pintu utama.','If lost in the mosque: go to a Lost Persons point or tell security. Lost items: the lost-property centre in the eastern courtyard (next to the Makkah Library). Kids & elderly: get a free safety wristband at the main gates.'))}</div>
  <button class="btn block ghost" data-go="mod/mine">🪪 ${u('mine')}</button>`;
}
function mineView(){
  const F=[['mutawwif',L('Mutawwif / ketua kumpulan','Mutawwif / group leader')],['agency',L('Agensi (Malaysia)','Agency (Malaysia)')],['hotelM',L('Hotel Makkah (nama & alamat)','Makkah hotel (name & address)')],['hotelD',L('Hotel Madinah (nama & alamat)','Madinah hotel (name & address)')],['room',L('No. bilik','Room no.')],['meet',L('Titik jumpa kumpulan','Group meeting point')],['family',L('Waris di Malaysia','Next of kin in Malaysia')],['blood',L('Jenis darah / alahan / ubat','Blood type / allergies / meds')]];
  after(()=>{ $$('[data-mine]').forEach(i=>i.addEventListener('input',e=>{ S.mine[i.dataset.mine]=e.target.value; save(); }));
    $$('[data-show]').forEach(b=>b.onclick=()=>{ const v=S.mine[b.dataset.show]; if(!v) return toast(S.lang==='bm'?'Isi dahulu':'Fill it in first');
      const d=document.createElement('div'); d.className='bigshow'; d.innerHTML=`${esc(v)}<small>${S.lang==='bm'?'Tekan untuk tutup':'Tap to close'}</small>`; d.onclick=()=>d.remove(); document.body.appendChild(d); }); });
  return `<div class="card">${F.map(([k,l])=>`<div style="margin-bottom:10px"><div class="row"><b class="small">${T(l)}</b><div class="spacer"></div>${['hotelM','hotelD','meet'].includes(k)?`<button class="mini" data-show="${k}">🔍 ${S.lang==='bm'?'Papar besar':'Show big'}</button>`:''}</div>
    <input type="text" data-mine="${k}" value="${esc(S.mine[k]||'')}"></div>`).join('')}
   <div class="small muted">${T(L('"Papar besar" — tunjuk nama hotel kepada pemandu teksi. Disimpan dalam peranti ini sahaja.','"Show big" — show your hotel name to a taxi driver. Stored on this device only.'))}</div></div>`;
}
function scamView(){
  return `<div class="muted small">${T(L('Dikongsi oleh jemaah yang pernah pergi.','Reported by pilgrims who have been.'))}</div><div class="stag">
  ${SCAMS.map(s=>`<div class="card"><div class="row" style="align-items:flex-start"><span style="font-size:26px">${s.icon}</span><div><b>${esc(T(s.t))}</b>
   <div class="small muted" style="margin:4px 0">${esc(T(s.d))}</div><div class="okbox small" style="margin:6px 0 0">✅ ${esc(T(s.a))}</div></div></div></div>`).join('')}</div>`;
}
function phrasesView(){
  return `<div class="card">${PHRASES.map(([a,r,m])=>`<div class="phr"><div class="r">${esc(r)}</div><div class="a">${a}</div><div class="m">${esc(T(m))}</div></div>`).join('')}</div>
  <div class="tipbox small">${T(L('Ramai peniaga faham sedikit Bahasa Melayu/Indonesia & Inggeris. Rupiah kadang-kadang diterima.','Many sellers understand some Malay/Indonesian & English. Rupiah is sometimes accepted.'))}</div>`;
}
function currencyView(){
  after(()=>{
    const r=$('#rate'), a=$('#sar'), b=$('#myr');
    r.oninput=()=>{ S.rate=parseFloat(r.value)||S.rate; save(); a.oninput(); };
    a.oninput=()=>{ const v=parseFloat(a.value); b.value = isNaN(v)?'':(v*S.rate).toFixed(2); };
    b.oninput=()=>{ const v=parseFloat(b.value); a.value = isNaN(v)?'':(v/S.rate).toFixed(2); };
    $$('[data-q]').forEach(x=>x.onclick=()=>{ a.value=x.dataset.q; a.oninput(); });
  });
  return `<div class="card"><b class="small">${T(L('Kadar: 1 SAR = ? RM','Rate: 1 SAR = ? RM'))}</b><input type="number" step="0.01" id="rate" value="${S.rate}">
   <div class="small muted" style="margin-top:4px">${T(L('Kemas kini mengikut kadar money changer anda.','Update to your money changer\'s rate.'))}</div></div>
  <div class="card"><div class="grid2"><div><b class="small">SAR</b><input type="number" id="sar" inputmode="decimal" class="bignum"></div><div><b class="small">RM</b><input type="number" id="myr" inputmode="decimal" class="bignum"></div></div>
  <div class="chips" style="margin-top:10px">${[1,5,10,20,50,100,500].map(v=>`<button class="chip" data-q="${v}">${v} SAR</button>`).join('')}</div></div>`;
}

/* ============ BELAJAR ============ */
VIEWS.learn = (r) => {
  if(r.a==='gallery') return `<div class="h1">🖼️ ${u('gallery')}</div><div class="muted small">${T(L('Tekan gambar untuk paparan penuh.','Tap a photo to view full screen.'))}</div>
    <div class="gallery stag">${FOTO_SITES.map(p=>`<div class="gcard">${photo(p.f,p.e,'wide',T(p.t))}<div class="gtxt"><b>${T(p.t)}</b><small>${esc(T(p.d))}</small></div></div>`).join('')}</div>`;
  if(r.a==='mustajab') return `<div class="h1">🤲 ${u('mustajab')}</div><div class="card list nums stag">${MUSTAJAB.map((m,i)=>`<div class="li"><span class="ic">${i+1}</span><div>${esc(T(m))}</div></div>`).join('')}</div>
     <div class="tipbox">${T(L('Jika terlalu sesak, berdoalah di mana-mana dalam Masjidil Haram — Allah Maha Mendengar.','If too crowded, make dua anywhere in the mosque — Allah hears all.'))}</div>`;
  return `<div class="h1">🎓 ${u('learn')}</div><div class="muted small">${T(L('Fahamkan dulu sebelum berangkat.','Understand before you go.'))}</div>
  <div class="grid2 stag" style="margin-top:12px">
    ${ptile('map',FOTO_PLACE.kaabah[1],'🗺️',u('map'),L('Kaabah, saie & Masjid Nabawi','Kaabah, sa\'i & Prophet\'s Mosque'))}
    ${ptile('learn/gallery',FOTO_SITES[1].f,'🖼️',u('gallery'),L('Quba, Uhud, Jabal Nur & lagi','Quba, Uhud, Jabal Nur & more'))}
    ${ptile('madinah',FOTO_PLACE.nabawi[2],'🌙',u('madinah'),L('Nusuk, Raudhah & adab ziarah','Nusuk, Rawdah & etiquette'))}
    ${ptile('tips',FOTO_TIP.all,'💬',u('tips'),L('~60 petua jemaah','~60 pilgrim tips'))}
    ${ptile('news',FOTO_HERO[2].f,'🆕',u('news'),L('Untuk yang lama tak pergi','For returning pilgrims'))}
    ${ptile('quiz',FOTO_HERO[4].f,'🎯',u('quiz'),L('Uji kefahaman anda','Test your understanding'))}
    ${ptile('learn/mustajab',FOTO_PLACE.kaabah[3],'🤲',u('mustajab'),L('Makkah & Madinah','Makkah & Madinah'))}
    ${ptile('guide/ihram',FOTO_STEP.s1,'🚫',T(L('Pantang larang ihram','Ihram prohibitions')),L('Apa dilarang & dibenarkan','Forbidden & allowed'))}
  </div>`;
};

/* ---------- MADINAH & RAUDHAH ---------- */
VIEWS.madinah = () => {
  const rows=[[L('Lelaki — solat fardu dalam Raudhah','Men — fard prayer inside'),L('Slot ~30 min sebelum waktu solat','Slot ~30 min before prayer time')],
    [L('Lelaki — duduk lebih lama','Men — stay longer'),L('Slot 18:00–18:29 (lepas Maghrib) hingga Isyak','18:00–18:29 slot (after Maghrib) until Isha')],
    [L('Wanita','Women'),L('Cuba slot dari 8 pagi ke atas','Try slots from 8am onwards')],
    [L('Wanita — slot Subuh','Women — Fajr slot'),L('Slot pertama ~5:40; solat Subuh di pintu 12/13','First slot ~5:40; pray Fajr near gates 12/13')]];
  return `<div class="banner">${photo(FOTO_HERO[1].f,'🕌','fill',T(FOTO_HERO[1].t))}<div class="bshade"></div><div class="btxt"><div class="h1" style="margin:0">🌙 ${u('madinah')}</div></div></div>
  <div class="warnbox"><b>${T(L('Peraturan rasmi','Official rules'))}</b><br>${T(L('Permit Raudhah PERCUMA melalui Nusuk sahaja · sekali setiap 365 hari · ~10 minit di dalam · tidak hadir tanpa batal = tidak boleh tempah setahun.','Rawdah permit is FREE via Nusuk only · once every 365 days · ~10 minutes inside · no-show without cancelling = no booking for a year.'))}</div>
  <div class="banner short">${photo(FOTO_PLACE.nabawi[2],'🌿','fill',T(L('Raudhah','Rawdah')))}<div class="bshade"></div><div class="btxt"><b>${T(L('Pemasa slot ada dalam Mod Tanah Suci 🕋','The slot timer is in Holy Land Mode 🕋'))}</b></div></div>
  <div class="h2">📲 ${T(L('Langkah Nusuk','Nusuk steps'))}</div>
  <div class="card block"><ul>
   <li>${T(L('Pasang & lengkapkan profil Nusuk sebelum berangkat (pasport disahkan).','Install & complete your Nusuk profile before travelling (passport verified).'))}</li>
   <li>${T(L('Set lokasi telefon untuk Nusuk kepada "Always". Slot biasanya dibuka bila anda berada di Madinah.','Set location for Nusuk to "Always". Slots usually open when you are in Madinah.'))}</li>
   <li>${T(L('Pilih "Rawdah" (berasingan daripada permit umrah) → jantina → tarikh & masa.','Choose "Rawdah" (separate from the Umrah permit) → gender → date & time.'))}</li>
   <li>${T(L('Tempahan secara individu. "Not enough capacity"? Undur & cuba lagi — ada yang cuba 10–15 kali.','Bookings are individual. "Not enough capacity"? Go back & retry — some try 10–15 times.'))}</li>
   <li>${T(L('Simpan screenshot QR. Beratur paling lewat 45 minit sebelum slot; ikut arahan petugas.','Screenshot the QR. Queue at least 45 minutes before; follow staff.'))}</li></ul></div>
  <div class="h2">🕰️ ${T(L('Waktu disyorkan jemaah','Times recommended by pilgrims'))}</div>
  <div class="card">${rows.map(([a,b])=>`<div class="numrow"><b class="small" style="min-width:45%">${T(a)}</b><span class="small">${T(b)}</span></div>`).join('')}</div>
  <div class="h2">🤍 ${T(L('Adab di Raudhah & makam','Etiquette at the Rawdah & grave'))}</div>
  <div class="card block"><ul>
   <li>${T(L('Solat 2 rakaat, berdoa, kemudian beri ruang kepada orang lain.','Pray 2 rakaat, make dua, then give way to others.'))}</li>
   <li>${T(L('Beri salam kepada Nabi ﷺ menghadap makam dengan suara perlahan; untuk berdoa, hadap kiblat.','Greet the Prophet ﷺ facing the grave quietly; for dua, face the qiblah.'))}</li>
   <li>${T(L('Elak bergambar yang mengganggu, menghalang laluan, atau meninggikan suara.','Avoid disruptive photography, blocking walkways or raising your voice.'))}</li>
   <li>${T(L('Jangan tunjuk QR kepada orang tidak dikenali; jangan beli permit.','Never show your QR to strangers; never buy a permit.'))}</li></ul></div>
  ${doaChip('salam-nabi')}${doaChip('masuk-madinah')}${doaChip('baqi')}
  <div class="h2">🌿 ${T(L('Jika belum dapat slot','If you cannot get a slot'))}</div>
  <div class="tipbox">${T(L('Wanita: pinggir Raudhah melalui pintu 32 selepas Subuh & Isyak (dikongsi jemaah). Seluruh Masjid Nabawi tetap mulia — solat di mana-mana = 1,000 kali ganda.','Women: the Rawdah edge via gate 32 after Fajr & Isha (shared by pilgrims). The whole mosque is blessed — prayer anywhere = 1,000×.'))}</div>
  <div class="h2">🗺️ ${T(L('Ziarah sekitar Madinah','Sites around Madinah'))}</div>
  <div class="card list">
   <div class="li"><span class="ic">🕌</span><div><b>Masjid Quba</b><span class="small muted">${T(L('Berwuduk dari hotel & solat di sini = pahala seperti umrah. Van ~2 riyal dari gate 309.','Wudu at your hotel & pray here = reward like Umrah. Van ~2 riyal from gate 309.'))}</span></div></div>
   <div class="li"><span class="ic">⛰️</span><div><b>${T(L('Bukit Uhud & makam syuhada','Mount Uhud & martyrs\' graves'))}</b><span class="small muted">${T(L('Tempat perang Uhud; makam Saidina Hamzah.','Site of the Battle of Uhud; grave of Hamzah.'))}</span></div></div>
   <div class="li"><span class="ic">🪦</span><div><b>${T(L('Perkuburan Baqi\'','Baqi\' cemetery'))}</b><span class="small muted">${T(L('Di sebelah timur masjid; dibuka waktu tertentu (biasanya selepas Subuh & Asar), lelaki sahaja.','East of the mosque; open at set times (usually after Fajr & Asr), men only.'))}</span></div></div>
   <div class="li"><span class="ic">🕌</span><div><b>Masjid Qiblatain</b><span class="small muted">${T(L('Tempat arah kiblat bertukar ke Kaabah.','Where the qiblah changed to the Kaabah.'))}</span></div></div>
   <div class="li"><span class="ic">🌴</span><div><b>${T(L('Ladang kurma','Date farms'))}</b><span class="small muted">${T(L('Ajwa, Anbarah, Sukkari, Safawi. Kurma depan masjid kadang lebih murah.','Ajwa, Anbarah, Sukkari, Safawi. Shops near the mosque can be cheaper.'))}</span></div></div>
  </div>`;
};

/* ---------- MAP ---------- */
const MAPS = {
 kaabah:{t:L('Kaabah & mataf','Kaabah & mataf'), pts:[
  [1,214,232,L('Hajar Aswad','Black Stone'),L('Batu dari syurga di sudut timur Kaabah. Tawaf bermula & berakhir di sini. Istilam setiap pusingan; mencium itu sunat — jangan berasak.','A stone from Paradise at the east corner. Tawaf starts & ends here. Istilam each round; kissing is Sunnah — never push.')],
  [2,248,174,L('Pintu Kaabah','Kaabah door'),L('Di dinding timur laut, kira-kira 2 m dari lantai.','On the north-east wall, about 2 m above the floor.')],
  [3,246,214,L('Multazam','Multazam'),L('Ruang ~2 m antara Hajar Aswad & pintu. Tempat mustajab doa. Jika berihram jangan melekap — dinding diwangikan.','The ~2 m between the Black Stone & the door. A place of answered dua. In ihram, do not press against it — it is perfumed.')],
  [4,236,98,L('Rukun Iraqi','Iraqi Corner'),L('Sudut utara.','The north corner.')],
  [5,186,96,L('Mizab (pancuran emas)','Mizab (golden spout)'),L('Pancuran air di atas Hijr Ismail. Kawasan di bawahnya tempat mustajab.','The rain spout above Hijr Ismail. The area beneath is a place of answered dua.')],
  [6,140,78,L('Hijr Ismail','Hijr Ismail'),L('Kawasan separa bulat — sebahagian Kaabah. Tawaf mesti di LUARNYA. Solat di dalamnya = solat dalam Kaabah.','The semicircle — part of the Kaabah. Tawaf must be OUTSIDE it. Praying inside = praying in the Kaabah.')],
  [7,94,98,L('Rukun Syami','Syrian Corner'),L('Sudut barat.','The west corner.')],
  [8,94,236,L('Rukun Yamani','Yemeni Corner'),L('Sudut selatan. Sunat menyentuh tanpa kucup; baca "Rabbana atina…" hingga Hajar Aswad.','The south corner. Touch without kissing; recite "Rabbana atina…" until the Black Stone.')],
  [9,326,150,L('Maqam Ibrahim','Maqam Ibrahim'),L('Batu tempat Nabi Ibrahim berdiri membina Kaabah. Solat sunat tawaf di belakangnya jika tidak sesak.','The stone Ibrahim stood on while building. Pray the tawaf prayer behind it if not crowded.')],
  [10,166,240,L('Syazarwan','Shadharwan'),L('Binaan condong di kaki dinding — sebahagian Kaabah. Jangan berjalan di atasnya semasa tawaf.','The sloped base along the walls — part of the Kaabah. Do not walk on it during tawaf.')],
  [11,306,300,L('Garisan / lampu hijau','Start line / green light'),L('Penanda permulaan setiap pusingan, sejajar Hajar Aswad.','Marks the start of each round, in line with the Black Stone.')],
  [12,52,170,L('Arah tawaf','Direction of tawaf'),L('Berlawanan arah jam — Kaabah sentiasa di sebelah kiri.','Anticlockwise — the Kaabah always on your left.')]
 ]},
 saie:{t:L('Laluan saie','Sa\'i route'), pts:[
  [1,48,120,L('Bukit Safa','Mount Safa'),L('Saie bermula di sini. Naik, hadap Kaabah, baca "Innas Safa…" (sekali) & zikir 3 kali.','Sa\'i starts here. Climb, face the Kaabah, recite "Innas Safa…" (once) & dhikr 3 times.')],
  [2,352,120,L('Bukit Marwah','Mount Marwah'),L('Saie berakhir di sini pada perjalanan ke-7. Ulang zikir & doa setiap kali sampai.','Sa\'i ends here on the 7th leg. Repeat dhikr & dua each time you arrive.')],
  [3,170,92,L('Lampu hijau (~99 m)','Green lights (~99 m)'),L('Lelaki berlari-lari anak; baca "Rabbighfir warham…". Wanita berjalan biasa.','Men jog; recite "Rabbighfir warham…". Women walk normally.')],
  [4,200,160,L('Laluan tengah','Middle lane'),L('Laluan kerusi roda / kenderaan di tengah (ikut tingkat).','Wheelchair / vehicle lane in the middle (varies by floor).')],
  [5,48,40,L('Arah Kaabah','Towards the Kaabah'),L('Dari Safa, Kaabah kelihatan di sebelah kanan-depan.','From Safa, the Kaabah is visible to the front-right.')],
  [6,200,212,L('7 perjalanan','7 legs'),L('Safa→Marwah = 1, Marwah→Safa = 2 … ke-7 tamat di Marwah. ~450 m sehala, ~3.2 km keseluruhan.','Safa→Marwah = 1, Marwah→Safa = 2 … 7th ends at Marwah. ~450 m one way, ~3.2 km total.')]
 ]},
 nabawi:{t:L('Masjid Nabawi (ringkas)','Prophet\'s Mosque (simplified)'), pts:[
  [1,268,246,L('Makam Nabi ﷺ, Abu Bakar & Umar','Graves of the Prophet ﷺ, Abu Bakr & Umar'),L('Di bawah Kubah Hijau. Beri salam dengan suara perlahan; berdoa menghadap kiblat.','Under the Green Dome. Greet quietly; make dua facing the qiblah.')],
  [2,196,226,L('Raudhah','Rawdah'),L('Antara rumah Nabi & mimbar — "taman dari taman-taman syurga". Permaidani hijau. Permit Nusuk diperlukan.','Between the Prophet\'s house & minbar — "a garden of Paradise". Green carpet. Nusuk permit required.')],
  [3,160,252,L('Mimbar','Minbar'),L('Mimbar Nabi ﷺ di hujung barat Raudhah.','The Prophet\'s ﷺ minbar at the west end of the Rawdah.')],
  [4,258,186,L('Kubah Hijau','Green Dome'),L('Penanda lokasi makam dari luar.','Marks the grave\'s location from outside.')],
  [5,330,170,L('Pintu wanita ke Raudhah','Women\'s Rawdah entrance'),L('Jemaah berkongsi: pintu 25 (tepi Baqi\') & 37 untuk slot wanita; ikut papan tanda semasa.','Pilgrims report gates 25 (by Baqi\') & 37 for women\'s slots; follow current signage.')],
  [6,376,120,L('Perkuburan Baqi\'','Baqi\' cemetery'),L('Di sebelah timur masjid.','East of the mosque.')],
  [7,200,40,L('Dataran & payung gergasi','Courtyards & giant umbrellas'),L('Payung terbuka siang. Ambil gambar nombor pintu untuk titik jumpa.','Umbrellas open by day. Photograph gate numbers as meeting points.')],
  [8,200,286,L('Arah kiblat (selatan)','Qiblah (south)'),L('Masjid Quba ~3 km ke selatan.','Quba mosque ~3 km south.')]
 ]}
};
const PANO = {
 kaabah:[{lat:21.422692,lng:39.825758,id:'CIABIhDgcqiVtWcZveHgy8DOOc4T',h:90,w:8192,hh:4096,f:'step-5-tawaf.jpg',by:'Haramain VirtualSphere',t:L('Dataran tawaf (Mataf) — Kaabah di hadapan','Tawaf courtyard (Mataf) — Kaabah ahead')}],
 saie:[{lat:21.4222217,lng:39.8272217,id:'CIHM0ogKEICAgID4n9ieZg',h:0,w:5472,hh:2736,f:'step-7-saie.jpg',by:'Google Maps',t:L('Jemaah bersaie — bahagian Safa','Pilgrims doing sa\'i — Safa side')},
       {lat:21.424222,lng:39.827389,id:'CIABIhDnmfW1pxFogsiWTFfhzhF-',h:359,w:8192,hh:4096,f:'hero-4-saie.jpg',by:'Haramain VirtualSphere',t:L('Laluan saie (Mas\'a) berhampiran Marwah','Sa\'i gallery (Mas\'a) near Marwah')}],
 nabawi:[{lat:24.4676524,lng:39.6113023,id:'CIHM0ogKEICAgIDEh7ayrAE',h:10,w:6912,hh:3456,f:'tempat-raudhah.jpg',by:'Google Maps',t:L('Dalam Masjid Nabawi — berhampiran Raudhah','Inside the Prophet\'s Mosque — near the Rawdah')},
         {lat:24.466,lng:39.6112,id:'CIHM0ogKEICAgICEjYLxugE',h:298,w:8192,hh:4096,f:'tempat-payung-nabawi.jpg',by:'Google Maps',t:L('Dataran & payung Masjid Nabawi','Courtyard & umbrellas of the Prophet\'s Mosque')},
         {lat:24.4393167,lng:39.6171888,id:'CIHM0ogKEICAgIC4kayzQw',h:189,w:8704,hh:4352,f:'tempat-quba.jpg',by:'Google Maps',t:L('Masjid Quba','Quba Mosque')}]
};
function panoUrl(p){ return `https://www.google.com/maps/@${p.lat},${p.lng},3a,75y,${p.h}h,90t/data=!3m6!1e1!3m4!1s${p.id}!2e10!7i${p.w}!8i${p.hh}`; }
function panoBtn(p,label){ return `<a class="btn block pano" href="${panoUrl(p)}" target="_blank" rel="noopener">🌐 ${label||T(L('Buka 360°','Open 360°'))}</a>`; }
VIEWS.map = (r) => {
  const k = MAPS[r.a] ? r.a : 'kaabah'; const M=MAPS[k]; const sel = +(r.b||0); const showAll = S._mapAll;
  const mode = S.mapMode || 'rajah';
  const pt = M.pts.find(p=>p[0]===sel);
  const seg = `<div class="seg">${[['rajah','📐',L('Rajah','Diagram')],['foto','📷',L('Foto','Photos')],['360','🌐','360°']].map(([m,ic,l])=>`<button class="${mode===m?'on':''}" data-mm="${m}">${ic} ${T(l)}</button>`).join('')}</div>`;
  after(()=>{
    $$('[data-mm]').forEach(b=>b.onclick=()=>{ S.mapMode=b.dataset.mm; save(); render(); });
    $('#allL') && ($('#allL').onclick=()=>{ S._mapAll=!S._mapAll; render(); });
    const car=$('#pcar'); if(car){ const mark=n=>{ $$('#minimap .hs').forEach(g=>g.classList.toggle('sel', g.dataset.go===`map/${k}/${n}`)); $$('#pdots i').forEach(d=>d.classList.toggle('on', +d.dataset.n===n)); };
      const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting && e.intersectionRatio>.6) mark(+e.target.dataset.n); }),{root:car,threshold:[.6]});
      $$('#pcar .pcard').forEach(c=>io.observe(c));
      $$('#minimap .hs').forEach(g=>g.addEventListener('click',ev=>{ ev.stopPropagation(); ev.preventDefault(); const n=+g.dataset.go.split('/')[2]; const c=$(`#pcar .pcard[data-n="${n}"]`); c && c.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}); },true));
      if(sel){ const c=$(`#pcar .pcard[data-n="${sel}"]`); c && c.scrollIntoView({inline:'center',block:'nearest'}); mark(sel); } else mark(M.pts[0][0]); }
  });
  let body='';
  if(mode==='foto'){
    body = `<div class="minimap" id="minimap">${mapSVG(k, 0, false)}</div>
    <div class="small muted" style="margin:6px 2px">${T(L('Leret foto ke kiri/kanan — titik pada rajah ikut foto. Tekan foto untuk paparan penuh.','Swipe the photos — the dot on the diagram follows. Tap a photo for full screen.'))}</div>
    <div class="pcar" id="pcar">${M.pts.map(p=>{ const f=FOTO_PLACE[k]?.[p[0]]; return `<div class="pcard" data-n="${p[0]}">${f?photo(f,'📍','wide',T(p[3])):`<div class="ph wide"><div class="phfb"><span>📍</span></div></div>`}<span class="pnum">${p[0]}</span><div class="ptxt"><b>${T(p[3])}</b><small>${esc(T(p[4]))}</small></div></div>`; }).join('')}</div>
    <div class="dots" id="pdots" style="justify-content:center;margin-top:8px">${M.pts.map(p=>`<i data-n="${p[0]}" style="background:var(--line)"></i>`).join('')}</div>`;
  } else if(mode==='360'){
    body = `<div class="tipbox small">🌐 ${T(L('Foto 360° sebenar dari Google Maps — pusing dengan jari, zum dan jalan-jalan. Perlu internet; dibuka di pelayar atau app Google Maps.','Real 360° photos from Google Maps — drag to look around, zoom and walk. Needs internet; opens in your browser or the Google Maps app.'))}</div>
    ${(PANO[k]||[]).map(p=>`<div class="card pano360">${photo(p.f,'🌐','wide',T(p.t))}<span class="b360">360°</span><div class="row" style="margin-top:8px"><b style="flex:1">${T(p.t)}</b></div><div class="small muted" style="margin:2px 0 8px">📸 ${p.by==='Google Maps'?'Google Maps':esc(p.by)+' · Google Maps'}</div>${panoBtn(p)}</div>`).join('')}
    <div class="small muted">${T(L('Tip: dalam paparan 360°, tekan anak panah di lantai untuk bergerak ke titik berhampiran.','Tip: in the 360° view, tap the arrows on the floor to move to nearby spots.'))}</div>`;
  } else {
    body = `<div class="mapwrap">${mapSVG(k, sel, showAll)}</div>
  <div class="row small muted" style="margin:8px 2px"><span>${u('tapNum')} ${u('schematic')}</span><div class="spacer"></div><button class="toggle ${showAll?'on':''}" id="allL"></button><span>${u('showLabels')}</span></div>
  ${pt?`<div class="card pop" style="border-color:var(--acc)">${FOTO_PLACE[k]?.[pt[0]]?photo(FOTO_PLACE[k][pt[0]],'📍','wide',T(pt[3])):''}<div class="row" style="margin-top:8px"><span class="chip on">${pt[0]}</span><b>${T(pt[3])}</b></div><p class="small" style="margin:8px 0 0">${esc(T(pt[4]))}</p></div>`:''}
  <div class="legend stag">${M.pts.map(p=>`<button data-go="map/${k}/${p[0]}"><i>${p[0]}</i>${T(p[3])}</button>`).join('')}</div>`;
  }
  return `<div class="h1">🗺️ ${u('map')}</div>
  <div class="chips">${Object.entries(MAPS).map(([id,m])=>`<button class="chip ${k===id?'on':''}" data-go="map/${id}">${T(m.t)}</button>`).join('')}</div>
  ${seg}${body}`;
};
function hs(k,p,sel,showAll){ const [n,x,y,l]=p; const on=n===sel;
  return `<g class="hs ${on?'sel':''}" data-go="map/${k}/${n}">${on?`<circle class="pulse" cx="${x}" cy="${y}" r="10"/>`:''}<circle class="dot" cx="${x}" cy="${y}" r="${on?13:11}"/><text class="num" x="${x}" y="${y}">${n}</text>
   ${(showAll||on)?`<text class="lbl" x="${x+15}" y="${y+4}">${esc(T(l))}</text>`:''}</g>`; }
function mapSVG(k, sel, showAll){
  const pts = MAPS[k].pts.map(p=>hs(k,p,sel,showAll)).join('');
  if(k==='kaabah'){
   const pts2=[]; for(let a=32;a>=-300;a-=4){ const r=a*Math.PI/180; pts2.push((165+150*Math.cos(r)).toFixed(1)+' '+(170+150*Math.sin(r)).toFixed(1)); }
   const arrow='M'+pts2.join(' L');
   return `<svg viewBox="0 0 400 340">
   <defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>
   <rect x="0" y="0" width="400" height="340" rx="14" fill="var(--card2)"/>
   <path class="flow" d="${arrow}" fill="none" stroke="var(--acc)" stroke-width="2.5" marker-end="url(#ar)" opacity=".85"/>
   <path d="M122 112 Q166 18 210 112" fill="color-mix(in srgb,var(--acc) 12%,transparent)" stroke="var(--tx3)" stroke-width="5" stroke-linecap="round"/>
   <rect x="108" y="110" width="116" height="116" rx="3" fill="var(--tx3)" opacity=".45"/>
   <rect x="114" y="116" width="104" height="104" fill="#111"/><rect x="114" y="138" width="104" height="9" fill="#d8b35a"/>
   <rect x="213" y="168" width="7" height="24" fill="#d8b35a"/><rect x="160" y="111" width="12" height="7" fill="#d8b35a"/>
   <circle cx="218" cy="220" r="6" fill="#555" stroke="#d8b35a" stroke-width="2"/>
   <rect x="290" y="160" width="24" height="24" rx="5" fill="#c9b37a" stroke="#8a7440" stroke-width="2"/>
   <line x1="222" y1="224" x2="330" y2="332" stroke="var(--ok)" stroke-width="3" stroke-dasharray="4 4"/>
   ${pts}</svg>`;}
  if(k==='saie') return `<svg viewBox="0 0 400 250">
   <defs><marker id="ar2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>
   <rect x="0" y="0" width="400" height="250" rx="14" fill="var(--card2)"/>
   <rect x="40" y="100" width="320" height="40" rx="8" fill="var(--card)" stroke="var(--line)"/>
   <rect x="140" y="100" width="70" height="40" fill="color-mix(in srgb,var(--ok) 25%,transparent)"/>
   <line x1="140" y1="96" x2="140" y2="144" stroke="var(--ok)" stroke-width="4"/><line x1="210" y1="96" x2="210" y2="144" stroke="var(--ok)" stroke-width="4"/>
   <ellipse cx="48" cy="120" rx="30" ry="34" fill="#a68c5b" opacity=".85"/><ellipse cx="352" cy="120" rx="30" ry="34" fill="#a68c5b" opacity=".85"/>
   <text x="48" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="var(--tx)">SAFA</text><text x="352" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="var(--tx)">MARWAH</text>
   <rect x="20" y="20" width="40" height="40" rx="3" fill="#111" transform="rotate(10 40 40)"/><rect x="20" y="30" width="40" height="5" fill="#d8b35a" transform="rotate(10 40 40)"/>
   ${[0,1,2,3,4,5,6].map(i=>{const y=186+i*7; const l2r=i%2===0; return `<line x1="${l2r?70:330}" y1="${y}" x2="${l2r?330:70}" y2="${y}" stroke="var(--acc)" stroke-width="2" marker-end="url(#ar2)" opacity="${.35+i*.09}"/>`;}).join('')}
   ${pts}</svg>`;
  return `<svg viewBox="0 0 400 310">
   <rect x="0" y="0" width="400" height="310" rx="14" fill="var(--card2)"/>
   <rect x="70" y="60" width="260" height="190" rx="6" fill="var(--card)" stroke="var(--line)" stroke-width="2"/>
   ${[100,150,200,250,300].map(x=>`<circle cx="${x}" cy="30" r="14" fill="none" stroke="var(--tx3)" stroke-width="1.5"/>`).join('')}
   <rect x="150" y="212" width="90" height="28" fill="color-mix(in srgb,var(--ok) 35%,transparent)" stroke="var(--ok)"/>
   <rect x="240" y="210" width="30" height="32" fill="#7a6a4a"/>
   <path d="M244 210 Q258 182 272 210 Z" fill="#2fae6b"/>
   <rect x="156" y="214" width="8" height="24" fill="#d8b35a"/>
   <rect x="345" y="70" width="48" height="110" rx="6" fill="color-mix(in srgb,var(--tx3) 20%,transparent)" stroke="var(--line)"/>
   <line x1="200" y1="252" x2="200" y2="296" stroke="var(--acc)" stroke-width="2" stroke-dasharray="4 4"/>
   ${pts}</svg>`;
}

/* ---------- QUIZ ---------- */
let QZ = null;
VIEWS.quiz = () => {
  if(!QZ) return `<div class="h1">🎯 ${u('quiz')}</div>
    <div class="card" style="text-align:center"><div style="font-size:54px">🕋</div><p>${T(L('10 soalan rawak tentang rukun, tatacara, pantang larang & tips terkini.','10 random questions on pillars, procedures, prohibitions & current tips.'))}</p>
    ${S.quizBest!=null?`<p class="small muted">${u('best')}: <b>${S.quizBest}%</b> · ${S.quizRuns}×</p>`:''}
    <button class="btn block" onclick="startQuiz()">${u('start')}</button></div>`;
  if(QZ.i>=QZ.qs.length){ const pct=Math.round(QZ.score/QZ.qs.length*100);
    if(S.quizBest==null||pct>S.quizBest) S.quizBest=pct; S.quizRuns++; save(); const res=QZ; QZ=null;
    return `<div class="card" style="text-align:center"><div style="font-size:60px">${pct>=80?'🏆':pct>=50?'👍':'📚'}</div><div class="h1">${res.score}/${res.qs.length} (${pct}%)</div>
     <p class="muted">${pct>=80?T(L('Mantap! Anda bersedia.','Excellent! You are ready.')):T(L('Ulang kaji Panduan & cuba lagi.','Review the Guide & try again.'))}</p>
     <button class="btn block" onclick="startQuiz()">${u('again')}</button><button class="btn ghost block" style="margin-top:8px" data-go="guide">🧭 ${u('guide')}</button></div>`; }
  const q=QZ.qs[QZ.i];
  return `<div class="row"><b>${u('quiz')}</b><div class="spacer"></div><span class="small muted">${QZ.i+1}/${QZ.qs.length} · ✓ ${QZ.score}</span></div>
   <div class="qprog">${QZ.qs.map((_,i)=>`<i class="${i<QZ.i?'done':''}"></i>`).join('')}</div>
   <div class="card"><div style="font-size:17px;font-weight:800">${esc(T(q.q))}</div>
   ${q.o.map((o,i)=>`<button class="opt ${QZ.ans!=null?(i===q.a?'right':(i===QZ.ans?'wrong':'')):''}" ${QZ.ans!=null?'disabled':''} onclick="answer(${i})">${String.fromCharCode(65+i)}. ${esc(T(o))}</button>`).join('')}
   ${QZ.ans!=null?`<div class="${QZ.ans===q.a?'okbox':'warnbox'}">${QZ.ans===q.a?'✅':'❌'} ${esc(T(q.e))}</div><button class="btn block" onclick="nextQ()">${u('next')} ›</button>`:''}</div>`;
};
window.startQuiz=()=>{ const sh=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const qs=sh([...QUIZ]).slice(0,10).map(q=>{ const idx=sh(q.o.map((_,i)=>i)); return {...q, o:idx.map(i=>q.o[i]), a:idx.indexOf(q.a)}; });
  QZ={qs,i:0,score:0,ans:null}; render(); };
window.answer=i=>{ if(QZ.ans!=null) return; QZ.ans=i; if(i===QZ.qs[QZ.i].a){ QZ.score++; vib(40); } else vib([60,40,60]); render(); };
window.nextQ=()=>{ QZ.i++; QZ.ans=null; render(); window.scrollTo(0,0); };

/* ---------- TIPS ---------- */
VIEWS.tips = (r) => {
  const cat=r.a||'all', src='all', q=(S._tq||'').toLowerCase();
  let list = TIPS.filter(t=>(cat==='all'||t.cat===cat)&&(src==='all'||t.src===src));
  if(q) list=list.filter(t=>T(t.t).toLowerCase().includes(q));
  after(()=>{ $('#tq').addEventListener('input',e=>{ S._tq=e.target.value; const p=e.target.selectionStart; render(); const n=$('#tq'); n.focus(); n.setSelectionRange(p,p); });  });
  const tc = TIP_CATS.find(c=>c.id===cat);
  return `<div class="banner short">${photo(FOTO_TIP[cat]||FOTO_TIP.all, tc?.icon||'💬','fill')}<div class="bshade"></div><div class="btxt"><div class="h1" style="margin:0">💬 ${tc?T(tc.t):u('tips')}</div><div class="small" style="opacity:.85">${list.length} tips</div></div></div>
  <div class="muted small">${T(L('Petua praktikal daripada pengalaman jemaah.','Practical tips from pilgrims\' experience.'))}</div>
  <input type="search" id="tq" style="margin-top:10px" placeholder="${T(L('Cari tips…','Search tips…'))}" value="${esc(S._tq||'')}">
  <div class="chips" style="margin-top:10px"><button class="chip ${cat==='all'?'on':''}" data-go="tips">${u('all')}</button>${TIP_CATS.map(c=>`<button class="chip ${cat===c.id?'on':''}" data-go="tips/${c.id}">${c.icon} ${T(c.t)}</button>`).join('')}</div>
  ${list.map(t=>`<div class="tipbox">${esc(T(t.t))}</div>`).join('') || `<div class="empty">—</div>`}`;
};

/* ---------- NEWS ---------- */
VIEWS.news = () => `<div class="h1">🆕 ${u('news')}</div>
  <div class="muted small">${T(L('Lama tak pergi umrah? Ini perkara yang berubah sejak beberapa tahun kebelakangan.','Haven\'t been for a while? Here is what has changed in recent years.'))}</div>
  ${NEWS.map(n=>`<div class="card"><div class="row" style="align-items:flex-start"><span style="font-size:28px">${n.icon}</span><div><b>${esc(T(n.t))}</b><div class="small muted" style="margin-top:4px">${esc(T(n.d))}</div></div></div></div>`).join('')}
  <div class="warnbox small">${u('disclaimer')}</div>`;

/* ---------- SETTINGS ---------- */
VIEWS.settings = () => {
  after(()=>{
    $$('[data-theme-set]').forEach(b=>b.onclick=()=>{ S.theme=b.dataset.themeSet; save(); render(); });
    $$('[data-lang-set]').forEach(b=>b.onclick=()=>{ S.lang=b.dataset.langSet; save(); render(); });
    $('#ars').oninput=e=>{ S.arSize=+e.target.value; save(); document.documentElement.style.setProperty('--ar-size',S.arSize+'px'); $('#arPrev').style.fontSize=S.arSize+'px'; };
    $('#exp').onclick=()=>{ const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download='teman-umrah-data.json'; a.click(); };
    $('#impF').onchange=e=>{ const f=e.target.files[0]; if(!f) return; const rd=new FileReader(); rd.onload=()=>{ try{ S=Object.assign(structuredClone(DEF),JSON.parse(rd.result)); save(); toast('✓ Import'); render(); }catch(x){ toast('✗ JSON'); } }; rd.readAsText(f); };
    $('#wipe').onclick=()=>{ if(confirm(S.lang==='bm'?'Padam semua data app ini?':'Erase all app data?')){ localStorage.removeItem(KEY); S=load(); render(); } };
  });
  const aKeys=[...new Set(DOA.filter(d=>d.audio).map(d=>d.audio))];
  const nA=aKeys.filter(k=>MEDIA.audio[k]).length, nI=QURAN_IMAGES.filter(q=>MEDIA.img[q.file]).length;
  const fl=allFotos(), nF=fl.filter(f=>MEDIA.foto[f]).length;
  return `<div class="h1">⚙️ ${u('settings')}</div>
  <div class="h2">🎨 ${u('theme')}</div>
  <div class="themepick">${[['zamrud','Zamrud','linear-gradient(135deg,#0b3b2b,#d9b45b)'],['dark',S.lang==='bm'?'Gelap':'Dark','linear-gradient(135deg,#0d1f45,#d8b35a)'],['light',S.lang==='bm'?'Cerah':'Light','linear-gradient(135deg,#ffffff,#1f5fbf)']]
    .map(([k,l,g])=>`<button class="${S.theme===k?'on':''}" data-theme-set="${k}" style="background:var(--card)"><span class="sw" style="background:${g}"></span>${l}</button>`).join('')}</div>
  <div class="h2">🌐 ${u('lang')}</div>
  <div class="chips"><button class="chip ${S.lang==='bm'?'on':''}" data-lang-set="bm">Bahasa Melayu</button><button class="chip ${S.lang==='en'?'on':''}" data-lang-set="en">English</button></div>
  <div class="h2">🔤 ${u('arSize')}</div>
  <div class="card"><input type="range" min="22" max="46" value="${S.arSize}" id="ars" style="width:100%"><div id="arPrev" style="font-family:var(--font-ar);font-size:${S.arSize}px;direction:rtl;text-align:center">لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ</div></div>
  <div class="h2">💾 ${u('data')}</div>
  <div class="card"><div class="grid2"><button class="btn ghost" id="exp">⬇ ${u('exp')}</button><label class="btn ghost">⬆ ${u('imp')}<input type="file" id="impF" accept=".json" hidden></label></div>
   <div class="small muted" style="margin-top:8px">${T(L('Semua kemajuan disimpan dalam pelayar peranti ini. Eksport untuk backup atau pindah ke telefon lain.','All progress is stored in this device\'s browser. Export to back up or move to another phone.'))}</div>
   <button class="btn ghost block" id="wipe" style="margin-top:10px;color:var(--bad)">🗑 ${u('wipe')}</button></div>
  <div class="h2">🎧 ${u('media')} <span class="sub">${T(L('Audio','Audio'))} ${nA}/${aKeys.length} · ${T(L('Gambar','Images'))} ${nI}/${QURAN_IMAGES.length}</span></div>
  <div class="card small">
   <p style="margin-top:0">${T(L('Letakkan fail di sebelah fail HTML ini:','Place files next to this HTML file:'))} <span class="kbd">audio/&lt;nama&gt;.mp3</span> · <span class="kbd">img/&lt;nama&gt;.png</span>. ${T(L('App akan mengesan secara automatik. Tanpa fail, app tetap berfungsi.','The app detects them automatically. Without them, the app still works.'))}</p>
   <b>${T(L('Gambar ayat Quran','Quran verse images'))}</b>
   ${QURAN_IMAGES.map(q=>`<div class="numrow"><span>${MEDIA.img[q.file]?'✅':'⬜'}</span><span class="kbd">${q.file}</span><span class="muted">${q.ref} — ${T(q.use)}</span></div>`).join('')}
   <b style="display:block;margin-top:10px">${T(L('Audio','Audio'))}</b>
   ${aKeys.map(k=>`<div class="numrow" style="padding:6px 0"><span>${MEDIA.audio[k]?'✅':'⬜'}</span><span class="kbd">${k}.mp3</span></div>`).join('')}
   ${typeof AUDIO_CREDIT!=='undefined'?`<div class="small muted" style="margin:6px 0">✍️ ${T(L('Tulisan Arab','Arabic font'))}: DigitalKhatt IndoPak — Amine Anane & Tarteel Inc. · SIL Open Font License 1.1</div><details><summary>🔊 ${T(L('Sumber audio','Audio sources'))}</summary><div class="muted" style="margin:6px 0">${T(L('Sebahagian audio berlesen CC BY-NC-ND 4.0 — app ini percuma dan tidak boleh dijual.','Some audio is licensed CC BY-NC-ND 4.0 — this app is free and may not be sold.'))}</div>${[...new Map(AUDIO_CREDIT.map(c=>[c[1],c])).values()].map(c=>`<div class="numrow" style="padding:5px 0;align-items:flex-start"><span class="muted">${esc(c[1])} · ${c[2]}${c[3]?` · <a href="${c[3]}" target="_blank" rel="noopener" style="color:var(--acc)">${c[3].replace('https://','')}</a>`:''}</span></div>`).join('')}</details>`:''}
  </div>
  <div class="h2">🖼️ ${T(L('Foto','Photos'))} <span class="sub">${nF}/${fl.length}</span></div>
  <div class="card small"><p style="margin-top:0">${T(L('Letak foto JPG dalam folder','Put JPG photos in the folder'))} <span class="kbd">foto/</span> ${T(L('di sebelah fail HTML. Tanpa foto, ilustrasi warna dipaparkan.','next to the HTML file. Without them, colour illustrations are shown.'))}</p>
   <details><summary>📸 ${T(L('Kredit foto','Photo credits'))} (${FOTO_CREDIT.length})</summary><div class="muted" style="margin:6px 0">${T(L('Foto telah diubah saiz/dipotong untuk app ini.','Photos have been resized/cropped for this app.'))}</div>${FOTO_CREDIT.map(([f,a,l,src,url])=>`<div class="numrow" style="padding:5px 0;align-items:flex-start"><span class="kbd">${f.replace('.jpg','')}</span><span class="muted">${a?esc(a)+' · ':''}${l} · ${url?`<a href="${url}" target="_blank" rel="noopener" style="color:var(--acc)">${src}</a>`:esc(src)}</span></div>`).join('')}</details>
   <details><summary>${T(L('Lihat senarai fail','Show file list'))}</summary>${fl.map(f=>`<div class="numrow" style="padding:5px 0"><span>${MEDIA.foto[f]?'✅':'⬜'}</span><span class="kbd">${f}</span></div>`).join('')}</details></div>
  <div class="warnbox small">${u('disclaimer')}</div>
  ${footer()}`;
};

/* ---------- SHEET (modal) ---------- */
function openSheet(html){ $('#sheetBody').innerHTML=html; $('#modal').classList.add('on'); }
function closeSheet(){ $('#modal').classList.remove('on'); if(player){ player.pause(); player=null; playingKey=null; } }

function lightbox(ph){ const im=ph.querySelector('img'); if(!im) return; const d=document.createElement('div'); d.className='lightbox';
  d.innerHTML=`<img src="${im.src}"><div class="lbcap">${ph.dataset.cap||''}</div><button class="lbx">✕</button>`; d.onclick=()=>{ d.classList.add('out'); setTimeout(()=>d.remove(),220); }; document.body.appendChild(d); }
/* ---------- GLOBAL EVENTS ---------- */
document.addEventListener('click', e=>{
  const g=e.target.closest('[data-go]'); if(g){ e.preventDefault(); closeSheet(); go(g.dataset.go); return; }
  const d=e.target.closest('[data-doa]'); if(d){ openDoa(d.dataset.doa); return; }
  const f=e.target.closest('[data-fav]'); if(f){ const id=f.dataset.fav; S.fav = S.fav.includes(id)? S.fav.filter(x=>x!==id) : [...S.fav,id]; save(); f.classList.toggle('on'); f.textContent=S.fav.includes(id)?'★':'☆'; vib(20); return; }
  const p=e.target.closest('[data-play]'); if(p){ playAudio(p.dataset.play, p); return; }
  const c=e.target.closest('[data-copy]'); if(c){ const x=DOA.find(z=>z.id===c.dataset.copy); const txt=[T(x.t), x.ar||'', x.rumi||'', T(x.m)].filter(Boolean).join('\n\n');
     (navigator.clipboard?.writeText(txt)||Promise.reject()).then(()=>toast(u('copied'))).catch(()=>toast('✗')); return; }
  const k=e.target.closest('[data-chk]'); if(k && !e.target.closest('[data-del]')){ const id=k.dataset.chk; S.check[id]=!S.check[id]; save(); vib(15); render(); return; }
  const del=e.target.closest('[data-del]'); if(del){ S.custom=S.custom.filter(x=>x.id!==del.dataset.del); save(); render(); return; }
  const ph=e.target.closest('[data-photo].has'); if(ph && !e.target.closest('.slider') && !e.target.closest('.ptile') && !e.target.closest('.modbg')){ lightbox(ph); return; }
  if(e.target.id==='modal') closeSheet();
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeSheet(); $('.lightbox')?.remove(); } });

/* ---------- INIT ---------- */
function init(){
  $('#langBtn').onclick=()=>{ S.lang=S.lang==='bm'?'en':'bm'; save(); render(); };
  $('#themeBtn').onclick=()=>{ S.theme=THEMES[(THEMES.indexOf(S.theme)+1)%THEMES.length]; save(); render(); toast('🎨 '+({zamrud:'Zamrud',dark:S.lang==='bm'?'Gelap':'Dark',light:S.lang==='bm'?'Cerah':'Light'}[S.theme])); };
  $('#back').onclick=()=>history.length>1?history.back():go('home');
  $('#closeSheet').onclick=closeSheet;
  probeMedia(); render();
  setInterval(()=>{ if(route().v==='home' && S.depart && $('#cdM')) render(); }, 60000);
  document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible' && wakeLock===null && $('#wake.on')) toggleWake(true); });
}
document.addEventListener('DOMContentLoaded', init);
