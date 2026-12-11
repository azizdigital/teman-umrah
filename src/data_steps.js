/* ===== PANDUAN LANGKAH DEMI LANGKAH =====
   tag: rukun | wajib | sunat | info
*/
const STEPS = [
 {id:'s1', icon:'🚿', tag:'sunat', t:L('Bersiap sebelum ihram','Preparing for ihram'),
  sum:L('Bersihkan diri, pakai ihram, solat sunat ihram — sebelum sampai miqat.','Clean yourself, wear ihram and pray the Sunnah prayer — before the miqat.'),
  doa:['niat-mandi','niat-solat-ihram'],
  blocks:[
   {h:L('Apa nak buat','What to do'), li:[
     L('Potong kuku, cukur bulu ketiak & ari-ari, kemaskan misai/rambut.','Trim nails, remove underarm and pubic hair, tidy moustache/hair.'),
     L('Mandi sunat ihram (wanita haid juga sunat mandi).','Take the Sunnah bath of ihram (menstruating women too).'),
     L('Lelaki: sapu wangian pada BADAN sahaja — bukan pada kain ihram.','Men: apply fragrance to the BODY only — not to the ihram cloth.'),
     L('Lelaki: 2 helai kain putih tidak berjahit + selipar yang menampakkan tumit dan jari. Wanita: pakaian menutup aurat kecuali muka & tapak tangan; tudung beralas dagu, tidak menutup dahi.','Men: two white unstitched sheets + sandals showing heels and toes. Women: clothes covering all but face and palms; scarf with chin cover, not covering the forehead.'),
     L('Solat sunat ihram 2 rakaat (bukan pada waktu tahrim).','Pray 2 rakaat Sunnah of ihram (not in prohibited times).')
   ]},
   {h:L('Bila & di mana','When & where'), li:[
     L('Terbang terus KL → Jeddah: bersiap di rumah/KLIA — sukar mandi & tukar pakaian dalam pesawat. Jeddah BUKAN miqat.','Direct KL → Jeddah: get ready at home/KLIA — hard to change on the plane. Jeddah is NOT a miqat.'),
     L('Dari Madinah: pakai ihram di hotel sebelum bas bertolak. Bir Ali selalunya sangat sesak.','From Madinah: wear ihram at the hotel before the bus leaves. Bir Ali is often very crowded.')
   ]}
  ],
  tips:[
   L('Lelaki: sapu Vaseline TANPA wangian di celah peha sebelum berihram untuk elak melecet.','Men: apply fragrance-free Vaseline to inner thighs before ihram to prevent chafing.'),
   L('Wanita: pakai anak tudung sepanjang ihram — elak menggaru atau menyikat kuat hingga rambut tercabut (boleh dikenakan dam). Rambut yang gugur sendiri tiada dam.','Women: wear an under-scarf throughout ihram — avoid scratching or combing hard enough to pull hair out (may incur dam). Hair that falls out by itself incurs no dam.'),
   L('Bawa kain ihram dalam hand carry, bukan bagasi check-in.','Keep your ihram in hand carry, not checked luggage.')
  ]},

 {id:'s2', icon:'🤍', tag:'rukun', t:L('Niat ihram di miqat','Intention of ihram at the miqat'),
  sum:L('Rukun pertama. Mulai saat ini pantang larang ihram berkuat kuasa.','The first pillar. From now on the ihram prohibitions apply.'),
  doa:['niat-umrah','niat-bersyarat','talbiah'],
  blocks:[
   {h:L('Miqat untuk jemaah Malaysia','Miqat for Malaysian pilgrims'), li:[
     L('KL → Jeddah: dalam pesawat sebelum melintasi Qarnul Manazil (krew/mutawwif akan umumkan ~1 jam sebelum mendarat).','KL → Jeddah: on board before crossing Qarn al-Manazil (crew/mutawwif announce ~1 hour before landing).'),
     L('Madinah → Makkah: Masjid Zulhulaifah (Bir Ali).','Madinah → Makkah: Dhul Hulaifah mosque (Bir Ali).'),
     L('Dari Taif: Qarnul Manazil (Masjid al-Sail al-Kabir).','From Taif: Qarn al-Manazil (al-Sail al-Kabir mosque).'),
     L('Sudah di Makkah (umrah kedua): keluar ke Tanah Halal — Tan\'im (Masjid Aisyah, ~7.5 km) atau Ji\'ranah (~22 km).','Already in Makkah (2nd Umrah): go out to the halal land — Tan\'im (Aisha mosque, ~7.5 km) or Ji\'ranah (~22 km).')
   ]},
   {h:L('Ingat','Remember'), li:[
     L('Berniat di miqat atau SEBELUMNYA. Terlepas miqat tanpa niat = wajib dam (atau patah balik ke miqat).','Intend at or BEFORE the miqat. Passing it without intention = dam (or go back to the miqat).'),
     L('Wanita haid TETAP berniat ihram.','Menstruating women STILL make the intention.'),
     L('Selepas niat: banyakkan talbiah hingga mula tawaf.','After intention: recite talbiyah often until you start tawaf.')
   ]}
  ],
  tips:[
   L('Wanita yang bimbang haid: guna niat bersyarat walaupun sudah makan pil tahan haid.','Women worried about menses: use the conditional intention even if on period-delay pills.'),
   L('Di Tan\'im, sebahagian parkir bas masih dalam Tanah Haram — pastikan anda di sebelah Tanah Halal (lihat papan tanda) sebelum berniat.','At Tan\'im, part of the bus parking is still inside the Haram — make sure you are on the halal side (see signs).')
  ]},

 {id:'s3', icon:'🚌', tag:'wajib', t:L('Perjalanan ke Makkah dalam ihram','Travelling to Makkah in ihram'),
  sum:L('Jaga pantang larang. Banyakkan talbiah, zikir dan selawat.','Observe the prohibitions. Recite talbiyah, dhikr and salawat.'),
  doa:['talbiah','masuk-tanah-haram'],
  blocks:[
   {h:L('Yang perlu dijaga','Keep in mind'), li:[
     L('Lihat senarai penuh di "Pantang larang ihram" (bawah).','See the full list under "Ihram prohibitions" below.'),
     L('Elak bertengkar & bercakap sia-sia — ini juga larangan ihram.','Avoid quarrelling and idle talk — also an ihram prohibition.'),
     L('Lelaki: jaga aurat semasa duduk/naik tangga; jangan tutup kepala (payung dibenarkan).','Men: guard your awrah when sitting or climbing; do not cover the head (umbrellas allowed).')
   ]}
  ],
  tips:[
   L('Sampai hotel awal pagi, bilik mungkin belum siap. Ramai buat umrah dulu — simpan barang berharga dalam beg kecil yang dibawa.','If you arrive early, rooms may not be ready. Many perform Umrah first — keep valuables in a small bag on you.')
  ]},

 {id:'s4', icon:'🚪', tag:'info', t:L('Masuk Masjidil Haram','Entering Masjid al-Haram'),
  sum:L('Pastikan permit umrah Nusuk, ambil wuduk, masuk kaki kanan.','Have your Nusuk Umrah permit, take wudu, enter right foot first.'),
  doa:['masuk-masjid','lihat-kaabah'],
  blocks:[
   {h:L('Langkah','Steps'), li:[
     L('Permit umrah dalam app Nusuk WAJIB (simpan QR) — biasanya diurus agensi.','The Nusuk Umrah permit is MANDATORY (keep the QR) — usually arranged by your agency.'),
     L('Ambil wuduk. Tetapkan TITIK JUMPA dengan kumpulan (nombor pintu/tiang).','Take wudu. Agree a MEETING POINT with your group (gate/pillar number).'),
     L('Masuk dengan kaki kanan dan baca doa masuk masjid.','Enter right foot first and recite the entry dua.'),
     L('Bila nampak Kaabah: berhenti, angkat tangan, berdoa hajat terbaik.','On seeing the Kaabah: stop, raise hands, make your best dua.'),
     L('Lelaki: idtiba\' (dedahkan bahu kanan) — untuk tawaf yang diikuti saie sahaja.','Men: idtiba\' (uncover the right shoulder) — only for the tawaf followed by sa\'i.')
   ]}
  ],
  tips:[
   L('Semak kepadatan mataf dalam app Nusuk sebelum keluar hotel.','Check mataf crowd levels in the Nusuk app before leaving.'),
   L('Ambil gambar nombor pintu tempat anda masuk.','Photograph the gate number you enter from.'),
   L('Dataran mataf biasanya dikhaskan untuk yang berihram; berpakaian biasa diarahkan ke tingkat atas.','The mataf courtyard is usually reserved for those in ihram; others are directed upstairs.')
  ]},

 {id:'s5', icon:'🕋', tag:'rukun', t:L('Tawaf umrah (7 pusingan)','Tawaf of Umrah (7 rounds)'),
  sum:L('Rukun kedua. Bermula & berakhir di garisan Hajar Aswad, Kaabah di sebelah kiri.','The second pillar. Start and end at the Black Stone line, Kaabah on your left.'),
  doa:['niat-tawaf','istilam','rukun-yamani'], tool:'tawaf',
  blocks:[
   {h:L('Syarat sah','Conditions'), li:[
     L('Suci daripada hadas besar & kecil (berwuduk) dan najis.','Free from major/minor impurity (in wudu) and filth.'),
     L('Tutup aurat seperti dalam solat.','Cover the awrah as in prayer.'),
     L('Mula di sudut Hajar Aswad (ada lampu hijau di dinding sebagai penanda).','Start at the Black Stone corner (a green light on the wall marks it).'),
     L('Kaabah sentiasa di sebelah KIRI. Jika ditolak sehingga bahu terpesong, betulkan segera.','Kaabah always on your LEFT. If pushed off-line, correct immediately.'),
     L('Di LUAR Hijr Ismail dan Syazarwan; jangan sentuh dinding/kiswah semasa tawaf.','OUTSIDE Hijr Ismail and the Shadharwan; do not touch the wall/kiswah during tawaf.'),
     L('Cukup 7 pusingan DENGAN YAKIN. Ragu antara 6 atau 7? Ambil yang kecil (6) dan tambah satu.','Complete 7 rounds WITH CERTAINTY. Unsure 6 or 7? Take the lower (6) and add one.')
   ]},
   {h:L('Sunat','Sunnah'), li:[
     L('Lelaki: ramal (langkah cepat) pada 3 pusingan pertama jika tidak sesak.','Men: ramal (brisk pace) in the first 3 rounds if not crowded.'),
     L('Istilam Hajar Aswad setiap pusingan (isyarat + "Bismillahi wallahu akbar").','Istilam at the Black Stone each round (gesture + "Bismillahi wallahu akbar").'),
     L('Sentuh Rukun Yamani jika mampu (tanpa kucup) — jika tidak, teruskan sahaja.','Touch the Yemeni Corner if possible (no kissing) — otherwise just continue.'),
     L('Berdoa, berzikir, membaca Quran — dalam bahasa apa pun.','Make dua, dhikr, recite Quran — in any language.')
   ]}
  ],
  tips:[
   L('⚠️ Khilaf: pendapat muktamad mazhab Syafie — bersentuh kulit dengan bukan mahram membatalkan wuduk. Ketika sesak tawaf, buku panduan tempatan membenarkan berpegang kepada pendapat tidak batal jika tanpa sengaja dan tanpa syahwat. Rujuk ustaz/mutawwif.','⚠️ Differing views: the relied-upon Shafi\'i position is that skin contact with a non-mahram breaks wudu. In crowded tawaf, local guidebooks allow following the view that it does not, if unintentional and without desire. Ask your ustaz/mutawwif.'),
   L('Jika berpisah dan berjalan semata-mata untuk mencari kumpulan, pusingan itu sahaja batal — sambung semula.','If separated and walking only to find your group, only that round is void — resume.'),
   L('Penat? Boleh berhenti dan sambung dari tempat berhenti (afdal dari Hajar Aswad).','Tired? You may stop and resume from where you stopped (better from the Black Stone).'),
   L('Jangan ambil gambar/video semasa tawaf — fokus pada doa.','Do not take photos/videos during tawaf — focus on dua.')
  ]},

 {id:'s6', icon:'🤲', tag:'sunat', t:L('Selepas tawaf: solat, Multazam, zamzam','After tawaf: prayer, Multazam, Zamzam'),
  sum:L('Solat sunat tawaf 2 rakaat, berdoa di Multazam, minum air zamzam.','Pray 2 rakaat, make dua at the Multazam, drink Zamzam.'),
  doa:['solat-tawaf','multazam','zamzam'],
  blocks:[
   {h:L('Turutan','Order'), li:[
     L('Lelaki tutup semula bahu kanan.','Men cover the right shoulder again.'),
     L('Solat sunat tawaf 2 rakaat di belakang Maqam Ibrahim — atau di mana-mana dalam masjid jika sesak.','Pray 2 rakaat behind Maqam Ibrahim — or anywhere in the mosque if crowded.'),
     L('Berdoa menghadap Multazam (antara Hajar Aswad & pintu Kaabah).','Make dua facing the Multazam (between the Black Stone & the door).'),
     L('Minum air zamzam (hadap kiblat, 3 teguk).','Drink Zamzam (face qiblah, 3 sips).'),
     L('Keluar ke tempat saie melalui arah Safa.','Head to the sa\'i area towards Safa.')
   ]}
  ],
  tips:[
   L('Pilih tong zamzam bertanda "NOT COLD" — ramai jemaah kata kurang sakit tekak.','Choose Zamzam coolers marked "NOT COLD" — many say it helps the throat.'),
   L('Jangan isi botol dari tong dalam masjid — isi di paip zamzam.','Do not fill bottles from coolers inside — use the Zamzam taps.')
  ]},

 {id:'s7', icon:'⛰️', tag:'rukun', t:L('Saie: Safa ↔ Marwah (7 kali)','Sa\'i: Safa ↔ Marwah (7 times)'),
  sum:L('Rukun ketiga. Mula di Safa, tamat di Marwah. Safa→Marwah = 1, Marwah→Safa = 2.','The third pillar. Start at Safa, end at Marwah. Safa→Marwah = 1, Marwah→Safa = 2.'),
  doa:['niat-saie','safa','zikir-safa','lampu-hijau'], tool:'saie',
  blocks:[
   {h:L('Syarat sah','Conditions'), li:[
     L('Dilakukan SELEPAS tawaf yang sah.','Performed AFTER a valid tawaf.'),
     L('Bermula di Safa, berakhir di Marwah — 7 perjalanan (bukan 14).','Start at Safa, end at Marwah — 7 legs (not 14).'),
     L('Sampai ke hujung laluan di Safa dan Marwah setiap kali.','Reach the end of the track at Safa and Marwah each time.'),
     L('Dalam kawasan mas\'a yang ditetapkan (tingkat bawah, 1, 2 atau atas).','Within the designated mas\'a (ground, 1st, 2nd or roof).')
   ]},
   {h:L('Sunat','Sunnah'), li:[
     L('Naik ke Safa, hadap Kaabah, angkat tangan, zikir 3 kali & berdoa. Sama di Marwah.','Climb Safa, face the Kaabah, raise hands, dhikr 3 times and dua. Same at Marwah.'),
     L('Lelaki berlari-lari anak antara dua lampu hijau (~99 m).','Men jog between the green lights (~99 m).'),
     L('Berwuduk & menutup aurat (wuduk tidak wajib untuk saie, tetapi sunat).','Be in wudu & covered (wudu not required for sa\'i but recommended).')
   ]}
  ],
  tips:[
   L('Jarak Safa–Marwah ~450 m sehala; 7 perjalanan ~3.2 km.','Safa–Marwah is ~450 m one way; 7 legs ≈ 3.2 km.'),
   L('Wanita haid tidak boleh saie sebelum tawaf (tertib rukun).','Menstruating women cannot do sa\'i before tawaf (order of pillars).'),
   L('Penat? Berhenti di tepi laluan. Kerusi roda / buggy / skuter tersedia (tingkat atas).','Tired? Rest at the side. Wheelchairs / buggies / scooters are available (upper floors).')
  ]},

 {id:'s8', icon:'✂️', tag:'rukun', t:L('Tahallul: bergunting / bercukur','Tahallul: trim or shave'),
  sum:L('Rukun keempat. Menamatkan ihram.','The fourth pillar. It ends your ihram.'),
  doa:['tahallul-sebelum','tahallul'],
  blocks:[
   {h:L('Cara','How'), li:[
     L('Sekurang-kurangnya 3 helai rambut kepala.','At least 3 strands of head hair.'),
     L('Lelaki: afdal bercukur keseluruhan. Wanita: gunting hujung rambut ~seruas jari.','Men: shaving fully is best. Women: trim ~a fingertip length.'),
     L('Lelaki botak: lalukan pisau di atas kepala.','Bald men: pass the razor over the head.'),
     L('Boleh gunting rambut orang lain bila sudah masuk waktu — afdal gunting sendiri dulu.','You may cut others\' hair once its time has come — better to do your own first.'),
     L('Wanita jaga aurat ketika bergunting (buat di bilik).','Women keep the awrah covered (do it in your room).')
   ]}
  ],
  tips:[
   L('Bawa gunting kecil lipat.','Bring small folding scissors.'),
   L('Kedai gunting di Safwah: tawar ~SR10 (harga letak ~SR25). Ada khidmat percuma keluar kawasan saie (kena beratur).','Barbers at Safwah: bargain to ~SR10 (listed ~SR25). Free service near the sa\'i exit (queue).')
  ]},

 {id:'s9', icon:'🌟', tag:'rukun', t:L('Tertib — umrah selesai','In order — Umrah complete'),
  sum:L('Rukun kelima: semua dibuat mengikut turutan. Alhamdulillah, bebas pantang larang.','Fifth pillar: all done in order. Alhamdulillah, prohibitions lifted.'),
  doa:['multazam'],
  blocks:[
   {h:L('Selepas selesai','After completion'), li:[
     L('Ucap Alhamdulillah dan mohon umrah diterima.','Say Alhamdulillah and ask for acceptance.'),
     L('Rehat. Jaga tenaga untuk solat berjemaah & ibadah seterusnya.','Rest. Save energy for congregational prayers and worship.'),
     L('Banyakkan: solat berjemaah, solat jenazah, tawaf sunat, Quran, memandang Kaabah, iktikaf.','Increase: congregational prayer, funeral prayer, voluntary tawaf, Quran, gazing at the Kaabah, i\'tikaf.')
   ]}
  ],
  tips:[
   L('Ganjaran solat di Masjidil Haram 100,000 kali — elak solat di bilik walaupun dengar suara imam.','Prayer in Masjid al-Haram is worth 100,000 — avoid praying in your room even if you hear the imam.')
  ]}
];

