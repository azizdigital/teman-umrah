/* ===== FIQH UMRAH, MASALAH SEMASA IBADAH & GLOSARI =====
   Mazhab Syafi'i (amalan Malaysia). Disusun daripada buku panduan tempatan & hadis asal.
   NOTA: jadual dam & hukum mahram — disyorkan disemak ustaz/mutawwif sebelum diedar meluas.
*/

/* ---------- KAD LAPANGAN: "Kalau berlaku…" ---------- */
const FIELD = {
 ihram:{t:L('Kalau berlaku semasa ihram','If it happens during ihram'), li:[
  {ic:'✈️', q:L('Terlepas miqat tanpa niat','Passed the miqat without intention'),
   a:L('Patah balik ke miqat dan berniat di sana sebelum mula tawaf — tiada dam. Jika tidak patah balik, umrah tetap sah tetapi wajib dam (seekor kambing; tidak mampu: puasa 10 hari).','Go back to the miqat and intend there before starting tawaf — no dam. If you do not go back, the Umrah is still valid but dam is due (a sheep; if unable, fast 10 days).')},
  {ic:'🌸', q:L('Terpakai wangian / pakaian berjahit kerana lupa','Used perfume / stitched clothing by mistake'),
   a:L('Segera tanggalkan atau basuh sebaik sahaja sedar. Kerana lupa atau jahil: tiada dosa dan tiada dam. Sengaja: berdosa dan dam.','Remove or wash it as soon as you realise. Out of forgetfulness or ignorance: no sin and no dam. Deliberately: sinful and dam is due.')},
  {ic:'💇', q:L('Rambut gugur ketika wuduk / mandi','Hair falls out while washing'),
   a:L('Rambut yang gugur sendiri tanpa sengaja dicabut: tiada dam. Elak menggosok atau menyikat dengan kuat. Mencabut atau memotong (walaupun lupa): dam.','Hair that falls by itself: no dam. Avoid rubbing or combing hard. Pulling out or cutting (even forgetfully): dam.')},
  {ic:'🩸', q:L('Haid sebelum sampai miqat','Menstruation before the miqat'),
   a:L('Tetap mandi sunat dan berniat ihram di miqat. Tidak solat sunat ihram. Kekal dalam ihram hingga suci, kemudian mandi wajib dan tawaf.','Still bathe and make the intention at the miqat. No ihram prayer. Stay in ihram until pure, then bathe and do tawaf.')},
  {ic:'😷', q:L('Hukum memakai pelitup muka (wanita)','Ruling on wearing a face mask (women)'),
   a:L('Hukum asal wanita memakai pelitup muka (face mask) ketika dalam ihram umrah adalah dilarang kerana termasuk dalam larangan menutup muka, namun harus dipakai tanpa dikenakan dam jika ada keperluan kesihatan, risiko penularan penyakit, atau arahan pihak berkuasa.','The basic ruling is that a woman may not wear a face mask while in ihram for Umrah, as it falls under the prohibition of covering the face; however, it is permissible without dam if there is a health need, a risk of disease transmission, or an instruction from the authorities.')}
 ]},
 tawaf:{t:L('Kalau berlaku semasa tawaf','If it happens during tawaf'), li:[
  {ic:'💧', q:L('Wuduk terbatal','Wudu is broken'),
   a:L('Keluar dari barisan, ambil wuduk, kemudian sambung dari tempat terhenti. Tidak perlu mula semula dari Hajar Aswad.','Leave the crowd, renew wudu, then continue from where you stopped. No need to restart at the Black Stone.')},
  {ic:'🤝', q:L('Tersentuh bukan mahram dalam kesesakan','Touched a non-mahram in the crowd'),
   a:L('Mazhab Syafi\'i: bersentuh kulit dengan bukan mahram membatalkan wuduk. Dalam kesesakan tawaf, ramai ulama tempatan membenarkan bertaqlid kepada mazhab yang tidak membatalkan. Ikut nasihat mutawwif anda.','Shafi\'i school: skin contact with a non-mahram breaks wudu. In crowded tawaf, many local scholars allow following a school where it does not. Follow your mutawwif\'s advice.')},
  {ic:'🔢', q:L('Ragu bilangan pusingan','Unsure of the round count'),
   a:L('Semasa tawaf: ambil bilangan yang kecil (yakin) dan sambung. Ragu selepas tawaf selesai: abaikan — tawaf sah.','During tawaf: take the lower (certain) number and continue. Doubt after finishing: ignore it — the tawaf is valid.')},
  {ic:'🩸', q:L('Haid datang (wanita)','Menstruation starts (women)'),
   a:L('Berhenti dan keluar dari masjid. Selepas suci dan mandi wajib, sambung pusingan yang berbaki, kemudian saie dan bergunting. Jika tarikh pulang hampir, segera rujuk mutawwif.','Stop and leave the mosque. Once pure and after the ritual bath, complete the remaining rounds, then sa\'i and trim. If your departure is near, consult your mutawwif at once.')},
  {ic:'📢', q:L('Iqamah solat fardu','Iqamah for a fard prayer'),
   a:L('Berhenti dan solat berjemaah di tempat anda. Selepas salam, sambung dari tempat terhenti.','Stop and pray in congregation where you are. After salam, continue from where you stopped.')},
  {ic:'🚫', q:L('Termasuk Hijr Ismail / terpijak syazarwan','Entered Hijr Ismail / stepped on the shadharwan'),
   a:L('Pusingan itu tidak dikira. Ulang pusingan tersebut di luar Hijr Ismail.','That round does not count. Repeat it outside Hijr Ismail.')},
  {ic:'♿', q:L('Penat / uzur / kerusi roda','Tired / unwell / wheelchair'),
   a:L('Boleh berehat sekejap di tepi, kemudian sambung. Tawaf di atas kerusi roda atau skuter elektrik sah — biasanya di tingkat atas atau bumbung.','You may rest briefly at the side, then continue. Tawaf in a wheelchair or electric scooter is valid — usually on the upper floor or roof.')},
  {ic:'👥', q:L('Terpisah daripada rombongan','Separated from your group'),
   a:L('Teruskan tawaf. Tetapkan titik jumpa sebelum mula (contoh nombor pintu atau tiang). Simpan nombor telefon mutawwif dan kad hotel.','Carry on with tawaf. Agree a meeting point before starting (e.g. a gate or pillar number). Keep your mutawwif\'s number and hotel card.')}
 ]},
 saie:{t:L('Kalau berlaku semasa saie','If it happens during sa\'i'), li:[
  {ic:'💧', q:L('Wuduk terbatal','Wudu is broken'),
   a:L('Teruskan saie. Wuduk tidak wajib untuk saie (cuma sunat).','Carry on. Wudu is not required for sa\'i (only recommended).')},
  {ic:'🩸', q:L('Haid datang (wanita)','Menstruation starts (women)'),
   a:L('Teruskan saie hingga selesai — saie tidak mensyaratkan suci, asalkan tawaf sebelumnya sah. Kemudian bergunting.','Continue to the end — sa\'i does not require purity, as long as the tawaf before it was valid. Then trim.')},
  {ic:'🔢', q:L('Ragu bilangan perjalanan','Unsure of the count'),
   a:L('Ambil bilangan yang kecil. Ingat: perjalanan ganjil (1, 3, 5, 7) berakhir di Marwah.','Take the lower number. Remember: odd legs (1, 3, 5, 7) end at Marwah.')},
  {ic:'↩️', q:L('Tersilap mula dari Marwah','Started from Marwah by mistake'),
   a:L('Perjalanan Marwah → Safa itu tidak dikira. Mula kira dari Safa.','That Marwah → Safa leg does not count. Start counting from Safa.')},
  {ic:'📢', q:L('Iqamah solat fardu','Iqamah for a fard prayer'),
   a:L('Berhenti dan solat berjemaah, kemudian sambung dari tempat terhenti.','Stop and pray in congregation, then continue from where you stopped.')},
  {ic:'♿', q:L('Penat / uzur','Tired / unwell'),
   a:L('Boleh duduk berehat, kemudian sambung. Kerusi roda, buggy atau skuter elektrik dibenarkan (tingkat atas).','You may sit and rest, then continue. Wheelchairs, buggies or electric scooters are allowed (upper floors).')},
  {ic:'⚠️', q:L('Saie sebelum tawaf','Sa\'i before tawaf'),
   a:L('Tidak sah. Saie mesti selepas tawaf yang sah — buat tawaf dahulu, kemudian ulang saie.','Not valid. Sa\'i must come after a valid tawaf — do the tawaf first, then redo sa\'i.')}
 ]}
};
const FIELD_STEP = {s2:'ihram', s3:'ihram', s5:'tawaf', s7:'saie'};
const FIELD_NODE = {j3:'ihram', j4:'ihram', j5:'ihram', j7:'tawaf', j9:'saie'};

