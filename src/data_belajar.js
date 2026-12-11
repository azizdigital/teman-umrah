/* ============ BELAJAR — 4 PANDUAN BARU ============ */
const NIAT_JAMAK = [
 {t:L('Zuhur — qasar & jamak dengan Asar','Zuhr — shortened & combined with Asr'), ar:'أُصَلِّي فَرْضَ الظُّهْرِ رَكْعَتَيْنِ قَصْرًا مَجْمُوعًا إِلَيْهِ الْعَصْرَ لِلَّهِ تَعَالَى', r:'Usolli fardhaz zuhri rak\'ataini qasran majmu\'an ilaihil \'asra lillahi ta\'ala', m:L('Sahaja aku solat fardu Zuhur dua rakaat qasar dijamakkan dengan Asar kerana Allah Taala.','I intend to pray the fard of Zuhr, two rakaat shortened, combined with Asr, for Allah.')},
 {t:L('Asar — qasar (dijamak dengan Zuhur)','Asr — shortened (combined with Zuhr)'), ar:'أُصَلِّي فَرْضَ الْعَصْرِ رَكْعَتَيْنِ قَصْرًا مَجْمُوعًا إِلَى الظُّهْرِ لِلَّهِ تَعَالَى', r:'Usolli fardhal \'asri rak\'ataini qasran majmu\'an ilaz zuhri lillahi ta\'ala', m:L('Sahaja aku solat fardu Asar dua rakaat qasar dijamakkan dengan Zuhur kerana Allah Taala.','I intend to pray the fard of Asr, two rakaat shortened, combined with Zuhr, for Allah.')},
 {t:L('Maghrib — jamak dengan Isyak (tidak diqasar)','Maghrib — combined with Isha (not shortened)'), ar:'أُصَلِّي فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مَجْمُوعًا إِلَيْهِ الْعِشَاءَ لِلَّهِ تَعَالَى', r:'Usolli fardhal maghribi thalatha raka\'atin majmu\'an ilaihil \'isya\'a lillahi ta\'ala', m:L('Sahaja aku solat fardu Maghrib tiga rakaat dijamakkan dengan Isyak kerana Allah Taala.','I intend to pray the fard of Maghrib, three rakaat, combined with Isha, for Allah.')},
 {t:L('Isyak — qasar (dijamak dengan Maghrib)','Isha — shortened (combined with Maghrib)'), ar:'أُصَلِّي فَرْضَ الْعِشَاءِ رَكْعَتَيْنِ قَصْرًا مَجْمُوعًا إِلَى الْمَغْرِبِ لِلَّهِ تَعَالَى', r:'Usolli fardhal \'isya\'i rak\'ataini qasran majmu\'an ilal maghribi lillahi ta\'ala', m:L('Sahaja aku solat fardu Isyak dua rakaat qasar dijamakkan dengan Maghrib kerana Allah Taala.','I intend to pray the fard of Isha, two rakaat shortened, combined with Maghrib, for Allah.')}
];
const JQ = {
 what:[
  [ '🔗', L('Jamak','Jama\' (combining)'), L('Menghimpunkan 2 solat dalam satu waktu: Zuhur + Asar, atau Maghrib + Isyak.','Combining 2 prayers in one time: Zuhr + Asr, or Maghrib + Isha.')],
  [ '✂️', L('Qasar','Qasr (shortening)'), L('Memendekkan solat 4 rakaat kepada 2: Zuhur, Asar, Isyak. Subuh & Maghrib tidak diqasar.','Shortening 4-rakaat prayers to 2: Zuhr, Asr, Isha. Fajr & Maghrib are not shortened.')],
  [ '⏪', L('Jamak Taqdim','Jama\' Taqdim (early)'), L('Kedua-dua solat dalam waktu yang PERTAMA (Zuhur / Maghrib).','Both prayers in the FIRST time (Zuhr / Maghrib).')],
  [ '⏩', L('Jamak Takhir','Jama\' Ta\'khir (delayed)'), L('Kedua-dua solat dalam waktu yang KEDUA (Asar / Isyak).','Both prayers in the SECOND time (Asr / Isha).')]
 ],
 syarat:[
  L('Perjalanan yang diharuskan syarak (bukan untuk maksiat).','The journey must be permissible (not for sin).'),
  L('Jarak perjalanan tidak kurang daripada 2 marhalah (±81 km).','Distance not less than 2 marhalah (~81 km).'),
  L('Berniat qasar dalam takbiratul ihram.','Intend qasr in the opening takbir.'),
  L('Tidak bermakmum kepada orang yang solat penuh (tamam).','Not following an imam praying in full.'),
  L('Hanya solat 4 rakaat sahaja boleh diqasar.','Only 4-rakaat prayers can be shortened.')
 ],
 taqdim:[
  L('Dahulukan solat pertama (Zuhur sebelum Asar; Maghrib sebelum Isyak).','Pray the first one first (Zuhr before Asr; Maghrib before Isha).'),
  L('Niat jamak dalam solat pertama sebelum salam — afdal semasa takbiratul ihram.','Intend jama\' in the first prayer before salam — best at the opening takbir.'),
  L('Berturut-turut: jangan diselangi perkara lain yang lama.','Consecutive: no long gap between them.'),
  L('Masih dalam perjalanan hingga takbiratul ihram solat kedua.','Still travelling until the opening takbir of the second prayer.')
 ],
 takhir:[
  L('Berniat jamak takhir dalam waktu solat pertama (cth. semasa waktu Zuhur, niat akan solat Zuhur di waktu Asar).','Intend jama\' ta\'khir during the first prayer\'s time (e.g. during Zuhr time, intend to pray Zuhr in Asr time).'),
  L('Masih dalam perjalanan hingga selesai solat kedua.','Still travelling until both prayers are done.'),
  L('Sunat didahulukan Zuhur kemudian Asar (Maghrib kemudian Isyak).','It is sunnah to pray Zuhr then Asr (Maghrib then Isha).')
 ],
 tips:[
  L('Solat jamak dengan dua iqamah (atau azan & dua iqamah).','Combined prayers with two iqamahs (or adhan & two iqamahs).'),
  L('Solat di belakang imam Masjidil Haram / Masjid Nabawi = mesti 4 rakaat penuh, kerana imam bermukim.','Praying behind the Haram / Nabawi imam = must pray 4 full rakaat, since the imam is resident.'),
  L('Rukhsah bermula selepas keluar dari sempadan bandar/kampung — bukan dari rumah.','The concession starts after leaving the town boundary — not at home.'),
  L('Lafaz niat hanya membantu — niat di dalam hati yang wajib.','Saying the niyyah aloud is only an aid — the intention in the heart is what is required.')
 ],
 mukim:L('Mazhab Syafie: jika berniat tinggal di sesuatu tempat LEBIH 3 hari (tidak dikira hari tiba & hari keluar), anda menjadi mukim sebaik tiba — tidak boleh jamak/qasar di hotel. Jamak/qasar dibenarkan pada hari perjalanan (cth. KL→Jeddah, Makkah→Madinah).','Shafi\'i school: if you intend to stay MORE than 3 days (not counting arrival & departure days), you become resident on arrival — no jama\'/qasr at the hotel. It is allowed on travel days (e.g. KL→Jeddah, Makkah→Madinah).'),
 other:L('Pandangan lain: sebahagian ulama (cth. mazhab Hanafi & sebahagian ulama semasa) membenarkan qasar selama masih bermusafir walaupun tinggal lebih lama. Ikut pandangan mutawwif / mazhab anda.','Other views: some scholars (e.g. Hanafi and some contemporary scholars) allow qasr as long as one is travelling, even for longer stays. Follow your mutawwif / school.')
};