/* ===== MODUL TAMBAHAN DALAM PANDUAN ===== */
const IHRAM_RULES = [
 {who:'m', t:L('Memakai pakaian bersarung / berjahit / bercantum (baju, seluar, stokin, kasut tutup tumit & jari).','Wearing stitched/fitted clothing (shirts, trousers, socks, shoes covering heel & toes).'),
  ok:L('Dibenarkan: tali pinggang, cincin, jam, cermin mata, kain pelikat tidak disarung, lampin pakai buang (yang uzur).','Allowed: belt, ring, watch, glasses, unwrapped sarong, adult diapers (if needed).')},
 {who:'m', t:L('Menutup kepala (kopiah, serban, kain).','Covering the head (cap, turban, cloth).'),
  ok:L('Dibenarkan: payung, berteduh di bangunan/kenderaan, meletak tangan di kepala.','Allowed: umbrella, shade of buildings/vehicles, placing a hand on the head.')},
 {who:'f', t:L('Menutup muka (niqab) & memakai sarung tangan.','Covering the face (niqab) & wearing gloves.'),
  ok:L('Tangan boleh disorok dalam telekung. Menutup hidung dengan tangan dari habuk dibenarkan. Pelitup muka (face mask): asalnya dilarang, tetapi harus tanpa dam jika ada keperluan kesihatan, risiko penularan penyakit atau arahan pihak berkuasa.','Hands may be tucked inside the telekung. Covering the nose with a hand against dust is allowed. Face mask: forbidden in principle, but permissible without dam for a health need, risk of infection or an instruction from the authorities.')},
 {who:'a', t:L('Memakai wangian pada badan, pakaian, makanan.','Applying perfume to body, clothes, food.'),
  ok:L('Terhidu bau wangi tanpa sengaja (cth. lalu di kedai minyak wangi): tiada dam. ⚠️ Sengaja menghidu wangian (cth. bunga, minyak wangi): ada khilaf — rujuk ustaz. Dibenarkan (niat kebersihan): ubat gigi, sabun, syampu biasa, minyak angin. Pilih produk tanpa wangian bila boleh — semak label: "parfum/fragrance".','Catching a scent unintentionally (e.g. passing a perfume shop): no dam. ⚠️ Deliberately sniffing perfume (e.g. flowers, perfume oil): views differ — ask your ustaz. Allowed (for hygiene): toothpaste, regular soap, shampoo, ointment. Prefer fragrance-free — check labels for "parfum/fragrance".')},
 {who:'a', t:L('Memakai minyak pada rambut kepala / janggut.','Applying oil to head hair / beard.'),
  ok:L('Losyen pelindung matahari tanpa wangian dibenarkan (niat kesihatan).','Fragrance-free sunscreen is allowed (for health).')},
 {who:'a', t:L('Mencabut / memotong rambut atau bulu.','Removing/cutting hair.'),
  ok:L('Rambut gugur sendiri / tertinggal di bantal: tiada dam. Menggaru hingga gugur: dam (tidak berdosa jika tidak sengaja).','Hair falling by itself / on the pillow: no dam. Scratching so hair falls: dam (no sin if unintentional).')},
 {who:'a', t:L('Memotong kuku.','Cutting nails.'),
  ok:L('Kuku pecah yang menyakitkan boleh dibuang tanpa dam.','A broken, painful nail may be removed without dam.')},
 {who:'a', t:L('Memburu binatang darat / memotong pokok di Tanah Haram.','Hunting land animals / cutting trees in the Haram.'),
  ok:L('Membunuh nyamuk/lalat yang mengganggu dibenarkan.','Killing bothersome mosquitoes/flies is allowed.')},
 {who:'a', t:L('Bernikah / menikahkan / meminang. (⚠️ Khilaf: meminang dalam mazhab Syafie hukumnya makruh, bukan haram — rujuk ustaz.)','Marrying / officiating / proposing. (⚠️ Views differ: in the Shafi\'i school proposing is disliked (makruh), not forbidden — ask your ustaz.)'), ok:null},
 {who:'a', t:L('Bersetubuh & pendahuluannya (bercumbu bersyahwat).','Intercourse & foreplay.'),
  ok:L('Suami isteri boleh berpimpin tangan ketika melintas jalan.','Spouses may hold hands when crossing the road.')},
 {who:'a', t:L('Bertengkar, berbantah, bercakap kotor (rafath, fusuq, jidal).','Quarrelling, arguing, obscene talk.'), ok:null}
];