/* ---------- TOPIK FIQH ---------- */
const FIQH = [
 {id:'hukum', ic:'⚖️', t:L('Hukum & syarat wajib','Ruling & conditions'), s:L('Wajib sekali seumur hidup','Obligatory once in a lifetime'),
  sec:[
   {h:L('Hukum umrah','Ruling'), li:[
     L('Mazhab Syafi\'i (pendapat muktamad): umrah wajib sekali seumur hidup bagi yang mampu, sama seperti haji.','Shafi\'i school (relied-upon view): Umrah is obligatory once in a lifetime for those able, like Hajj.'),
     L('Mazhab Maliki dan kebanyakan ulama Hanafi: sunat muakkad.','Maliki school and most Hanafi scholars: a confirmed Sunnah.'),
     L('Umrah kedua dan seterusnya: sunat.','Second and later Umrahs: Sunnah.')
   ]},
   {h:L('Syarat wajib (5)','Conditions of obligation (5)'), li:[
     L('Islam.','Islam.'), L('Baligh.','Puberty.'), L('Berakal.','Sound mind.'), L('Merdeka.','Free.'),
     L('Istita\'ah (mampu): belanja pergi-balik dan untuk tanggungan di rumah, kesihatan, keselamatan perjalanan; bagi wanita, ada suami/mahram atau teman yang dipercayai.','Istita\'ah (ability): funds for the trip and dependants at home, health, safe travel; for women, a husband/mahram or trustworthy companions.')
   ]},
   {h:L('Kanak-kanak','Children'), li:[
     L('Umrah kanak-kanak sah. Bagi yang belum mumayyiz, wali berniat bagi pihaknya.','A child\'s Umrah is valid. For a child below the age of discernment, the guardian makes the intention.'),
     L('Tetapi ia belum menggugurkan umrah wajib — perlu dibuat semula selepas baligh.','But it does not fulfil the obligatory Umrah — it must be done again after puberty.')
   ]},
   {h:L('Waktu','Timing'), li:[
     L('Umrah boleh dibuat bila-bila masa sepanjang tahun.','Umrah can be done at any time of the year.'),
     L('Musim haji: Tabung Haji menasihatkan jemaah haji Tamattu\' tidak membuat umrah sunat dari 1 Zulhijjah hingga selesai haji.','Hajj season: Tabung Haji advises Tamattu\' pilgrims not to perform extra Umrah from 1 Dhul Hijjah until Hajj is complete.'),
     L('Umrah di bulan Ramadan pahalanya menyamai haji (riwayat al-Bukhari & Muslim) — tetapi tidak menggugurkan haji wajib.','Umrah in Ramadan equals Hajj in reward (al-Bukhari & Muslim) — but it does not replace the obligatory Hajj.')
   ]},
   {h:L('Rukun & wajib','Pillars & obligations'), li:[
     L('5 rukun: niat ihram, tawaf, saie, bergunting/bercukur, tertib. Tertinggal rukun = umrah tidak sah dan tidak boleh diganti dengan dam.','5 pillars: intention of ihram, tawaf, sa\'i, trimming/shaving, order. A missed pillar = invalid Umrah, and dam cannot replace it.'),
     L('2 wajib: berniat di miqat dan menjauhi pantang larang ihram. Tertinggal wajib = umrah sah tetapi dikenakan dam.','2 obligations: intention at the miqat and avoiding ihram prohibitions. A missed obligation = valid Umrah but dam is due.'),
     L('Tertib terlanggar (contoh saie sebelum tawaf): ulang rukun yang tidak mengikut susunan.','Order broken (e.g. sa\'i before tawaf): redo the pillar done out of order.')
   ]}
  ]},
 {id:'wanita', ic:'🧕', t:L('Wanita & mahram','Women & mahram'), s:L('Mahram, iddah, haid','Mahram, iddah, menses'),
  sec:[
   {h:L('Mahram & teman perjalanan','Mahram & travel companions'), li:[
     L('Umrah wajib (yang pertama): mazhab Syafi\'i membenarkan wanita pergi tanpa mahram jika bersama sekumpulan wanita yang dipercayai (sekurang-kurangnya dua) dan perjalanan aman.','Obligatory (first) Umrah: the Shafi\'i school allows a woman to go without a mahram if with a group of trustworthy women (at least two) and the journey is safe.'),
     L('Umrah sunat (kali kedua dan seterusnya): perlu ditemani suami atau mahram menurut jumhur ulama.','Voluntary Umrah (second onwards): a husband or mahram is required according to the majority of scholars.'),
     L('Arab Saudi tidak lagi mensyaratkan mahram untuk visa wanita dewasa — tetapi peraturan negara tidak mengubah hukum syarak.','Saudi Arabia no longer requires a mahram for adult women\'s visas — but state rules do not change the Islamic ruling.')
   ]},
   {h:L('Iddah','Iddah'), li:[
     L('Wanita dalam iddah (kematian suami atau talak) tidak boleh bermusafir untuk umrah sehingga iddah tamat.','A woman in iddah (after her husband\'s death or divorce) should not travel for Umrah until it ends.')
   ]},
   {h:L('Pakaian ihram wanita','Women\'s ihram clothing'), li:[
     L('Tutup seluruh badan kecuali muka dan tapak tangan. Pakaian biasa yang sopan, tidak semestinya putih.','Cover the whole body except the face and palms. Ordinary modest clothes, not necessarily white.'),
     L('Dilarang: niqab/purdah dan sarung tangan.','Forbidden: niqab and gloves.'),
     L('Boleh melabuhkan kain dari atas kepala tanpa menyentuh muka apabila perlu menutup daripada pandangan.','A cloth may be lowered from the head without touching the face when needed for privacy.'),
     L('Tahallul: gunting sekurang-kurangnya 3 helai, kira-kira seruas jari. Wanita tidak bercukur.','Tahallul: trim at least 3 hairs, about one finger joint. Women do not shave.')
   ]},
   {h:L('Haid, nifas & istihadah','Menses, post-natal bleeding & istihadah'), li:[
     L('Istihadah (darah penyakit di luar kebiasaan haid): boleh solat dan tawaf. Bersihkan, pakai pelapik, dan ambil wuduk untuk setiap tawaf atau solat fardu.','Istihadah (irregular non-menstrual bleeding): you may pray and do tawaf. Clean up, use a pad, and take a fresh wudu for each tawaf or fard prayer.'),
     L('Nifas: hukumnya sama seperti haid.','Post-natal bleeding: same ruling as menses.')
   ], more:'WOMEN_INFO'}
  ]},
 {id:'beza', ic:'🔀', t:L('Beza haji & umrah','Hajj vs Umrah'), s:L('Jadual perbandingan','Comparison table'),
  table:{cols:[L('Perkara','Aspect'),L('Umrah','Umrah'),L('Haji','Hajj')], rows:[
   [L('Waktu','Timing'),L('Sepanjang tahun','All year'),L('Ihram haji: 1 Syawal – sebelum fajar 10 Zulhijjah; amalan hingga 13 Zulhijjah','Hajj ihram: 1 Shawwal – before dawn of 10 Dhul Hijjah; rites until 13 Dhul Hijjah')],
   [L('Rukun','Pillars'),L('5: niat, tawaf, saie, bergunting, tertib','5: intention, tawaf, sa\'i, trimming, order'),L('6: tambah wukuf di Arafah','6: adds standing at Arafah')],
   [L('Wukuf di Arafah','Standing at Arafah'),L('Tiada','None'),L('Rukun utama — 9 Zulhijjah','The core pillar — 9 Dhul Hijjah')],
   [L('Mabit & melontar','Overnight stays & stoning'),L('Tiada','None'),L('Wajib: Muzdalifah, Mina, melontar jamrah','Obligatory: Muzdalifah, Mina, stoning')],
   [L('Tempoh ibadah','Duration'),L('Kira-kira 3–5 jam','About 3–5 hours'),L('Kira-kira 5–6 hari','About 5–6 days')],
   [L('Hukum (Syafi\'i)','Ruling (Shafi\'i)'),L('Wajib sekali seumur hidup','Once in a lifetime'),L('Wajib sekali seumur hidup','Once in a lifetime')],
   [L('Tawaf wada\'','Farewell tawaf'),L('Lihat nota: pandangan berbeza','See note: views differ'),L('Wajib','Obligatory')],
   [L('Pakaian & pantang ihram','Ihram dress & prohibitions'),L('Sama','Same'),L('Sama','Same')]
  ]},
  sec:[{h:L('Nota','Notes'), li:[
    L('Tawaf wada\' bagi umrah: buku panduan Malaysia (mazhab Syafi\'i) mewajibkannya bagi yang meninggalkan Makkah sejauh 2 marhalah atau lebih; ada pandangan yang mengatakan sunat. Ikut nasihat mutawwif.','Farewell tawaf after Umrah: Malaysian (Shafi\'i) guidebooks make it obligatory for anyone leaving Makkah 2 marhalah or more; some views say it is Sunnah. Follow your mutawwif.'),
    L('Haji Tamattu\': umrah dahulu dalam musim haji, kemudian haji pada tahun yang sama — dikenakan dam.','Hajj Tamattu\': Umrah first in the Hajj season, then Hajj the same year — dam is due.')
  ]}]},
 {id:'dam', ic:'🐑', t:L('Jadual dam','Dam table'), s:L('Kesalahan & dendanya','Violations & penalties'),
  table:{cols:[L('Kesalahan','Violation'),L('Dam','Dam'),L('Pilihan / ganti','Options / substitute')], rows:[
   [L('Tidak berniat di miqat (dan tidak patah balik)','No intention at the miqat (and not going back)'),L('Tertib & taqdir','Tertib & taqdir'),L('Seekor kambing. Tidak mampu: puasa 10 hari (3 di Tanah Haram, 7 di tanah air).','A sheep. If unable: fast 10 days (3 there, 7 at home).')],
   [L('Pakaian berjahit / tutup kepala (lelaki); niqab / sarung tangan (wanita)','Stitched clothing / head covering (men); niqab / gloves (women)'),L('Takhyir & taqdir','Takhyir & taqdir'),L('Pilih: seekor kambing, ATAU sedekah 6 fakir miskin Tanah Haram (2 cupak seorang), ATAU puasa 3 hari.','Choose: a sheep, OR feed 6 poor people of the Haram (2 mud each), OR fast 3 days.')],
   [L('Memakai wangian / minyak rambut','Perfume / hair oil'),L('Takhyir & taqdir','Takhyir & taqdir'),L('Sama seperti di atas.','Same as above.')],
   [L('Memotong / mencabut 3 helai rambut atau lebih; memotong 3 kuku atau lebih','Cutting/removing 3+ hairs; cutting 3+ nails'),L('Takhyir & taqdir','Takhyir & taqdir'),L('Sama seperti di atas.','Same as above.')],
   [L('1 helai rambut / 1 kuku','1 hair / 1 nail'),L('—','—'),L('Sedekah 1 cupak (1 mud) makanan. 2 helai: 2 cupak.','Give 1 mud of food. 2 hairs: 2 mud.')],
   [L('Bercumbu dengan syahwat (tanpa jimak)','Foreplay with desire (without intercourse)'),L('Takhyir & taqdir','Takhyir & taqdir'),L('Kambing, ATAU 6 fakir miskin, ATAU puasa 3 hari.','A sheep, OR feed 6 poor, OR fast 3 days.')],
   [L('Bersetubuh sebelum tahallul','Intercourse before tahallul'),L('Tertib & ta\'dil','Tertib & ta\'dil'),L('Umrah rosak tetapi wajib disempurnakan, diqada segera, dan dam seekor unta (tidak mampu: lembu → 7 kambing → nilai unta dalam makanan → puasa).','The Umrah is spoilt but must be completed, made up promptly, and a camel is due (if unable: cow → 7 sheep → camel\'s value in food → fasting).')],
   [L('Memburu binatang darat / memotong pokok Tanah Haram','Hunting land game / cutting Haram trees'),L('Takhyir & ta\'dil','Takhyir & ta\'dil'),L('Binatang setara, ATAU nilainya dalam makanan, ATAU puasa mengikut nilai.','An equivalent animal, OR its value in food, OR fasting by value.')],
   [L('Akad nikah semasa ihram','Marriage contract in ihram'),L('Tiada dam','No dam'),L('Nikah tidak sah dan berdosa.','The marriage is invalid and sinful.')]
  ]},
  sec:[{h:L('Penting','Important'), li:[
    L('Taraffuh (pakaian, wangian, tutup kepala) kerana lupa atau jahil: tiada dosa, tiada dam — hentikan sebaik sedar.','Taraffuh (clothing, perfume, covering the head) out of forgetfulness or ignorance: no sin, no dam — stop as soon as you realise.'),
    L('Itlaf (rambut, kuku, memburu): tetap dam walaupun lupa atau jahil, tetapi tidak berdosa.','Itlaf (hair, nails, hunting): dam is still due even if forgetful or ignorant, but there is no sin.'),
    L('Sengaja tanpa keuzuran: berdosa + dam. Kerana keperluan (sakit, cuaca): tidak berdosa tetapi dam.','Deliberately without excuse: sinful + dam. Out of need (illness, weather): no sin but dam.'),
    L('Dam dibayar di Makkah (sembelihan & sedekah untuk fakir miskin Tanah Haram). Urus melalui mutawwif — elak orang tengah yang tidak dikenali.','Dam is paid in Makkah (slaughter & food for the poor of the Haram). Arrange via your mutawwif — avoid unknown middlemen.'),
    L('1 cupak ≈ 1 mud ≈ 600 g makanan asasi (contoh beras).','1 mud ≈ 600 g of staple food (e.g. rice).')
  ]}]},
 {id:'masalah', ic:'🛟', t:L('Masalah semasa ibadah','Problems during worship'), s:L('Ihram, tawaf, saie','Ihram, tawaf, sa\'i'), field:['ihram','tawaf','saie']},
 {id:'laluan', ic:'🗺️', t:L('Laluan tawaf & saie','Tawaf & sa\'i routes'), s:L('Rajah interaktif','Interactive diagram'), go:'map/kaabah'}
];

