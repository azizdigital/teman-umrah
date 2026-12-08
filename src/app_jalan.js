/* ============================================================
   PETA PERJALANAN UMRAH (mod dalam tab Panduan)
   - Mod Belajar: teroka setiap hentian, apa yang rukun / wajib / sunat
   - Mod Live: tanda di mana anda sekarang & apa yang sudah siap
   - Langkau dengan pengesahan, mula semula, umrah kedua
   Fiqh: mazhab Syafie (rukun umrah 5, wajib umrah 2).
   ============================================================ */
const JPHASE = {
  pre:   {e:'🧳', t:L('Sebelum berangkat','Before departure'), c:'#3b7fd1'},
  ihram: {e:'🤍', t:L('Ihram','Ihram'), c:'#2f9a68'},
  haram: {e:'🕋', t:L('Di Masjidil Haram','At Masjid al-Haram'), c:'#c99a2e'},
  end:   {e:'✂️', t:L('Tahallul & selesai','Tahallul & completion'), c:'#7a5bc4'}
};
const JNODES = [
 {id:'j1', ph:'pre', e:'🏠', step:null, t:L('Persediaan di rumah','Preparing at home'),
  where:L('Di rumah, sebelum bertolak','At home, before leaving'),
  wajib:[L('Niat yang ikhlas kerana Allah, dan belanja daripada harta yang halal.','A sincere intention for Allah, funded by lawful wealth.'),
         L('Bawa dokumen: pasport, visa/permit, tiket, dan aplikasi Nusuk.','Carry documents: passport, visa/permit, tickets and the Nusuk app.')],
  sunat:[L('Belajar manasik umrah dan hafal doa-doa ringkas.','Learn the umrah rites and memorise short duas.'),
         L('Bermaafan dengan keluarga dan jiran; selesaikan hutang atau wasiat.','Seek forgiveness from family and neighbours; settle debts or make a will.'),
         L('Solat sunat musafir 2 rakaat sebelum keluar rumah.','Pray 2 rakaat of travel before leaving home.')],
  doa:['keluar-rumah'], go:'check', goT:L('Buka senarai persiapan','Open checklist'), skip2:true},
 {id:'j2', ph:'pre', e:'✈️', step:null, t:L('Perjalanan ke Tanah Suci','Travelling to the Holy Land'),
  where:L('Lapangan terbang & dalam pesawat','Airport & on the plane'),
  wajib:[L('Jaga solat fardu dalam perjalanan — boleh jamak & qasar jika cukup syarat.','Keep the obligatory prayers while travelling — combine & shorten if conditions are met.')],
  sunat:[L('Baca doa naik kenderaan.','Recite the travel dua.'),
         L('Jika terus ke Makkah: bersiap ihram di rumah atau KLIA (lihat hentian seterusnya).','If going straight to Makkah: prepare ihram at home or KLIA (see the next stop).')],
  doa:['naik-kenderaan'], go:'learn/jq', goT:L('Panduan jamak & qasar','Jama\' & qasr guide'), skip2:true},
 {id:'j3', ph:'ihram', e:'🚿', step:'s1', t:L('Bersiap untuk ihram','Getting ready for ihram'),
  where:L('Rumah / KLIA / hotel Madinah — sebelum miqat','Home / KLIA / Madinah hotel — before the miqat'),
  wajib:[L('Lelaki: tanggalkan pakaian berjahit dan penutup kepala sebelum melepasi miqat.','Men: remove stitched clothing and head covering before passing the miqat.')],
  sunat:[L('Potong kuku, kemaskan rambut dan bulu badan.','Trim nails, tidy hair and body hair.'),
         L('Mandi sunat ihram.','Take the Sunnah bath of ihram.'),
         L('Lelaki: sapu wangian pada badan sahaja (bukan kain ihram).','Men: apply fragrance to the body only (not the ihram cloth).'),
         L('Pakai 2 helai kain ihram putih (lelaki).','Wear the two white ihram sheets (men).'),
         L('Solat sunat ihram 2 rakaat.','Pray 2 rakaat Sunnah of ihram.')],
  doa:['niat-mandi','niat-solat-ihram']},
 {id:'j4', ph:'ihram', e:'🤍', step:'s2', t:L('Niat ihram di miqat','Intention of ihram at the miqat'),
  where:L('Miqat: dalam pesawat (Qarnul Manazil) atau Bir Ali dari Madinah','Miqat: on the plane (Qarn al-Manazil) or Bir Ali from Madinah'),
  rukun:[L('Niat ihram umrah — rukun pertama.','Intention of ihram for umrah — the first pillar.')],
  wajib:[L('Berniat ihram di miqat atau sebelumnya. Melepasi miqat tanpa ihram dikenakan dam.','Enter ihram at or before the miqat. Passing it without ihram incurs dam.'),
         L('Mulai sekarang tinggalkan semua larangan ihram.','From now on avoid all ihram prohibitions.')],
  sunat:[L('Mulakan talbiah sejurus selepas niat dan banyakkan membacanya.','Begin the talbiyah right after the intention and recite it often.'),
         L('Niat bersyarat (isytirat) jika bimbang ada halangan, contohnya sakit atau haid.','A conditional intention (ishtirat) if you fear an obstacle, e.g. illness or menses.')],
  doa:['niat-umrah','niat-bersyarat','talbiah'], second:L('Umrah kedua dari Makkah: keluar ke miqat terdekat di luar Tanah Haram, contohnya Tan\'im atau Ji\'ranah, kemudian berniat di sana.','Second umrah from Makkah: go out to a miqat outside the Haram, e.g. Tan\'im or Ji\'ranah, and make the intention there.')},
 {id:'j5', ph:'ihram', e:'🚌', step:'s3', t:L('Perjalanan ke Makkah','Travelling to Makkah'),
  where:L('Dalam bas / kenderaan menuju Makkah','On the bus to Makkah'),
  wajib:[L('Jaga larangan ihram: tidak memakai wangian, tidak memotong rambut atau kuku, tidak bertengkar.','Observe the ihram rules: no perfume, no cutting hair or nails, no quarrelling.')],
  sunat:[L('Banyakkan talbiah sepanjang perjalanan.','Recite the talbiyah often on the way.'),
         L('Baca doa ketika memasuki Tanah Haram Makkah.','Recite the dua on entering the Haram of Makkah.'),
         L('Rehat dan letak beg di hotel dahulu jika perlu.','Rest and drop bags at the hotel first if needed.')],
  doa:['talbiah','masuk-tanah-haram']},
 {id:'j6', ph:'haram', e:'🚪', step:'s4', t:L('Masuk Masjidil Haram','Entering Masjid al-Haram'),
  where:L('Pintu Masjidil Haram','The gates of Masjid al-Haram'),
  wajib:[L('Dalam keadaan suci (berwuduk) sebelum tawaf.','Be in a state of purity (wudu) before tawaf.')],
  sunat:[L('Masuk dengan kaki kanan dan baca doa masuk masjid.','Enter with the right foot and recite the mosque entry dua.'),
         L('Berdoa ketika pertama kali melihat Kaabah.','Make dua on first seeing the Kaabah.'),
         L('Ingat nombor pintu dan tempat berkumpul dengan rombongan.','Remember the gate number and your group\'s meeting point.')],
  doa:['masuk-masjid','lihat-kaabah']},
 {id:'j7', ph:'haram', e:'🕋', step:'s5', t:L('Tawaf 7 pusingan','Tawaf, 7 rounds'),
  where:L('Mataf — sekeliling Kaabah','The mataf — around the Kaabah'),
  rukun:[L('Tawaf umrah 7 pusingan lengkap.','Tawaf of umrah, 7 complete rounds.')],
  wajib:[L('Syarat sah: suci daripada hadas dan najis, serta menutup aurat.','Conditions: free of ritual impurity and filth, with awrah covered.'),
         L('Mula dan tamat di garisan Hajar Aswad; Kaabah di sebelah kiri.','Start and end at the Black Stone line; Kaabah on your left.'),
         L('Di dalam masjid dan di luar Hijr Ismail.','Inside the mosque and outside the Hijr Ismail.')],
  sunat:[L('Lelaki: idtiba\' (bahu kanan terbuka) sepanjang tawaf.','Men: idtiba\' (right shoulder bare) throughout tawaf.'),
         L('Lelaki: ramal (jalan cepat) pada 3 pusingan pertama jika mudah.','Men: ramal (brisk walk) in the first 3 rounds if easy.'),
         L('Istilam di Hajar Aswad setiap pusingan.','Istilam at the Black Stone each round.'),
         L('Baca "Rabbana atina" antara Rukun Yamani dan Hajar Aswad.','Recite "Rabbana atina" between the Yemeni Corner and the Black Stone.'),
         L('Berhenti talbiah apabila mula tawaf.','Stop the talbiyah when tawaf begins.')],
  doa:['niat-tawaf','istilam','rukun-yamani'], tool:'mod/tawaf', toolT:L('Buka kaunter tawaf','Open tawaf counter')},
 {id:'j8', ph:'haram', e:'🤲', step:'s6', t:L('Selepas tawaf','After tawaf'),
  where:L('Belakang Maqam Ibrahim, Multazam & tempat air zamzam','Behind Maqam Ibrahim, the Multazam & zamzam points'),
  sunat:[L('Solat sunat tawaf 2 rakaat, di belakang Maqam Ibrahim jika mudah.','Pray 2 rakaat after tawaf, behind Maqam Ibrahim if easy.'),
         L('Berdoa di Multazam jika tidak sesak.','Make dua at the Multazam if not crowded.'),
         L('Minum air zamzam sambil berdoa.','Drink zamzam while making dua.'),
         L('Lelaki: tutup semula bahu kanan.','Men: cover the right shoulder again.')],
  doa:['solat-tawaf','multazam','zamzam']},
 {id:'j9', ph:'haram', e:'⛰️', step:'s7', t:L('Saie 7 kali','Sa\'i, 7 laps'),
  where:L('Mas\'a — antara Bukit Safa dan Marwah','The Mas\'a — between Safa and Marwah'),
  rukun:[L('Saie 7 kali antara Safa dan Marwah.','Sa\'i, 7 laps between Safa and Marwah.')],
  wajib:[L('Syarat sah: dibuat selepas tawaf yang sah.','Condition: done after a valid tawaf.'),
         L('Mula di Safa dan tamat di Marwah (Safa→Marwah dikira 1).','Start at Safa and end at Marwah (Safa→Marwah counts as 1).'),
         L('Cukup 7 kali, di dalam kawasan mas\'a.','Complete all 7, within the mas\'a.')],
  sunat:[L('Dalam keadaan suci (bukan syarat).','Be in a state of purity (not a condition).'),
         L('Naik Safa, menghadap Kaabah dan baca ayat serta zikir.','Climb Safa, face the Kaabah and recite the verse and dhikr.'),
         L('Lelaki: lari-lari anak di antara lampu hijau.','Men: jog between the green lights.')],
  doa:['niat-saie','safa','zikir-safa','lampu-hijau'], tool:'mod/saie', toolT:L('Buka kaunter saie','Open sa\'i counter')},
 {id:'j10', ph:'end', e:'✂️', step:'s8', t:L('Tahallul','Tahallul'),
  where:L('Di Marwah atau kedai gunting berhampiran','At Marwah or a nearby barber'),
  rukun:[L('Bergunting atau bercukur — sekurang-kurangnya 3 helai rambut.','Cut or shave — at least 3 hairs.')],
  sunat:[L('Lelaki: bercukur kepala (lebih afdal) atau bergunting.','Men: shave the head (better) or trim.'),
         L('Wanita: potong hujung rambut kira-kira seruas jari.','Women: cut about a fingertip\'s length from the ends.'),
         L('Mulakan dari sebelah kanan dan menghadap kiblat.','Start from the right side, facing the qiblah.')],
  doa:['tahallul']},
 {id:'j11', ph:'end', e:'🌟', step:'s9', t:L('Tertib — umrah selesai','In order — umrah complete'),
  where:L('Alhamdulillah!','Alhamdulillah!'),
  rukun:[L('Tertib: semua rukun dibuat mengikut urutan — ihram, tawaf, saie, tahallul.','In order: all pillars done in sequence — ihram, tawaf, sa\'i, tahallul.')],
  sunat:[L('Bersyukur dan berdoa; semua larangan ihram kini terangkat.','Give thanks and make dua; all ihram prohibitions are now lifted.'),
         L('Tawaf wada\' sebelum meninggalkan Makkah.','Farewell tawaf before leaving Makkah.')],
  doa:['multazam'], go:'guide/repeat', goT:L('Umrah kedua & tawaf wada\'','Repeat umrah & farewell tawaf')}
];