const DAM_INFO = {
  t:L('Dam (denda) — ringkas','Dam (expiation) — in brief'),
  li:[
   L('Melanggar kerana jahil / lupa / tidur: tidak berdosa, dan dalam banyak kes tidak dikenakan dam — kecuali bercukur & memotong kuku (tetap dam). Segera hentikan apabila sedar.','Out of ignorance / forgetfulness / sleep: no sin, often no dam — except hair & nail removal (dam still applies). Stop as soon as you realise.'),
   L('Sengaja tanpa keuzuran: berdosa + dam. Kerana terpaksa/keperluan: tidak berdosa tetapi dam.','Intentionally without excuse: sin + dam. Out of necessity: no sin but dam.'),
   L('Dam takhyir & taqdir (contoh pakaian, wangian, rambut, kuku): pilih — sembelih seekor kambing, ATAU sedekah kepada 6 fakir miskin Tanah Haram (2 cupak seorang), ATAU puasa 3 hari.','Dam takhyir & taqdir (e.g. clothing, perfume, hair, nails): choose — slaughter a sheep, OR feed 6 poor people of the Haram, OR fast 3 days.'),
   L('Tidak berniat di miqat: sembelih seekor kambing; jika tidak mampu, puasa 10 hari (3 di Tanah Haram, 7 di tanah air).','Not intending at the miqat: a sheep; if unable, fast 10 days (3 there, 7 at home).'),
   L('Dam dibayar di Makkah. Bincang dengan mutawwif — elak orang tengah yang tidak dikenali.','Dam is paid in Makkah. Discuss with your mutawwif — avoid unknown middlemen.')
  ]
};