/* ---------- GLOSARI ---------- [istilah, arab, kategori, maksud, varian untuk padanan teks] */
const GLOSS_CATS = [
 {id:'umum', ic:'📘', t:L('Umum','General')},
 {id:'ihram', ic:'🤍', t:L('Ihram','Ihram')},
 {id:'tawaf', ic:'🕋', t:L('Tawaf','Tawaf')},
 {id:'saie', ic:'⛰️', t:L('Saie','Sa\'i')},
 {id:'dam', ic:'🐑', t:L('Dam','Dam')},
 {id:'madinah', ic:'🌙', t:L('Madinah','Madinah')}
];
const GLOSS = [
 // UMUM
 {k:'umrah', t:L('Umrah','Umrah'), ar:'عُمْرَة', c:'umum', d:L('Ziarah ke Kaabah dengan ihram, tawaf, saie dan bergunting. Wajib sekali seumur hidup bagi yang mampu (mazhab Syafi\'i).','Visiting the Kaabah with ihram, tawaf, sa\'i and trimming. Obligatory once in a lifetime for those able (Shafi\'i school).')},
 {k:'haji', t:L('Haji','Hajj'), ar:'حَجّ', c:'umum', d:L('Rukun Islam kelima, dalam musim haji dengan wukuf di Arafah pada 9 Zulhijjah.','The fifth pillar of Islam, in the Hajj season with standing at Arafah on 9 Dhul Hijjah.')},
 {k:'rukun', t:L('Rukun','Rukn (pillar)'), ar:'رُكْن', c:'umum', d:L('Perkara yang mesti dilakukan. Tertinggal = umrah tidak sah; tidak boleh diganti dengan dam.','An essential act. If missed the Umrah is invalid; dam cannot replace it.')},
 {k:'wajib', t:L('Wajib (umrah)','Wajib (obligation)'), ar:'وَاجِب', c:'umum', d:L('Mesti dilakukan. Tertinggal tidak membatalkan umrah tetapi dikenakan dam.','Required. Missing it does not invalidate the Umrah but dam is due.')},
 {k:'sunat', t:L('Sunat','Sunnah'), ar:'سُنَّة', c:'umum', d:L('Digalakkan: berpahala jika dibuat, tiada dosa atau dam jika ditinggalkan.','Recommended: rewarded if done, no sin or dam if left.')},
 {k:'tertib', t:L('Tertib','Tartib (order)'), ar:'تَرْتِيب', c:'umum', d:L('Rukun umrah dibuat mengikut susunan: niat, tawaf, saie, bergunting.','Doing the pillars in sequence: intention, tawaf, sa\'i, trimming.')},
 {k:'istitaah', t:L('Istita\'ah','Istita\'ah (ability)'), ar:'اِسْتِطَاعَة', c:'umum', d:L('Kemampuan: belanja, kesihatan dan keselamatan perjalanan.','Ability: funds, health and a safe journey.'), v:['istita\'ah','istitaah']},
 {k:'mahram', t:L('Mahram','Mahram'), ar:'مَحْرَم', c:'umum', d:L('Lelaki yang haram berkahwin dengan seorang wanita selama-lamanya — bapa, anak, adik-beradik lelaki, bapa saudara dan lain-lain.','A man a woman can never marry — father, son, brother, uncle and so on.')},
 {k:'mutawwif', t:L('Mutawwif','Mutawwif (guide)'), ar:'مُطَوِّف', c:'umum', d:L('Pembimbing ibadah yang mengiringi jemaah.','The religious guide accompanying the group.')},
 {k:'taqlid', t:L('Taqlid','Taqlid'), ar:'تَقْلِيد', c:'umum', d:L('Mengikut pandangan mazhab lain dalam sesuatu masalah, biasanya kerana keperluan.','Following another school\'s view on an issue, usually out of need.'), v:['taqlid','bertaqlid']},
 {k:'hadas', t:L('Hadas','Hadath (impurity)'), ar:'حَدَث', c:'umum', d:L('Keadaan tidak suci: kecil (perlu wuduk) atau besar (perlu mandi wajib).','State of impurity: minor (needs wudu) or major (needs the ritual bath).')},
 {k:'haid', t:L('Haid','Menstruation (haid)'), ar:'حَيْض', c:'umum', d:L('Darah kitaran bulanan. Tidak boleh solat, tawaf atau duduk dalam masjid sehingga suci.','Monthly bleeding. No prayer, tawaf or staying in the mosque until pure.'), v:['haid']},
 {k:'nifas', t:L('Nifas','Nifas'), ar:'نِفَاس', c:'umum', d:L('Darah selepas bersalin; hukumnya seperti haid.','Post-natal bleeding; same ruling as menses.')},
 {k:'istihadah', t:L('Istihadah','Istihadah'), ar:'اِسْتِحَاضَة', c:'umum', d:L('Darah penyakit di luar kebiasaan haid. Boleh solat dan tawaf dengan menjaga kebersihan dan berwuduk bagi setiap ibadah fardu.','Irregular non-menstrual bleeding. Prayer and tawaf are allowed with hygiene and a fresh wudu for each fard act.')},
 {k:'musafir', t:L('Musafir','Traveller (musafir)'), ar:'مُسَافِر', c:'umum', d:L('Orang dalam perjalanan sekurang-kurangnya 2 marhalah (~81 km); boleh jamak dan qasar.','Someone travelling at least 2 marhalah (~81 km); may combine and shorten prayers.')},
 {k:'jamak', t:L('Jamak','Jama\' (combining)'), ar:'جَمْع', c:'umum', d:L('Menghimpun dua solat dalam satu waktu: Zuhur + Asar, atau Maghrib + Isyak.','Combining two prayers in one time: Dhuhr + Asr, or Maghrib + Isha.'), v:['jamak']},
 {k:'qasar', t:L('Qasar','Qasr (shortening)'), ar:'قَصْر', c:'umum', d:L('Memendekkan solat 4 rakaat kepada 2 rakaat semasa musafir.','Shortening 4-rakaat prayers to 2 while travelling.'), v:['qasar']},
 {k:'manasik', t:L('Manasik','Manasik (rites)'), ar:'مَنَاسِك', c:'umum', d:L('Tatacara ibadah haji dan umrah. "Kursus manasik" = kursus persediaan.','The rites of Hajj and Umrah. A "manasik course" is the preparation class.')},
 // IHRAM
 {k:'ihram', t:L('Ihram','Ihram'), ar:'إِحْرَام', c:'ihram', d:L('Niat memulakan umrah; selepas itu pantang larang berkuat kuasa. Juga merujuk kepada pakaian ihram.','The intention that starts the Umrah, after which prohibitions apply. Also the ihram garments.'), v:['ihram','berihram']},
 {k:'miqat', t:L('Miqat','Miqat'), ar:'مِيقَات', c:'ihram', d:L('Sempadan tempat wajib berniat ihram. Jemaah Malaysia: Qarnul Manazil (dalam pesawat) atau Bir Ali (dari Madinah).','The boundary where ihram must be made. Malaysians: Qarn al-Manazil (on the plane) or Bir Ali (from Madinah).'), v:['miqat','miqot']},
 {k:'qarnul-manazil', t:L('Qarnul Manazil','Qarn al-Manazil'), ar:'قَرْنُ الْمَنَازِل', c:'ihram', d:L('Miqat bagi yang datang dari arah Najd dan Taif. Penerbangan KL–Jeddah melintasinya — niat sebelum melintas.','The miqat for those coming via Najd and Taif. KL–Jeddah flights cross it — make the intention before.'), v:['qarnul manazil','qarn al-manazil']},
 {k:'bir-ali', t:L('Bir Ali (Zulhulaifah)','Bir Ali (Dhul Hulaifah)'), ar:'ذُو الْحُلَيْفَة', c:'ihram', d:L('Miqat bagi yang datang dari Madinah, kira-kira 10 km dari Masjid Nabawi.','The miqat for those coming from Madinah, about 10 km from the Prophet\'s Mosque.'), v:['bir ali','zulhulaifah','dhul hulaifah']},
 {k:'tanim', t:L('Tan\'im','Tan\'im'), ar:'التَّنْعِيم', c:'ihram', d:L('Tanah Halal terdekat (~7.5 km) dengan Masjid Aisyah — untuk berniat umrah kedua dari Makkah.','The nearest halal land (~7.5 km), with Aisha mosque — for a second Umrah from Makkah.'), v:['tan\'im','tanim']},
 {k:'jiranah', t:L('Ji\'ranah','Ji\'ranah'), ar:'الْجِعْرَانَة', c:'ihram', d:L('Tanah Halal kira-kira 22 km dari Makkah; Rasulullah ﷺ pernah berihram dari sini.','Halal land about 22 km from Makkah; the Prophet ﷺ once entered ihram here.'), v:['ji\'ranah','jiranah']},
 {k:'talbiah', t:L('Talbiah','Talbiyah'), ar:'تَلْبِيَة', c:'ihram', d:L('"Labbaikallahumma labbaik…" — dibaca selepas niat ihram hingga mula tawaf.','"Labbaykallahumma labbayk…" — recited from the intention until tawaf begins.'), v:['talbiah','talbiyah']},
 {k:'isytirat', t:L('Isytirat (niat bersyarat)','Ishtirat (conditional intention)'), ar:'اِشْتِرَاط', c:'ihram', d:L('Niat dengan syarat: jika terhalang (sakit, haid berpanjangan), boleh bertahallul tanpa dam.','A conditional intention: if prevented (illness, prolonged menses), you may exit ihram without dam.'), v:['isytirat','niat bersyarat']},
 {k:'tanah-haram', t:L('Tanah Haram','The Haram'), ar:'الْحَرَم', c:'ihram', d:L('Kawasan suci sekitar Makkah (dan Madinah). Dilarang memburu dan memotong pokok.','The sacred zone around Makkah (and Madinah). Hunting and cutting trees are forbidden.'), v:['tanah haram']},
 {k:'tanah-halal', t:L('Tanah Halal','Al-Hill'), ar:'الْحِلّ', c:'ihram', d:L('Kawasan di luar Tanah Haram — tempat berniat bagi yang sudah berada di Makkah.','Land outside the Haram — where those already in Makkah make ihram.'), v:['tanah halal']},
 {k:'tahallul', t:L('Tahallul','Tahallul'), ar:'تَحَلُّل', c:'ihram', d:L('Keluar daripada ihram dengan bercukur atau bergunting — pantang larang tamat.','Leaving ihram by shaving or trimming — prohibitions end.'), v:['tahallul','bertahallul']},
 {k:'halq', t:L('Halq (bercukur)','Halq (shaving)'), ar:'حَلْق', c:'ihram', d:L('Mencukur seluruh rambut kepala — afdal bagi lelaki.','Shaving the whole head — better for men.')},
 {k:'taqsir', t:L('Taqsir (bergunting)','Taqsir (trimming)'), ar:'تَقْصِير', c:'ihram', d:L('Menggunting sebahagian rambut, sekurang-kurangnya 3 helai. Wanita taqsir sahaja.','Trimming part of the hair, at least 3 strands. Women only trim.')},
 {k:'ihsar', t:L('Ihsar','Ihsar (being prevented)'), ar:'إِحْصَار', c:'ihram', d:L('Terhalang daripada menyempurnakan umrah; bertahallul dengan menyembelih dan bergunting.','Being prevented from completing the Umrah; exit ihram by slaughter and trimming.'), v:['ihsar']},
 {k:'rafath', t:L('Rafath, fusuq, jidal','Rafath, fusuq, jidal'), ar:'رَفَث، فُسُوق، جِدَال', c:'ihram', d:L('Kata-kata lucah, maksiat, dan bertengkar — ditegah semasa ihram (al-Baqarah 2:197).','Obscene talk, sin and quarrelling — forbidden in ihram (al-Baqarah 2:197).'), v:['rafath','fusuq','jidal']},
 // TAWAF
 {k:'tawaf', t:L('Tawaf','Tawaf'), ar:'طَوَاف', c:'tawaf', d:L('Mengelilingi Kaabah 7 pusingan, lawan arah jam, bermula dan berakhir di Hajar Aswad.','Circling the Kaabah 7 times anticlockwise, starting and ending at the Black Stone.')},
 {k:'mataf', t:L('Mataf','Mataf'), ar:'مَطَاف', c:'tawaf', d:L('Dataran tawaf sekeliling Kaabah, termasuk tingkat atas dan bumbung.','The tawaf area around the Kaabah, including upper floors and roof.'), v:['mataf']},
 {k:'syaut', t:L('Syaut','Shawt'), ar:'شَوْط', c:'tawaf', d:L('Satu pusingan tawaf, atau satu perjalanan saie.','One round of tawaf, or one leg of sa\'i.'), v:['syaut','asywat']},
 {k:'kaabah', t:L('Kaabah','Kaabah'), ar:'الْكَعْبَة', c:'tawaf', d:L('Baitullah — kiblat umat Islam, dibina semula oleh Nabi Ibrahim dan Ismail AS.','The House of Allah — the qiblah, rebuilt by Prophets Ibrahim and Ismail.')},
 {k:'kiswah', t:L('Kiswah','Kiswah'), ar:'كِسْوَة', c:'tawaf', d:L('Kain hitam bersulam emas yang menutup Kaabah, diganti setiap tahun.','The gold-embroidered black cloth covering the Kaabah, replaced every year.'), v:['kiswah']},
 {k:'hajar-aswad', t:L('Hajar Aswad','Black Stone'), ar:'الْحَجَرُ الْأَسْوَد', c:'tawaf', d:L('Batu hitam di sudut timur Kaabah. Tawaf bermula dan berakhir sejajar dengannya.','The black stone at the Kaabah\'s east corner. Tawaf starts and ends in line with it.'), v:['hajar aswad','hajarul aswad','black stone']},
 {k:'rukun-yamani', t:L('Rukun Yamani','Yemeni Corner'), ar:'الرُّكْنُ الْيَمَانِي', c:'tawaf', d:L('Sudut selatan Kaabah. Sunat disentuh tanpa dikucup; baca "Rabbana atina…" hingga Hajar Aswad.','The Kaabah\'s south corner. Touch without kissing; recite "Rabbana atina…" until the Black Stone.'), v:['rukun yamani','yemeni corner']},
 {k:'rukun-iraqi', t:L('Rukun Iraqi','Iraqi Corner'), ar:'الرُّكْنُ الْعِرَاقِي', c:'tawaf', d:L('Sudut utara Kaabah.','The Kaabah\'s north corner.'), v:['rukun iraqi']},
 {k:'rukun-syami', t:L('Rukun Syami','Syrian Corner'), ar:'الرُّكْنُ الشَّامِي', c:'tawaf', d:L('Sudut barat Kaabah.','The Kaabah\'s west corner.'), v:['rukun syami']},
 {k:'hijr-ismail', t:L('Hijr Ismail','Hijr Ismail'), ar:'حِجْر إِسْمَاعِيل', c:'tawaf', d:L('Kawasan separa bulat di sisi Kaabah — sebahagian Kaabah. Tawaf mesti di luarnya.','The semicircular area beside the Kaabah — part of it. Tawaf must go outside it.'), v:['hijr ismail']},
 {k:'mizab', t:L('Mizab','Mizab (spout)'), ar:'مِيزَاب', c:'tawaf', d:L('Pancuran emas di bumbung Kaabah, menghala ke Hijr Ismail.','The golden rain spout on the Kaabah roof, over Hijr Ismail.'), v:['mizab']},
 {k:'syazarwan', t:L('Syazarwan','Shadharwan'), ar:'شَاذَرْوَان', c:'tawaf', d:L('Binaan tapak condong di kaki dinding Kaabah — sebahagian Kaabah. Jangan dipijak semasa tawaf.','The sloping base along the Kaabah walls — part of it. Do not walk on it in tawaf.'), v:['syazarwan','shadharwan']},
 {k:'multazam', t:L('Multazam','Multazam'), ar:'الْمُلْتَزَم', c:'tawaf', d:L('Dinding antara Hajar Aswad dan pintu Kaabah — tempat mustajab doa.','The wall between the Black Stone and the Kaabah door — a place where dua is answered.'), v:['multazam']},
 {k:'maqam-ibrahim', t:L('Maqam Ibrahim','Maqam Ibrahim'), ar:'مَقَامُ إِبْرَاهِيم', c:'tawaf', d:L('Batu tempat Nabi Ibrahim AS berdiri ketika membina Kaabah. Solat sunat tawaf di belakangnya jika tidak sesak.','The stone Prophet Ibrahim stood on while building the Kaabah. Pray the tawaf Sunnah behind it if not crowded.'), v:['maqam ibrahim']},
 {k:'istilam', t:L('Istilam','Istilam'), ar:'اِسْتِلَام', c:'tawaf', d:L('Menyentuh atau mengisyaratkan tangan ke Hajar Aswad sambil bertakbir, setiap pusingan.','Touching or gesturing to the Black Stone with takbir, every round.'), v:['istilam']},
 {k:'idtiba', t:L('Idtiba\'','Idtiba\''), ar:'اِضْطِبَاع', c:'tawaf', d:L('Membuka bahu kanan: kain ihram di bawah ketiak kanan, hujungnya di atas bahu kiri. Lelaki sahaja, semasa tawaf umrah.','Baring the right shoulder: the ihram under the right armpit, its end over the left shoulder. Men only, during the Umrah tawaf.'), v:['idtiba\'','idtiba','idhtiba']},
 {k:'ramal', t:L('Ramal','Ramal'), ar:'رَمَل', c:'tawaf', d:L('Berjalan cepat dengan langkah pendek pada 3 pusingan pertama tawaf. Lelaki sahaja; tinggalkan jika sesak.','Brisk walking with short steps in the first 3 rounds. Men only; skip it if crowded.'), v:['ramal']},
 {k:'tawaf-wada', t:L('Tawaf wada\'','Farewell tawaf'), ar:'طَوَافُ الْوَدَاع', c:'tawaf', d:L('Tawaf selamat tinggal sebelum meninggalkan Makkah, dengan pakaian biasa. Wanita haid dikecualikan.','The farewell tawaf before leaving Makkah, in normal clothes. Menstruating women are exempt.'), v:['tawaf wada\'','wada\'']},
 {k:'tawaf-sunat', t:L('Tawaf sunat','Voluntary tawaf'), ar:'طَوَافُ التَّطَوُّع', c:'tawaf', d:L('Tawaf 7 pusingan bila-bila masa, tanpa ihram dan tanpa saie.','A 7-round tawaf at any time, without ihram or sa\'i.'), v:['tawaf sunat']},
 {k:'zamzam', t:L('Zamzam','Zamzam'), ar:'زَمْزَم', c:'tawaf', d:L('Air dari telaga yang dipancarkan untuk Hajar dan Ismail AS. Minum menghadap kiblat dalam 3 teguk.','Water from the well that sprang for Hajar and Ismail. Drink facing the qiblah in 3 sips.'), v:['zamzam']},
 // SAIE
 {k:'saie', t:L('Saie','Sa\'i'), ar:'سَعْي', c:'saie', d:L('Berjalan 7 kali antara Safa dan Marwah selepas tawaf — mengenang Hajar mencari air.','Walking 7 times between Safa and Marwah after tawaf — recalling Hajar\'s search for water.'), v:['saie','sa\'i','sai']},
 {k:'safa', t:L('Safa','Safa'), ar:'الصَّفَا', c:'saie', d:L('Bukit tempat saie bermula.','The hill where sa\'i begins.')},
 {k:'marwah', t:L('Marwah','Marwah'), ar:'الْمَرْوَة', c:'saie', d:L('Bukit tempat saie berakhir (perjalanan ke-7).','The hill where sa\'i ends (the 7th leg).')},
 {k:'masa', t:L('Mas\'a','Mas\'a'), ar:'الْمَسْعَى', c:'saie', d:L('Laluan saie berbumbung antara Safa dan Marwah (~450 m), beberapa tingkat.','The covered sa\'i gallery between Safa and Marwah (~450 m), on several floors.'), v:['mas\'a']},
 {k:'lampu-hijau', t:L('Lampu hijau (Milain akhdarain)','Green lights (Milayn akhdarayn)'), ar:'الْمِيلَانِ الْأَخْضَرَان', c:'saie', d:L('Dua penanda hijau (~99 m) dalam laluan saie. Lelaki berlari-lari anak di antaranya.','Two green markers (~99 m apart) in the sa\'i gallery. Men jog between them.'), v:['lampu hijau','green lights']},
 // DAM
 {k:'dam', t:L('Dam','Dam'), ar:'دَم', c:'dam', d:L('Denda (sembelihan, sedekah makanan atau puasa) kerana meninggalkan wajib atau melanggar pantang larang ihram.','A penalty (slaughter, food or fasting) for missing an obligation or breaking an ihram prohibition.'), v:['dam']},
 {k:'dam-tertib', t:L('Dam tertib','Dam tartib'), ar:'دَمُ التَّرْتِيب', c:'dam', d:L('Mesti ikut urutan: sembelih dahulu; hanya jika tidak mampu, beralih kepada gantinya.','Must follow the order: slaughter first; only if unable, move to the substitute.')},
 {k:'dam-takhyir', t:L('Dam takhyir','Dam takhyir'), ar:'دَمُ التَّخْيِير', c:'dam', d:L('Boleh memilih mana-mana satu pilihan yang ditetapkan.','You may choose any one of the set options.'), v:['takhyir']},
 {k:'dam-taqdir', t:L('Dam taqdir','Dam taqdir'), ar:'دَمُ التَّقْدِير', c:'dam', d:L('Kadar gantinya telah ditetapkan syarak — contoh puasa 3 hari atau 10 hari.','The substitute is fixed by the Shariah — e.g. fasting 3 or 10 days.'), v:['taqdir']},
 {k:'dam-tadil', t:L('Dam ta\'dil','Dam ta\'dil'), ar:'دَمُ التَّعْدِيل', c:'dam', d:L('Gantinya dinilai mengikut harga — contoh nilai seekor unta ditukar kepada makanan.','The substitute is valued by price — e.g. a camel\'s value converted to food.'), v:['ta\'dil']},
 {k:'fidyah', t:L('Fidyah','Fidyah'), ar:'فِدْيَة', c:'dam', d:L('Tebusan atau denda yang dibayar kerana sesuatu kesalahan atau keuzuran.','A ransom or compensation paid for a violation or an excuse.'), v:['fidyah']},
 {k:'mud', t:L('Mud (cupak)','Mud'), ar:'مُدّ', c:'dam', d:L('Sukatan makanan, kira-kira 600 g beras. 4 cupak = 1 gantang.','A measure of food, about 600 g of rice. 4 mud = 1 sa\'.'), v:['cupak']},
 {k:'itlaf', t:L('Itlaf','Itlaf'), ar:'إِتْلَاف', c:'dam', d:L('Pelanggaran yang "merosakkan" (rambut, kuku, memburu) — tetap dam walaupun lupa atau jahil.','"Destructive" violations (hair, nails, hunting) — dam is due even if forgetful or ignorant.'), v:['itlaf']},
 {k:'taraffuh', t:L('Taraffuh','Taraffuh'), ar:'تَرَفُّه', c:'dam', d:L('Pelanggaran bersifat keselesaan (wangian, pakaian, tutup kepala) — tiada dam jika lupa atau jahil.','"Comfort" violations (perfume, clothing, head cover) — no dam if forgetful or ignorant.'), v:['taraffuh']},
 // MADINAH
 {k:'raudhah', t:L('Raudhah','Rawdah'), ar:'الرَّوْضَة', c:'madinah', d:L('Kawasan antara rumah dan mimbar Nabi ﷺ — "taman dari taman-taman syurga". Perlu permit Nusuk.','The area between the Prophet\'s ﷺ house and minbar — "a garden of Paradise". Needs a Nusuk permit.'), v:['raudhah','rawdah']},
 {k:'nabawi', t:L('Masjid Nabawi','Prophet\'s Mosque'), ar:'الْمَسْجِدُ النَّبَوِي', c:'madinah', d:L('Masjid Rasulullah ﷺ di Madinah. Solat di sini lebih baik daripada 1,000 solat di masjid lain kecuali Masjidil Haram.','The Prophet\'s ﷺ mosque in Madinah. A prayer here is better than 1,000 elsewhere except Masjid al-Haram.'), v:['masjid nabawi']},
 {k:'baqi', t:L('Baqi\'','Al-Baqi\''), ar:'الْبَقِيع', c:'madinah', d:L('Perkuburan di sebelah timur Masjid Nabawi — ramai sahabat dan ahli keluarga Nabi ﷺ dimakamkan di sini.','The cemetery east of the Prophet\'s Mosque — many Companions and family of the Prophet ﷺ rest here.'), v:['baqi\'']},
 {k:'nusuk', t:L('Nusuk','Nusuk'), ar:'نُسُك', c:'madinah', d:L('App rasmi Arab Saudi untuk permit umrah dan Raudhah. Dari segi bahasa: ibadah.','Saudi Arabia\'s official app for Umrah and Rawdah permits. Linguistically: worship.'), v:['nusuk']},
 {k:'ziarah', t:L('Ziarah','Ziyarah'), ar:'زِيَارَة', c:'madinah', d:L('Lawatan ke tempat bersejarah. Bukan rukun atau wajib umrah.','Visiting historic places. Not a pillar or obligation of Umrah.')}
];