const KSVG={
 rukun:'<path d="M5 5h14M6 5l1-2h10l1 2M8 5v13M12 5v13M16 5v13M5 18h14M4 21h16"/>',
 wajib:'<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 sunat:'<path d="M12 2l2.6 3.4 4.2-.6-.6 4.2L21.6 12l-3.4 2.6.6 4.2-4.2-.6L12 21.6l-2.6-3.4-4.2.6.6-4.2L2.4 12l3.4-2.6-.6-4.2 4.2.6z"/><circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/>'
};
const KNAME={rukun:L('Rukun','Pillar'),wajib:L('Wajib','Obligatory'),sunat:L('Sunat','Sunnah')};
function kIcon(k){ return `<i class="k ${k}" title="${T(KNAME[k])}" aria-label="${T(KNAME[k])}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${KSVG[k]}</svg></i>`; }
function kIcons(n){ return ['rukun','wajib','sunat'].filter(k=>(n[k]||[]).length).map(kIcon).join(''); }
function jr(){ if(!S.jr) S.jr={run:1,cur:'j1',done:{},start:null,hist:[]}; return S.jr; }
const jIdx = id => JNODES.findIndex(n=>n.id===id);
const jTime = ts => ts ? new Date(ts).toLocaleString(S.lang==='en'?'en-GB':'ms-MY',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}) : '';
function jMarkDone(id, on=true){
  const R=jr(); if(on){ R.done[id]=Date.now(); if(!R.start) R.start=Date.now(); } else delete R.done[id];
  const n=JNODES[jIdx(id)]; if(n.step){ S.done[n.step]=on; }
  if(on){ const nx=JNODES.slice(jIdx(id)+1).find(x=>!R.done[x.id]); if(nx && jIdx(R.cur)<=jIdx(id)) R.cur=nx.id; }
  save();
  if(on && JNODES.every(x=>R.done[x.id])){ setTimeout(()=>{ confetti(); vib([80,60,80,60,200]); toast('🌟 '+T(L('Umrah selesai! Alhamdulillah','Umrah complete! Alhamdulillah'))); },150); }
}
function jSetHere(id){
  const R=jr(); const i=jIdx(id);
  const before=JNODES.slice(0,i).filter(x=>!R.done[x.id]);
  if(S.jMode==='live' && before.length){
    openSheet(`<div class="h2" style="margin-top:0">📍 ${T(L('Anda di','You are at'))}: ${esc(T(JNODES[i].t))}</div>
      <p>${T(L(`Ada ${before.length} langkah sebelum ini yang belum ditanda siap:`,`${before.length} earlier step(s) are not marked done:`))}</p>
      <ul class="jlist">${before.map(x=>`<li>${x.e} ${esc(T(x.t))}</li>`).join('')}</ul>
      <p class="small muted">${T(L('Tandakan semuanya sebagai siap?','Mark them all as done?'))}</p>
      <div class="row" style="gap:8px"><button class="btn" id="jYes">✓ ${T(L('Ya, tandakan siap','Yes, mark done'))}</button><button class="btn ghost" id="jNo">${T(L('Tidak','No'))}</button></div>`);
    $('#jYes').onclick=()=>{ before.forEach(x=>jMarkDone(x.id,true)); R.cur=id; save(); closeSheet(); render(); jOpen(id); };
    $('#jNo').onclick=()=>{ R.cur=id; save(); closeSheet(); render(); jOpen(id); };
    return;
  }
  R.cur=id; if(S.jMode==='live' && !R.start) R.start=Date.now(); save(); render(); toast('📍 '+T(JNODES[i].t));
}
function jOpen(id){
  const R=jr(), i=jIdx(id), n=JNODES[i], done=R.done[id], live=S.jMode==='live', isCur=R.cur===id;
  const sec=(cls,lbl,arr)=>arr&&arr.length?`<div class="jsec ${cls}"><span class="ktag ${cls}">${kIcon(cls)} ${lbl}</span><ul>${arr.map(x=>`<li>${esc(T(x))}</li>`).join('')}</ul></div>`:'';
  openSheet(`<div class="jhead" style="--pc:${JPHASE[n.ph].c}"><span class="jbig">${n.e}</span><div><small>${T(L('Hentian','Stop'))} ${i+1}/${JNODES.length} · ${T(JPHASE[n.ph].t)}</small><div class="h2" style="margin:2px 0 0">${esc(T(n.t))}</div><div class="small muted">📍 ${esc(T(n.where))}</div></div></div>
    ${done?`<div class="jdone">✅ ${T(L('Siap','Done'))} · ${jTime(done)}</div>`:''}
    ${jr().run>1&&n.second?`<div class="tipbox small">🔁 ${esc(T(n.second))}</div>`:''}
    ${sec('rukun',T(L('Rukun — mesti','Pillar — must')),n.rukun)}
    ${sec('wajib',T(L('Wajib / syarat sah','Obligatory / conditions')),n.wajib)}
    ${sec('sunat',T(L('Sunat — digalakkan','Sunnah — encouraged')),n.sunat)}
    ${n.doa?.length?`<div class="small muted" style="margin:10px 0 4px">📿 ${u('doaRel')}</div>${n.doa.map(doaChip).join('')}`:''}
    <div class="jbtns">
      ${!isCur?`<button class="btn" id="jHere">📍 ${T(L('Saya di sini sekarang','I am here now'))}</button>`:`<div class="jhere">📍 ${T(L('Anda di sini','You are here'))}</div>`}
      ${live?`<button class="btn ${done?'ghost':''}" id="jDone">${done?T(L('↺ Batal tanda siap','↺ Unmark')):T(L('✓ Tandakan siap','✓ Mark done'))}</button>`:''}
      ${n.tool?`<button class="btn ghost" data-go="${n.tool}" id="jTool">${T(n.toolT)}</button>`:''}
      ${n.step?`<button class="btn ghost" data-go="guide/${n.step}" id="jFull">📖 ${T(L('Panduan penuh','Full guide'))}</button>`:''}
      ${n.go?`<button class="btn ghost" data-go="${n.go}" id="jGo">${T(n.goT)}</button>`:''}
    </div>`);
  const h=$('#jHere'); if(h) h.onclick=()=>{ closeSheet(); jSetHere(id); };
  const d=$('#jDone'); if(d) d.onclick=()=>{ const on=!jr().done[id]; jMarkDone(id,on); if(on) vib(40); closeSheet(); render(); if(on){ const R=jr(); const nx=JNODES[jIdx(R.cur)]; if(nx && nx.id!==id && !R.done[nx.id]) toast('➡️ '+T(L('Seterusnya','Next'))+': '+T(nx.t)); } };
  ['jTool','jFull','jGo'].forEach(k=>{ const b=$('#'+k); if(b) b.addEventListener('click',()=>closeSheet()); });
}
function jResetSheet(){
  const R=jr(); const nd=JNODES.filter(x=>R.done[x.id]).length;
  openSheet(`<div class="h2" style="margin-top:0">🔁 ${T(L('Mula semula','Start again'))}</div>
   <div class="jbtns">
    <button class="btn" id="jAgain">➕ ${T(L(`Mula umrah ke-${R.run+1}`,`Start umrah #${R.run+1}`))}</button>
    <div class="small muted">${T(L('Rekod umrah ini disimpan dalam sejarah. Persediaan rumah & penerbangan ditanda siap secara automatik.','This umrah is saved to history. Home prep & flight are marked done automatically.'))}</div>
    <button class="btn ghost" id="jReset">↺ ${T(L('Kosongkan umrah ini','Clear this umrah'))}</button>
    <div class="small muted">${T(L(`Padam ${nd} tanda siap untuk umrah ke-${R.run}. Tidak boleh dibatalkan.`,`Erase ${nd} done marks for umrah #${R.run}. Cannot be undone.`))}</div>
   </div>`);
  $('#jAgain').onclick=()=>{ R.hist.push({run:R.run,start:R.start,end:Math.max(0,...Object.values(R.done)),n:nd}); R.run++; R.done={}; R.start=Date.now();
    JNODES.filter(x=>x.skip2).forEach(x=>R.done[x.id]=Date.now()); R.cur=JNODES.find(x=>!R.done[x.id]).id; save(); closeSheet(); render(); toast('➕ '+T(L(`Umrah ke-${R.run} dimulakan`,`Umrah #${R.run} started`))); };
  $('#jReset').onclick=()=>{ R.done={}; R.start=null; R.cur='j1'; save(); closeSheet(); render(); toast('↺ '+T(L('Dikosongkan','Cleared'))); };
}

function guideModeSwitch(){
  const m=S.guideMode||'map';
  return `<div class="seg gseg"><button class="${m==='map'?'on':''}" data-gmode="map">🗺️ ${T(L('Peta perjalanan','Journey map'))}</button><button class="${m==='list'?'on':''}" data-gmode="list">📋 ${T(L('Senarai langkah','Step list'))}</button></div>`;
}
document.addEventListener('click',e=>{ const b=e.target.closest('[data-gmode]'); if(b){ S.guideMode=b.dataset.gmode; save(); render(); } });

function journeyView(){
  const R=jr(), live=S.jMode==='live';
  const nd=JNODES.filter(x=>R.done[x.id]).length, ci=jIdx(R.cur);
  after(()=>{
    $$('.jn').forEach(el=>el.onclick=()=>jOpen(el.dataset.j));
    $$('[data-jmode]').forEach(b=>b.onclick=()=>{ S.jMode=b.dataset.jmode; save(); render(); });
    const rs=$('#jRs'); if(rs) rs.onclick=jResetSheet;
    const nx=$('#jNext'); if(nx) nx.onclick=()=>jOpen(R.cur);
    jDrawRoad();
    if(S._jScroll!==false){ const c=$('.jn.cur'); if(c && live) setTimeout(()=>c.scrollIntoView({block:'center',behavior:'smooth'}),150); }
  });
  let lastPh='';
  const rows=JNODES.map((n,i)=>{
    const ph = n.ph!==lastPh ? (lastPh=n.ph, `<div class="jph" style="--pc:${JPHASE[n.ph].c}"><span>${JPHASE[n.ph].e} ${T(JPHASE[n.ph].t)}</span></div>`) : '';
    const st = R.done[n.id]?'done':(R.cur===n.id?'cur':(i<ci?'skip':''));
    const kinds=kIcons(n);
    return ph+`<div class="jrow ${i%2?'r':'l'}"><div class="jn ${st}" data-j="${n.id}" style="--pc:${JPHASE[n.ph].c}">
      <div class="jdot">${R.done[n.id]?'✓':n.e}${R.cur===n.id?'<span class="jpin">📍</span>':''}</div>
      <div class="jlab"><small>${i+1}</small><b>${esc(T(n.t))}</b><span class="jk">${kinds}</span>${R.done[n.id]&&live?`<em>${jTime(R.done[n.id])}</em>`:''}</div></div></div>`;
  }).join('');
  const cur=JNODES[ci];
  return `${guideModeSwitch()}
  <div class="jtop">
    <div class="seg jseg"><button class="${!live?'on':''}" data-jmode="learn">📖 ${T(L('Belajar','Learn'))}</button><button class="${live?'on live':''}" data-jmode="live">🔴 ${T(L('Live','Live'))}</button></div>
    ${live?`<div class="jstat"><b>${T(L(`Umrah ke-${R.run}`,`Umrah #${R.run}`))}</b> · ${nd}/${JNODES.length} ${T(L('siap','done'))}${R.start?` · ${T(L('mula','started'))} ${jTime(R.start)}`:''}<div class="bar" style="margin-top:6px"><i style="width:${nd/JNODES.length*100}%"></i></div></div>`
      :`<div class="small muted">${T(L('Tekan mana-mana hentian untuk lihat apa yang rukun, wajib dan sunat. Tukar ke mod Live semasa mengerjakan umrah.','Tap any stop to see what is a pillar, obligatory or sunnah. Switch to Live while performing umrah.'))}</div>`}
  </div>
  <div class="jnow" id="jNext" style="--pc:${JPHASE[cur.ph].c}"><span class="jbig">${cur.e}</span><div style="flex:1"><small>📍 ${live?T(L('Anda di sini','You are here')):T(L('Hentian dipilih','Selected stop'))}</small><b>${esc(T(cur.t))}</b><div class="small">${kIcons(cur)} ${T(L('Lihat apa perlu dibuat','See what to do'))} ›</div></div></div>
  <div class="jlegend small">${['rukun','wajib','sunat'].map(k=>`<span>${kIcon(k)} ${T(KNAME[k])}</span>`).join('')}</div>
  <div class="jmap" id="jmap"><svg class="jroad" id="jroad"></svg>${rows}
    <div class="jfinish ${nd===JNODES.length?'on':''}">🏁 ${nd===JNODES.length?T(L('Umrah selesai — Alhamdulillah!','Umrah complete — Alhamdulillah!')):T(L('Tamat tahallul','End of tahallul'))}</div></div>
  ${live?`<div class="row" style="margin-top:12px"><button class="btn ghost" id="jRs">🔁 ${T(L('Mula semula / umrah kedua','Restart / second umrah'))}</button></div>`:''}
  ${R.hist.length?`<div class="h2">🗂️ ${T(L('Sejarah umrah','Umrah history'))}</div><div class="card list">${R.hist.map(h=>`<div class="li"><span class="ic">🕋</span><div><b>${T(L(`Umrah ke-${h.run}`,`Umrah #${h.run}`))}</b><span class="muted">${jTime(h.start)}${h.end?' → '+jTime(h.end):''} · ${h.n}/${JNODES.length}</span></div></div>`).join('')}</div>`:''}
  <div class="warnbox small">${T(L('Mengikut mazhab Syafie: rukun umrah 5 (niat ihram, tawaf, saie, bergunting, tertib) dan wajib umrah 2 (ihram dari miqat, meninggalkan larangan ihram). Untuk hukum terperinci, rujuk ustaz atau mutawwif.','Shafi\'i school: 5 pillars (ihram, tawaf, sa\'i, hair-cutting, order) and 2 obligations (ihram from the miqat, avoiding ihram prohibitions). For detailed rulings, ask an ustaz or mutawwif.'))}</div>`;
}
function jDrawRoad(){
  const map=$('#jmap'), svg=$('#jroad'); if(!map||!svg) return;
  const mb=map.getBoundingClientRect(); const pts=$$('.jn .jdot').map(d=>{ const r=d.getBoundingClientRect(); return [r.left-mb.left+r.width/2, r.top-mb.top+r.height/2]; });
  const fin=$('.jfinish'); if(fin){ const r=fin.getBoundingClientRect(); pts.push([r.left-mb.left+r.width/2, r.top-mb.top+8]); }
  if(pts.length<2) return;
  svg.setAttribute('viewBox',`0 0 ${mb.width} ${map.scrollHeight}`); svg.style.height=map.scrollHeight+'px';
  let d=`M${pts[0][0]} ${pts[0][1]}`; for(let i=1;i<pts.length;i++){ const [x0,y0]=pts[i-1],[x1,y1]=pts[i], my=(y0+y1)/2; d+=` C${x0} ${my} ${x1} ${my} ${x1} ${y1}`; }
  const R=jr(); const lastDone=Math.max(-1,...JNODES.map((n,i)=>R.done[n.id]?i:-1)); const ci=jIdx(R.cur); const upto=Math.max(lastDone,ci);
  let dp=''; if(upto>0){ dp=`M${pts[0][0]} ${pts[0][1]}`; for(let i=1;i<=upto;i++){ const [x0,y0]=pts[i-1],[x1,y1]=pts[i], my=(y0+y1)/2; dp+=` C${x0} ${my} ${x1} ${my} ${x1} ${y1}`; } }
  svg.innerHTML=`<path d="${d}" class="rd0"/><path d="${d}" class="rd1"/>${dp?`<path d="${dp}" class="rd2"/>`:''}`;
}
window.addEventListener('resize',()=>{ if(route().v==='guide' && !route().a) jDrawRoad(); });

(function(){
  const _guide=VIEWS.guide;
  VIEWS.guide=(r)=>{
    if(r.a) return _guide(r);
    if((S.guideMode||'map')==='map') return journeyView();
    return guideModeSwitch()+_guide(r);
  };
})();