const WOMEN_INFO = [
 L('Catat kitaran haid secara terperinci (tarikh mula/berhenti, warna, banyak/sedikit, tempoh suci) — membantu membezakan haid dan istihadah. Hadiri kelas haid sebelum pergi.','Record your cycle in detail (start/end dates, colour, flow, clean days) — it helps distinguish menses from istihadah. Attend a class beforehand.'),
 L('Pil tahan haid: dapatkan nasihat doktor dan mula beberapa minggu awal. Ada jemaah alami pendarahan berlebihan sebagai kesan sampingan. Di farmasi Saudi pil ini mahal (~SAR50–69).','Period-delay pills: see a doctor and start weeks earlier. Some experience heavy bleeding as a side effect. They are expensive in Saudi pharmacies (~SAR50–69).'),
 L('Wanita haid tetap berniat ihram di miqat dan kekal dalam ihram sehingga suci, kemudian mandi wajib dan tawaf.','Menstruating women still enter ihram at the miqat and remain in it until pure, then bathe and perform tawaf.'),
 L('Naqa\' (darah berhenti seketika dalam tempoh haid): tawaf yang dibuat semasa naqa\' adalah sah dengan syarat ketujuh-tujuh pusingan dibuat dalam keadaan yakin suci — tidak perlu tunggu 24 jam. Jika darah datang semula selepas itu, tawaf tetap sah (Muzakarah Haji Kebangsaan ke-40/1445H, Tabung Haji). Mandi wajib dahulu sebelum tawaf.','Naqa\' (a pause in bleeding within the menstrual period): tawaf done during naqa\' is valid provided all seven rounds are done while certain of being clean — no need to wait 24 hours. If bleeding returns afterwards, the tawaf remains valid (Malaysia\'s 40th National Hajj Muzakarah, 1445H, Tabung Haji). Take the obligatory bath before tawaf.'),
 L('Haid berterusan hingga hari pulang: jika berniat bersyarat — tahallul tanpa dam. Jika tidak — tahallul ihsar (sembelih kambing di tanah air & bergunting). Umrah wajib perlu diqada.','Still menstruating on departure day: with a conditional intention — exit without dam. Without it — tahallul ihsar (slaughter at home & trim). An obligatory Umrah must be made up.'),
 L('Bawa pad mencukupi walaupun sudah putus haid — ada kes darah keluar semula. Pad di sana mahal.','Bring enough pads even if menopausal — bleeding may return. Pads are expensive there.'),
 L('Semasa haid: banyakkan zikir, doa, selawat, dengar Quran & tadabbur, tazkirah, sedekah, bantu jemaah lain. Jangan rasa rugi.','During menses: dhikr, dua, salawat, listen to Quran, attend talks, give charity, help others. It is not a loss.'),
 L('Tawaf wada\': wanita haid dikecualikan.','Farewell tawaf: menstruating women are exempt.')
];