const VEH = {
 intro:L('Bila tiada kemudahan bersuci atau tidak mampu berdiri menghadap kiblat (cth. dalam pesawat), jangan tinggalkan solat apabila waktu hampir luput.','When unable to purify or to stand facing the qiblah (e.g. on a plane), do not abandon the prayer when its time is running out.'),
 steps:[
  L('Duduk tegak dengan tali pinggang keledar dipasang. Buka kasut (bimbang terkena najis).','Sit upright with seatbelt fastened. Remove shoes (in case of impurity).'),
  L('Tidak perlu menukar tempat duduk untuk hadap kiblat — pesawat sering berubah arah; cukup di tempat asal.','No need to change seats to face the qiblah — planes change direction often; stay in your seat.'),
  L('Niat semasa takbiratul ihram (cth. "Sahaja aku solat fardu Subuh dua rakaat menghormati waktu kerana Allah Taala").','Intend at the opening takbir (e.g. "I pray the fard of Fajr, two rakaat, honouring its time, for Allah").'),
  L('Bacaan sama seperti solat biasa.','Recitations are the same as normal prayer.'),
  L('Rukuk dengan isyarat: tundukkan kepala sedikit, tangan di lutut.','Ruku\' by gesture: bow your head slightly, hands on knees.'),
  L('Sujud: tunduk lebih rendah daripada rukuk (tanpa perlu menyentuh meja).','Sujud: bow lower than for ruku\' (no need to touch the tray table).'),
  L('Duduk antara dua sujud, tahiyat dan salam seperti biasa di kerusi.','Sit between prostrations, tashahhud and salam as normal in your seat.')
 ],
 view1:{t:L('Pandangan mazhab Syafie (amalan Malaysia)','Shafi\'i view (Malaysian practice)'), d:L('Solat ini dipanggil "solat menghormati waktu". WAJIB DIULANG apabila sudah mampu bersuci/menghadap kiblat jika masih dalam waktu; jika waktu sudah luput, wajib diqada\'.','This is called "prayer honouring the time". It MUST BE REPEATED once you can purify/face the qiblah if still within its time; if the time has passed, it must be made up.')},
 view2:{t:L('Pandangan lain','Other view'), d:L('Sebahagian ulama berpendapat solat dalam pesawat mengikut kemampuan adalah sah dan tidak perlu diulang, berdasarkan hadis "lakukanlah semampu kalian".','Some scholars hold that praying in a plane as best one can is valid and need not be repeated, based on the hadith "do as much as you are able".')},
 tips:[
  L('Paling baik: jamak taqdim di lapangan terbang sebelum naik pesawat, atau jamak takhir selepas mendarat — supaya solat di atas tanah.','Best: combine early at the airport before boarding, or combine late after landing — so you pray on the ground.'),
  L('Ambil wuduk sebelum naik pesawat dan jaga wuduk. Jika boleh, gunakan ruang di belakang pesawat dengan izin krew.','Make wudu before boarding and keep it. If possible, use space at the back of the plane with crew permission.'),
  L('Waktu solat ikut lokasi pesawat semasa itu — gunakan aplikasi waktu solat.','Prayer times follow the plane\'s current location — use a prayer-time app.'),
  L('Dalam bas Makkah–Madinah: minta pemandu berhenti di R&R untuk solat, atau jamak di hotel sebelum bertolak.','On the Makkah–Madinah bus: ask the driver to stop for prayer, or combine at the hotel before leaving.'),
  L('Solat SUNAT boleh dilakukan di atas kenderaan menghadap arah perjalanan — Nabi ﷺ melakukannya di atas tunggangan (Sahih al-Bukhari).','VOLUNTARY prayers may be done on a vehicle facing the direction of travel — the Prophet ﷺ did so on his mount (Sahih al-Bukhari).')
 ]
};