/* ---------- CARA PAKAI IHRAM (lelaki, 8 langkah bergambar) & PAKAIAN IHRAM WANITA ---------- */
const IHRAM_WEAR = [
 {f:'ihram-1.jpg', c:L('Lilitkan kain pertama (izar) di pinggang — tutup dari pusat hingga bawah lutut.','Wrap the first cloth (izar) around your waist — covering from the navel to below the knees.')},
 {f:'ihram-2.jpg', c:L('Pegang kedua-dua hujung, tarik ketat dan lipat ke dalam.','Hold both ends, pull tight and fold them in.')},
 {f:'ihram-3.jpg', c:L('Gulung bahagian atas beberapa kali supaya kukuh. Tali pinggang atau beg pinggang dibenarkan.','Roll the top a few times so it holds. A belt or waist pouch is allowed.')},
 {f:'ihram-4.jpg', c:L('Bentangkan kain kedua (rida\') di belakang badan.','Spread the second cloth (rida\') behind your back.')},
 {f:'ihram-5.jpg', c:L('Selimutkan ke bahu kiri dan bawa ke hadapan badan.','Drape it over the left shoulder and bring it across the front.')},
 {f:'ihram-6.jpg', c:L('Untuk tawaf: lalukan kain di bawah ketiak kanan.','For tawaf: pass the cloth under the right armpit.')},
 {f:'ihram-7.jpg', c:L('Selitkan hujung kain di bahu kiri. Jangan diikat simpul atau dipin.','Tuck the end in at the left shoulder. Do not knot or pin it.')},
 {f:'ihram-8.jpg', c:L('Siap untuk tawaf — bahu kanan terbuka (idtiba\'). Di luar tawaf, tutup kedua-dua bahu.','Ready for tawaf — right shoulder bare (idtiba\'). Outside tawaf, cover both shoulders.')}
];
const IHRAM_WEAR_NOTE = [
 L('2 helai kain putih yang bersih dan tidak berjahit. Tiada baju, seluar atau seluar dalam.','2 clean, unstitched white cloths. No shirt, trousers or underwear.'),
 L('Selipar yang menampakkan tumit dan jari kaki.','Sandals that leave the heels and toes uncovered.'),
 L('Kepala tidak ditutup (kopiah, serban atau kain).','The head stays uncovered (no cap, turban or cloth).')
];
const IHRAM_WOMEN = [
 L('Pakaian biasa yang menutup aurat kecuali muka dan tapak tangan — tidak semestinya putih.','Ordinary clothes covering the whole body except the face and palms — not necessarily white.'),
 L('Tidak memakai niqab/purdah dan sarung tangan.','No niqab and no gloves.'),
 L('Tudung beralas dagu, tidak menutup dahi atau muka. Pakai anak tudung supaya rambut tidak terdedah atau gugur.','A scarf secured under the chin, not covering the forehead or face. Wear an under-scarf so hair is not exposed or shed.'),
 L('Stokin dan kasut biasa dibenarkan.','Socks and normal shoes are allowed.')
];