const REPEAT_INFO = [
 L('Umrah kedua dan seterusnya: keluar ke Tanah Halal (Tan\'im ~7.5 km / Ji\'ranah ~22 km), pakai ihram, niat, kemudian tawaf, saie, bergunting — wajib disempurnakan walaupun umrah sunat.','2nd and later Umrah: go to the halal land (Tan\'im ~7.5 km / Ji\'ranah ~22 km), wear ihram, intend, then tawaf, sa\'i, trim — must be completed even though it is voluntary.'),
 L('Ke Tan\'im: Makkah Bus SR4 sehala (bas no. 2 & 12; beli tiket di app Makkah Bus atau mesin di hentian), teksi sapu ~SR50, Uber ~SR30.','To Tan\'im: Makkah Bus SR4 one way (routes 2 & 12; buy tickets in the Makkah Bus app or at stop machines), shared taxi ~SR50, Uber ~SR30.'),
 L('Boleh buat umrah untuk orang lain (yang telah meninggal / uzur) selepas umrah sendiri selesai.','You may perform Umrah on behalf of others (deceased / unable) after completing your own.'),
 L('Umrah banyak = kurang masa iktikaf. Ikut tenaga; ada ulama berpandangan lebih baik perbanyakkan tawaf sunat.','More Umrahs = less i\'tikaf. Follow your stamina; some scholars prefer more voluntary tawaf.'),
 L('Tawaf wada\': buku panduan Malaysia (mazhab Syafie) mewajibkannya bagi yang meninggalkan Makkah ≥2 marhalah; ada pandangan lain mengatakan sunat bagi umrah. Ikut nasihat ustaz/mutawwif anda.','Farewell tawaf: Malaysian (Shafi\'i) guides make it obligatory when leaving Makkah ≥2 marhalah; other views say it is Sunnah for Umrah. Follow your ustaz/mutawwif.'),
 L('Tawaf wada\' dibuat dengan pakaian biasa (tanpa idtiba\' & ramal), selepas beg dikemas dan urusan selesai — terus bertolak.','Farewell tawaf is in normal clothes (no idtiba\' or ramal), after packing — then leave directly.')
];