const JENAZAH = {
 why:{ar:'', m:L('"Sesiapa yang menyaksikan jenazah sehingga mensolatkannya, baginya satu qirath. Sesiapa yang menyaksikannya sehingga dikebumikan, baginya dua qirath." Ditanya: "Apa itu dua qirath?" Baginda menjawab: "Seperti dua gunung yang besar." (Sahih al-Bukhari & Muslim)','"Whoever attends a funeral until he prays over it gets one qirat; whoever attends until burial gets two." Asked "What are two qirats?" he said: "Like two great mountains." (Bukhari & Muslim)')},
 haram:L('Di Masjidil Haram & Masjid Nabawi, solat jenazah diadakan selepas hampir setiap solat fardu. Selepas salam, imam/bilal mengumumkan "As-solatu \'alal amwat, yarhamukumullah" (solat ke atas jenazah-jenazah). Terus berdiri — jangan bangun pergi.','At the Haram & Nabawi, funeral prayers follow almost every fard prayer. After salam, the caller announces "As-salatu \'alal amwat, yarhamukumullah" (prayer over the deceased). Stay standing — don\'t walk off.'),
 niat:{ar:'أُصَلِّي عَلَى مَنْ صَلَّى عَلَيْهِ الْإِمَامُ أَرْبَعَ تَكْبِيرَاتٍ فَرْضَ كِفَايَةٍ مَأْمُومًا لِلَّهِ تَعَالَى', r:'Usolli \'ala man solla \'alaihil imamu arba\'a takbiratin fardha kifayatin ma\'muman lillahi ta\'ala', m:L('Sahaja aku solat ke atas jenazah yang disolatkan oleh imam, empat takbir, fardu kifayah, sebagai makmum kerana Allah Taala. (Sesuai bila tidak tahu jenazah lelaki/perempuan/berapa orang.)','I intend to pray over those the imam prays over, four takbirs, communal obligation, as a follower, for Allah. (Useful when you don\'t know the deceased\'s gender or number.)')},
 steps:[
  {n:1, t:L('Takbir 1 → Al-Fatihah','Takbir 1 → Al-Fatihah'), d:L('Angkat tangan, takbir, letak tangan di dada. Baca Al-Fatihah perlahan.','Raise hands, takbir, place hands on chest. Recite Al-Fatihah quietly.'), ar:''},
  {n:2, t:L('Takbir 2 → Selawat','Takbir 2 → Salawat'), d:L('Baca selawat ke atas Nabi ﷺ — afdal Selawat Ibrahimiyyah (seperti dalam tahiyat akhir).','Send salawat on the Prophet ﷺ — best is the Ibrahimiyyah salawat (as in the final tashahhud).'), ar:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ'},
  {n:3, t:L('Takbir 3 → Doa untuk jenazah','Takbir 3 → Dua for the deceased'), d:L('"Ya Allah, ampunilah dia, rahmatilah dia, sejahterakanlah dia dan maafkanlah dia." (HR Muslim)','"O Allah, forgive him, have mercy on him, keep him safe and pardon him." (Muslim)'), ar:'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ', r:'Allahummaghfir lahu warhamhu wa \'afihi wa\'fu \'anhu'},
  {n:4, t:L('Takbir 4 → Doa ringkas & salam','Takbir 4 → Short dua & salam'), d:L('Sunat baca doa ini, kemudian beri salam.','It is sunnah to read this dua, then give salam.'), ar:'اللَّهُمَّ لَا تَحْرِمْنَا أَجْرَهُ وَلَا تَفْتِنَّا بَعْدَهُ وَاغْفِرْ لَنَا وَلَهُ', r:'Allahumma la tahrimna ajrahu wa la taftinna ba\'dahu waghfir lana wa lahu'}
 ],
 forms:[
  [L('Lelaki (seorang)','Male (one)'),'لَهُ … ـهُ','lahu … -hu'],
  [L('Perempuan (seorang)','Female (one)'),'لَهَا … ـهَا','laha … -ha'],
  [L('Ramai / tidak pasti','Several / unsure'),'لَهُمْ … ـهُمْ','lahum … -hum']
 ],
 child:{ar:'اللَّهُمَّ اجْعَلْهُ فَرَطًا وَذُخْرًا لِوَالِدَيْهِ', r:'Allahummaj\'alhu faratan wa dhukhran liwalidaihi', m:L('Untuk jenazah kanak-kanak (takbir ke-3): "Ya Allah, jadikanlah dia pendahulu dan simpanan bagi kedua ibu bapanya."','For a child (3rd takbir): "O Allah, make him a forerunner and treasure for his parents."')},
 notes:[
  L('Tiada rukuk dan tiada sujud — semuanya dalam keadaan berdiri.','No ruku\' and no sujud — everything is done standing.'),
  L('Imam di Haramain biasanya memberi satu salam ke kanan. Dalam mazhab Syafie, salam kedua sunat — anda boleh menambahnya perlahan.','Haramain imams usually give one salam to the right. In the Shafi\'i school the second salam is sunnah — you may add it quietly.'),
  L('Jika terlewat (masbuq): masuk dengan takbir, ikut imam, dan selepas imam salam sempurnakan takbir yang tertinggal berserta bacaannya (Fatihah, selawat, doa), kemudian salam.','If late: join with a takbir, follow the imam, and after his salam complete the missed takbirs together with their recitations (Fatihah, salawat, dua), then give salam.'),
  L('Wanita juga digalakkan menyertai solat jenazah di Haramain.','Women are also encouraged to join the funeral prayer at the Haramain.')
 ]
};

/* ---------- BAHASA ARAB MUDAH ---------- */
const ARAB = [
 {id:'salam', e:'👋', t:L('Sapaan & adab','Greetings & manners'), w:[
  ['السَّلَامُ عَلَيْكُمْ','Assalamu \'alaikum',L('Salam sejahtera ke atas kamu','Peace be upon you')],
  ['وَعَلَيْكُمُ السَّلَامُ','Wa \'alaikumus salam',L('Dan ke atas kamu juga','And upon you peace')],
  ['صَبَاحَ الْخَيْر','Sobahal khair',L('Selamat pagi','Good morning')],
  ['مَسَاءَ الْخَيْر','Masa\'al khair',L('Selamat petang','Good evening')],
  ['كَيْفَ حَالُكَ؟','Kaifa haluk?',L('Apa khabar?','How are you?')],
  ['بِخَيْر، الْحَمْدُ لِلَّه','Bikhair, alhamdulillah',L('Baik, alhamdulillah','Fine, praise be to Allah')],
  ['شُكْرًا','Syukran',L('Terima kasih','Thank you')],
  ['عَفْوًا','\'Afwan',L('Sama-sama / maaf','You\'re welcome / excuse me')],
  ['جَزَاكَ اللَّهُ خَيْرًا','Jazakallahu khairan',L('Semoga Allah membalas kebaikanmu','May Allah reward you')],
  ['مِنْ فَضْلِك','Min fadhlik',L('Tolong / sila','Please')]
 ]},
 {id:'diri', e:'🙋', t:L('Kenalkan diri','About me'), w:[
  ['أَنَا مِنْ مَالِيزِيَا','Ana min Malizia',L('Saya dari Malaysia','I am from Malaysia')],
  ['اِسْمِي ...','Ismi ...',L('Nama saya ...','My name is ...')],
  ['لَا أَفْهَم','La afham',L('Saya tidak faham','I don\'t understand')],
  ['تَتَكَلَّمُ إِنْجِلِيزِي؟','Tatakallam Inglizi?',L('Boleh cakap Inggeris?','Do you speak English?')],
  ['شُوَيّ شُوَيّ','Syuwayya syuwayya',L('Perlahan-lahan / sedikit-sedikit','Slowly / a little')],
  ['نَعَم / لَا','Na\'am / La',L('Ya / Tidak','Yes / No')]
 ]},
 {id:'nombor', e:'🔢', t:L('Nombor','Numbers'), w:[
  ['وَاحِد ١','Wahid (1)',L('Satu','One')],['اِثْنَيْن ٢','Ithnain (2)',L('Dua','Two')],['ثَلَاثَة ٣','Thalatha (3)',L('Tiga','Three')],
  ['أَرْبَعَة ٤','Arba\'a (4)',L('Empat','Four')],['خَمْسَة ٥','Khamsa (5)',L('Lima','Five')],['سِتَّة ٦','Sitta (6)',L('Enam','Six')],
  ['سَبْعَة ٧','Sab\'a (7)',L('Tujuh','Seven')],['ثَمَانِيَة ٨','Thamaniya (8)',L('Lapan','Eight')],['تِسْعَة ٩','Tis\'a (9)',L('Sembilan','Nine')],
  ['عَشَرَة ١٠','\'Asyara (10)',L('Sepuluh','Ten')],['عِشْرِين ٢٠','\'Isyrin (20)',L('Dua puluh','Twenty')],['مِيَة ١٠٠','Miya (100)',L('Seratus','Hundred')]
 ]},
 {id:'arah', e:'🧭', t:L('Arah & tempat','Directions & places'), w:[
  ['أَيْنَ ...؟','Aina ...?',L('Di mana ...?','Where is ...?')],
  ['الْفُنْدُق','Al-funduq',L('Hotel','Hotel')],
  ['بَاب رَقَم ...','Bab raqam ...',L('Pintu nombor ...','Gate number ...')],
  ['يَمِين / يَسَار','Yamin / Yasar',L('Kanan / Kiri','Right / Left')],
  ['عَلَى طُول','\'Ala tul',L('Terus','Straight on')],
  ['قَرِيب / بَعِيد','Qarib / Ba\'id',L('Dekat / Jauh','Near / Far')],
  ['الْحَمَّام / دَوْرَة الْمِيَاه','Al-hammam / Daurat al-miyah',L('Tandas','Toilet')],
  ['مَكَان الْوُضُوء','Makan al-wudhu\'',L('Tempat wuduk','Ablution area')],
  ['مُصَلَّى النِّسَاء','Musolla an-nisa\'',L('Ruang solat wanita','Women\'s prayer area')]
 ]},
 {id:'beli', e:'🛍️', t:L('Membeli-belah','Shopping'), w:[
  ['بِكَم؟','Bikam?',L('Berapa harganya?','How much?')],
  ['غَالِي','Ghali',L('Mahal','Expensive')],
  ['رَخِيص','Rakhis',L('Murah','Cheap')],
  ['آخِر سِعْر؟','Akhir si\'r?',L('Harga terakhir?','Final price?')],
  ['أَبْغَى هَذَا','Abgha haza',L('Saya mahu ini','I want this')],
  ['رِيَال','Riyal',L('Riyal (mata wang)','Riyal (currency)')],
  ['كَبِير / صَغِير','Kabir / Saghir',L('Besar / Kecil','Big / Small')],
  ['فِيه خَصْم؟','Fih khasm?',L('Ada diskaun?','Any discount?')]
 ]},
 {id:'makan', e:'🍽️', t:L('Makanan & minuman','Food & drink'), w:[
  ['مَاء','Ma\'',L('Air','Water')],
  ['مَاء زَمْزَم','Ma\' Zamzam',L('Air Zamzam','Zamzam water')],
  ['شَاي / قَهْوَة','Syai / Qahwa',L('Teh / Kopi','Tea / Coffee')],
  ['رُزّ / دَجَاج','Ruz / Dajaj',L('Nasi / Ayam','Rice / Chicken')],
  ['خُبْز','Khubz',L('Roti','Bread')],
  ['تَمْر','Tamr',L('Kurma','Dates')],
  ['بِدُونِ سُكَّر','Bidun sukkar',L('Tanpa gula','No sugar')],
  ['الْحِسَاب','Al-hisab',L('Bil, tolong','The bill, please')]
 ]},
 {id:'kecemasan', e:'🚑', t:L('Kecemasan & kesihatan','Emergency & health'), w:[
  ['سَاعِدْنِي!','Sa\'idni!',L('Tolong saya!','Help me!')],
  ['مُسْتَشْفَى','Mustasyfa',L('Hospital','Hospital')],
  ['صَيْدَلِيَّة','Saidaliyya',L('Farmasi','Pharmacy')],
  ['دَكْتُور / طَبِيب','Duktur / Tabib',L('Doktor','Doctor')],
  ['أَنَا مَرِيض','Ana marid',L('Saya sakit','I am sick')],
  ['ضَائِع','Dha\'i\'',L('Sesat / hilang','Lost')],
  ['شُرْطَة','Syurtah',L('Polis','Police')],
  ['مَفْقُودَات','Mafqudat',L('Pusat barang hilang','Lost & found')]
 ]},
 {id:'masjid', e:'🕌', t:L('Di masjid','At the mosque'), w:[
  ['طَرِيق!','Toriq!',L('Beri laluan! (laungan petugas)','Make way! (staff call)')],
  ['يَا حَاجّ / يَا حَاجَّة','Ya Hajj / Ya Hajjah',L('Wahai jemaah (lelaki/wanita)','O pilgrim (man/woman)')],
  ['اِمْشِ / يَلَّا','Imsyi / Yalla',L('Jalan / bergerak','Walk / move on')],
  ['مَمْنُوع','Mamnu\'',L('Dilarang','Forbidden')],
  ['اُقْعُد / اِجْلِس','Uq\'ud / Ijlis',L('Duduk','Sit down')],
  ['صَلَاة الْجِنَازَة','Solatul janazah',L('Solat jenazah','Funeral prayer')],
  ['الْقِبْلَة','Al-qiblah',L('Arah kiblat','The qiblah')],
  ['سُطُوح','Sutuh',L('Bumbung (tingkat atas)','Rooftop (upper level)')]
 ]}
];

/* ---------- SUJUD TILAWAH ---------- */
const SUJUD = {
 why:L("Imam Masjidil Haram dan Masjid Nabawi kerap membaca ayat sajdah dalam solat jahar. Pada Subuh Jumaat, imam biasanya membaca Surah As-Sajdah dalam rakaat pertama. Jemaah yang tidak tahu mungkin rukuk sedangkan imam terus sujud.",
  "The imams of the Haram and the Prophet's Mosque often recite a verse of prostration in audible prayers. At Fajr on Fridays the imam usually recites Surah As-Sajdah in the first rakaat. Pilgrims who don't know may bow while the imam goes straight into sujud."),
 steps:[
  L("Selepas ayat sajdah dibaca, imam bertakbir dan terus turun sujud dari berdiri, tanpa rukuk.","After the verse is recited, the imam says takbir and goes straight down into sujud from standing, without bowing."),
  L("Makmum ikut sujud sekali, kemudian bangun berdiri semula bersama takbir imam.","Follow with one sujud, then stand back up with the imam's takbir."),
  L("Imam menyambung bacaan, kemudian rukuk seperti biasa.","The imam continues reciting, then bows as usual."),
  L("Jangan rukuk sendiri dan jangan kekal berdiri. Ikut imam.","Don't bow on your own and don't stay standing. Follow the imam.")
 ],
 rules:[
  [L("Imam sujud tilawah, makmum tahu tetapi sengaja tidak ikut","The imam prostrates; you know but deliberately don't follow"),L("Solat makmum batal","Your prayer is invalid"),'bad'],
  [L("Makmum tidak sedar imam sujud, baru tahu selepas imam bangun","You didn't realise until the imam stood up again"),L("Solat sah. Jangan sujud; tunggu imam dalam keadaan berdiri","Valid. Don't prostrate; wait for the imam standing"),'ok'],
  [L("Imam tidak sujud tilawah, tetapi makmum sujud sendiri","The imam doesn't prostrate but you do on your own"),L("Solat makmum batal","Your prayer is invalid"),'bad']
 ],
 rulesSrc:L("Mazhab Syafi'i — Imam an-Nawawi dan Fathul Mu'in (Syeikh Zainuddin al-Malibari). Ringkasnya: dalam solat berjemaah, ikut sahaja imam.","Shafi'i school — Imam an-Nawawi and Fath al-Mu'in (Shaykh Zainuddin al-Malibari). In short: in congregation, just follow the imam."),
 doa:{ar:'سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ وَشَقَّ سَمْعَهُ وَبَصَرَهُ بِحَوْلِهِ وَقُوَّتِهِ', r:"Sajada wajhiya lillazi khalaqahu wa syaqqa sam'ahu wa basarahu bihaulihi wa quwwatih",
  m:L("Wajahku sujud kepada Tuhan yang menciptakannya, dan membuka pendengaran serta penglihatannya dengan daya dan kekuatan-Nya. (HR Abu Daud & Tirmizi)","My face prostrates to the One who created it and gave it hearing and sight by His might and power. (Abu Dawud & Tirmidhi)")},
 mushaf:L("Dalam mushaf Madinah, ayat sajdah ditanda dengan simbol ۩.","In the Madinah mushaf, verses of prostration are marked with ۩."),
 ayat:[["Al-A'raf",206],["Ar-Ra'd",15],["An-Nahl",50],["Al-Isra'",109],["Maryam",58],["Al-Hajj",18],["Al-Hajj",77],["Al-Furqan",60],["An-Naml",26],["As-Sajdah",15],["Fussilat",38],["An-Najm",62],["Al-Insyiqaq",21],["Al-'Alaq",19]]
};