const PRAYER_TRAVEL = [
 L('Jamak: himpun Zuhur+Asar atau Maghrib+Isyak dalam satu waktu (taqdim = waktu pertama; takhir = waktu kedua).','Jama\': combine Dhuhr+Asr or Maghrib+Isha in one time (taqdim = earlier; takhir = later).'),
 L('Qasar: solat 4 rakaat dipendekkan kepada 2 (Zuhur, Asar, Isyak). Syarat: perjalanan ≥2 marhalah (~81 km), niat qasar, tidak bermakmum dengan yang solat penuh.','Qasr: shorten 4-rakaat prayers to 2 (Dhuhr, Asr, Isha). Conditions: journey ≥2 marhalah (~81 km), intend qasr, not following someone praying in full.'),
 L('Dalam pesawat: solat dalam waktu di lokasi semasa; duduk dengan tali pinggang, rukuk & sujud dengan isyarat. Menurut buku panduan tempatan, solat "hormat waktu" (tanpa wuduk/kiblat) perlu diulang apabila mampu.','On a plane: pray within the current local time; seated with seatbelt, bowing and prostrating by gesture. Per local guides, a "respect-the-time" prayer (without wudu/qiblah) must be repeated when able.'),
 L('Selepas tiba dan tinggal di Makkah/Madinah, ikut imam masjid — solat penuh berjemaah.','Once staying in Makkah/Madinah, follow the mosque imam — pray in full congregation.'),
 L('JANGAN tinggalkan solat (contohnya Subuh) dengan niat untuk qada kemudian — dosa besar.','NEVER skip a prayer (e.g. Fajr) intending to make it up later — a major sin.')
];
