/* ===== HIMPUNAN TIPS =====
   src: kategori dalaman (tidak dipaparkan)
*/
const TIP_CATS = [
 {id:'persiapan', icon:'🧳', t:L('Persiapan','Preparation')},
 {id:'makkah',    icon:'🕋', t:L('Di Makkah','In Makkah')},
 {id:'madinah',   icon:'🌙', t:L('Di Madinah','In Madinah')},
 {id:'sihat',     icon:'🩺', t:L('Kesihatan','Health')},
 {id:'sejuk',     icon:'❄️', t:L('Musim sejuk','Winter')},
 {id:'keluarga',  icon:'👨‍👩‍👧', t:L('Keluarga & warga emas','Family & elderly')},
 {id:'duit',      icon:'🛍️', t:L('Duit, makan & belanja','Money, food & shopping')},
 {id:'hati',      icon:'💚', t:L('Adab & hati','Manners & heart')}
];
const TIPS = [
 // PERSIAPAN
 ['persiapan','fb',L('Pakai baju lama atau yang nak disedekahkan, tinggalkan di hotel selepas pakai — ruang beg untuk barang yang dibeli.','Wear old clothes you plan to donate and leave them at the hotel — space for purchases.')],
 ['persiapan','fb',L('Dobi sekitar hotel murah & cepat (~RM20/kg, siap beberapa jam, bergosok). Tak perlu bawa baju banyak.','Laundry near hotels is cheap & fast (~RM20/kg, ready in hours, ironed). No need to pack much.')],
 ['persiapan','fb',L('Kasut tawaf selalu tercabut masa sesak — ramai beralih kepada 2 lapis stokin anti-slip.','Tawaf shoes often come off in crowds — many switch to two layers of non-slip socks.')],
 ['persiapan','fb',L('Earbuds sangat berguna: info mutawwif dihantar melalui Telegram & senang dengar dalam ramai.','Earbuds help: mutawwif updates come via Telegram and are easier to hear in crowds.')],
 ['persiapan','fb',L('Utamakan MUTAWWIF yang amanah & bertanggungjawab, bukan sekadar nama besar agensi.','Prioritise a trustworthy MUTAWWIF, not just a big agency name.')],
 ['persiapan','fb',L('Penerbangan terus lebih sesuai untuk warga emas & anak kecil — transit memenatkan sebelum ibadah bermula.','Direct flights suit the elderly & kids — transits drain energy before worship starts.')],
 ['persiapan','fb',L('Bilik selalunya belum siap jika tiba awal pagi — simpan baju salin, air & keperluan bayi dalam hand carry.','Rooms are often not ready on early arrival — keep a change of clothes, water & baby needs in hand carry.')],
 ['persiapan','web',L('Muat turun peta offline & screenshot QR permit Nusuk — QR boleh diimbas tanpa internet.','Download offline maps & screenshot Nusuk QR codes — they scan offline.')],
 ['persiapan','web',L('Sampai di airport 4 jam sebelum penerbangan pulang. Power bank dalam hand carry. Zamzam: jangan isi sendiri dalam bagasi — hanya 1 botol 5 L bermeterai seorang, dibeli di kaunter rasmi / ditempah melalui Nusuk; ikut peraturan syarikat penerbangan.','Arrive at the airport 4 hours before departure. Power banks in hand carry. Zamzam: no self-filled bottles in luggage — only 1 sealed 5 L bottle per person, bought at the official counter / booked via Nusuk; follow your airline\'s rules.')],
 ['persiapan','buku',L('Simpan Riyal & Ringgit dalam dompet berasingan; duit kecil dalam pouch sendiri.','Keep Riyal & Ringgit in separate wallets; small notes in their own pouch.')],
 ['persiapan','buku',L('Jangan guna beg rafia/plastik — mudah koyak semasa pengendalian bagasi.','Avoid raffia/plastic bags — they tear in baggage handling.')],
 ['persiapan','buku',L("Bawa 1–2 telekung sahaja; jubah atau abaya yang menutup aurat sah untuk solat.","Bring just 1–2 telekung; a modest jubah or abaya is valid for prayer.")],
 ['persiapan','buku',L("Tidur cukup pada minggu terakhir; jangan berjaga malam untuk siapkan beg.","Sleep well in the final week; don't stay up late packing.")],
 // MAKKAH
 ['makkah','fb',L('Tawaf paling lengang: tengah malam, 2–4 pagi, selepas Subuh, atau waktu panas selepas Zuhur.','Quietest tawaf: midnight, 2–4am, after Fajr, or in the heat after Dhuhr.')],
 ['makkah','fb',L('Datang ke masjid ~1–1.5 jam awal. Lewat = tak dapat dataran (Makkah) / tak dapat masuk dalam (wanita, Madinah).','Arrive ~1–1.5 hours early. Late = no courtyard (Makkah) / no space inside (women, Madinah).')],
 ['makkah','fb',L('Rooftop Masjidil Haram (pintu 91/92, naik escalator) tenang untuk Subuh, Maghrib, Isyak.','The rooftop (gates 91/92, take the escalator) is calm for Fajr, Maghrib, Isha.')],
 ['makkah','fb',L('Pegang Kaabah: jangan dalam ihram (berwangian), pergi sejurus lepas solat fardu, tengah malam atau waktu terik; pergi berdua.','To touch the Kaabah: not in ihram (perfumed), go right after a fard prayer, at midnight or in the heat; go in pairs.')],
 ['makkah','fb',L('Keluar dari kesesakan di Hajar Aswad dengan MENGUNDUR — jangan pusing badan melawan arus.','Leave the Black Stone crush by STEPPING BACK — do not turn against the flow.')],
 ['makkah','fb',L('Hijr Ismail untuk wanita: berkumpul di pintu 74/75 selepas Maghrib, ikut sistem kumpulan; masuk keesokan pagi. Bawa sweater, makanan, power bank.','Hijr Ismail for women: gather at gates 74/75 after Maghrib, follow the group system; entry next morning. Bring a sweater, food, power bank.')],
 ['makkah','fb',L('Makkah Bus 24 jam, SR4 sehala — beli tiket di app Makkah Bus atau mesin di hentian. Bas 2 & 12 ke Tan\'im.','Makkah Bus runs 24h, SR4 one way — buy tickets in the Makkah Bus app or at stop machines. Routes 2 & 12 go to Tan\'im.')],
 ['makkah','fb',L('Guna Careem/Uber — ada pemandu teksi jalanan menaikkan tambang sehingga 10 kali.','Use Careem/Uber — some street taxis inflate fares up to 10×.')],
 ['makkah','fb',L('Bercukur di Safwah: tawar ke ~SR10. Ada khidmat percuma keluar kawasan saie.','Haircut at Safwah: bargain to ~SR10. Free service near the sa\'i exit.')],
 ['makkah','web',L('Buggy tawaf/saie ~SR100 setiap satu: scan barkod di dinding (perlu nombor Saudi) atau tempah guna WiFi hotel; hadir 45 min awal.','Tawaf/sa\'i buggy ~SR100 each: scan the wall barcode (needs a Saudi number) or book on hotel WiFi; arrive 45 min early.')],
 ['makkah','web',L('Semak kepadatan mataf & saie dalam app Nusuk; jika tinggi, tangguh 1–2 jam.','Check mataf & sa\'i density in Nusuk; if high, wait 1–2 hours.')],
 ['makkah','web',L('Buat tawaf "tinjauan" hari pertama (lewat pagi) untuk kenal laluan & pintu.','Do a "recce" tawaf on day one (late morning) to learn routes & gates.')],
 ['makkah','buku',L('Jika sesat: tenang, cari papan tanda / menara jam, tanya petugas masjid. Sentiasa tetapkan titik jumpa.','If lost: stay calm, look for signs / the clock tower, ask mosque staff. Always set a meeting point.')],
 // MADINAH
 ['madinah','fb',L('Raudhah lelaki: slot 18:00–18:29 — boleh kekal sehingga Isyak (~1 jam). Waktu rasmi lelaki: 2 pagi–Subuh & 11:20 pagi–Isyak; wanita: selepas Subuh–11 pagi & selepas Isyak–2 pagi (Jumaat berbeza).','Rawdah for men: the 18:00–18:29 slot — you may stay until Isha (~1 hour). Official hours — men: 2am–Fajr & 11:20am–Isha; women: after Fajr–11am & after Isha–2am (Fridays differ).')],
 ['madinah','fb',L('Instant Track Nusuk: simbol kilat hijau = slot baru. Mula cari ~2 jam awal; standby 1–2 minit sebelum; cuba berulang kali.','Nusuk Instant Track: a green lightning icon = new slot. Search ~2 hours ahead; be ready 1–2 min early; keep retrying.')],
 ['madinah','fb',L('Wanita (tanpa permit): pinggir Raudhah melalui pintu 32 selepas Subuh & Isyak; nampak mimbar (dikongsi jemaah). Masuk Raudhah dengan permit: dataran selatan, depan Pintu 37.','Women (without a permit): the Rawdah edge via gate 32 after Fajr & Isha; you can see the minbar (shared by pilgrims). Entering the Rawdah with a permit: southern courtyards, in front of Gate 37.')],
 ['madinah','fb',L('Ambil gambar nombor & warna pintu masjid sebagai titik jumpa. Pintu 25 (tepi Baqi\') kurang sesak untuk wanita.','Photograph gate numbers & colours as meeting points. Gate 25 (by Baqi\') is less crowded for women.')],
 ['madinah','fb',L('Ke Masjid Quba: keluar gate 309, van putih sekitar Masjid Ghamamah ~2 riyal; atau Careem Bike. Wuduk dari hotel = pahala seperti umrah.','To Quba: exit gate 309, white vans near Ghamamah mosque ~2 riyal; or Careem Bike. Wudu from your hotel = reward like Umrah.')],
 ['madinah','fb',L('Ziarah makam Nabi ﷺ lebih lapang waktu Dhuha.','Visiting the Prophet\'s ﷺ grave is easier at Dhuha time.')],
 ['madinah','web',L('Dalam Raudhah ~10 minit sahaja. Tempahan biasa sekali setiap 365 hari; Instant Track boleh digunakan bila berada dekat masjid. Batalkan slot yang tidak digunakan.','~10 minutes inside the Rawdah. Regular booking once every 365 days; Instant Track is available when you are near the mosque. Cancel slots you won\'t use.')],
 ['madinah','buku',L('Kunjungi pameran percuma di perkarangan Masjid Nabawi (Asma\'ul Husna, sirah, Al-Quran).','Visit the free exhibitions around the Prophet\'s Mosque (Names of Allah, seerah, Quran).')],
 // SIHAT
 ['sihat','fb',L('Minum zamzam "NOT COLD" — ramai kata kurang sakit tekak.','Drink "NOT COLD" Zamzam — many say it helps the throat.')],
 ['sihat','fb',L('Jangan terus mandi selepas balik masjid — rehat & sejukkan badan dulu.','Do not shower immediately after the mosque — cool down first.')],
 ['sihat','fb',L('Pakai mask: habuk kerja pembinaan sekitar dua masjid.','Wear a mask: construction dust around both mosques.')],
 ['sihat','fb',L('Hidung kering/berdarah & tumit merekah biasa berlaku — lip balm, vaseline, stokin.','Dry noses and cracked heels are common — lip balm, vaseline, socks.')],
 ['sihat','fb',L('Batuk berpanjangan selepas pulang? Beritahu doktor jika anda melawat ladang unta / minum susu unta.','Lingering cough after returning? Tell the doctor if you visited camel farms / drank camel milk.')],
 ['sihat','web',L('Garam rehidrasi setiap hari — air biasa tidak menggantikan elektrolit dalam cuaca panas. Kurangkan kopi/teh.','Rehydration salts daily — plain water does not replace electrolytes in the heat. Limit coffee/tea.')],
 ['sihat','buku',L('Urut kaki dengan minyak sebelum tidur & tukar stokin setiap hari.','Massage your feet with oil before bed & change socks daily.')],
 ['sihat','buku',L('Tidur sebentar selepas Zuhur/Asar untuk tenaga ibadah malam.','Nap after Dhuhr/Asr to save energy for night worship.')],
 ['sihat','fb',L("Basuh kurma, kismis dan buah kering sebelum dimakan.","Wash dates, raisins and dried fruit before eating.")],
 ['sihat','fb',L("Minum air dari dispenser atau zamzam; jangan masak air dari paip sinki bilik.","Drink from dispensers or Zamzam; don't boil water from the room's sink tap.")],
 // MUSIM SEJUK (Nov–Feb)
 ['sejuk','fb',L("Madinah boleh turun bawah 10°C pada waktu malam. Angin kering dan tajam — jaket nipis tidak cukup.","Madinah can drop below 10°C at night. The wind is dry and sharp — a thin jacket isn't enough.")],
 ['sejuk','fb',L("Pakai berlapis: baju thermal, jubah, kemudian jaket tahan angin. Senang buka bila masuk masjid yang berhawa dingin.","Layer up: thermal top, jubah, then a windproof jacket. Easy to remove inside the air-conditioned mosque.")],
 ['sejuk','fb',L("Waktu paling sejuk: sebelum Subuh dan lepas Isyak. Jangan keluar hotel tanpa jaket; tutup leher dan telinga.","Coldest times: before Fajr and after Isha. Don't leave the hotel without a jacket; cover your neck and ears.")],
 ['sejuk','buku',L("Lelaki dalam ihram tidak boleh pakai thermal, beanie atau stokin. Bawa kain ihram yang lebih tebal dan selimut kecil untuk dibalut.","Men in ihram can't wear thermals, beanies or socks. Bring a thicker ihram and a small blanket to wrap up.")],
 ['sejuk','buku',L("Wanita dalam ihram boleh pakai stokin tebal dan inner panas, tetapi tidak boleh pakai sarung tangan.","Women in ihram may wear thick socks and warm inners, but not gloves.")],
 ['sejuk','fb',L("Lantai masjid dan marmar dataran sangat sejuk. Pakai stokin tebal (di luar ihram bagi lelaki) dan tukar bila basah.","Mosque floors and courtyard marble get very cold. Wear thick socks (outside ihram for men) and change them when wet.")],
 ['sejuk','fb',L("Bibir merekah, tumit pecah, kulit tangan menggelupas. Pakai pelembap tanpa wangian setiap hari walaupun kulit rasa OK.","Cracked lips, split heels, peeling hands. Use fragrance-free moisturiser daily even if your skin feels fine.")],
 ['sejuk','fb',L("Minum air walaupun tidak dahaga — udara sejuk tetap mengeringkan badan.","Drink water even if you're not thirsty — cold air still dehydrates you.")],
 ['sejuk','fb',L("Cuaca sejuk buat jemaah rasa kuat dan terus paksa diri. Otot tegang dan kaki kebas lebih mudah terseliuh — rehat antara tawaf, saie dan ziarah.","Cool weather makes pilgrims feel strong and push too hard. Tight muscles and numb feet sprain easily — rest between tawaf, sa'i and ziyarah.")],
 ['sejuk','fb',L("Rasa tidak sihat? Beritahu mutawwif dan rehat di hotel. Tinggalkan ziarah jika perlu.","Feeling unwell? Tell your mutawwif and rest at the hotel. Skip a ziyarah if you need to.")],
 ['sejuk','buku',L("Jalan ke Taif dan al-Hada lebih sejuk daripada Makkah — bawa jaket.","Taif and al-Hada are colder than Makkah — bring a jacket.")],
 // KELUARGA
 ['keluarga','fb',L('Jangan lepaskan ibu bapa uzur pergi seorang — rakan sebilik yang terpaksa menjaga.','Do not send frail parents alone — roommates end up caring for them.')],
 ['keluarga','fb',L('Ibu bapa 60+: upah awal servis mutawwif + kerusi roda (~350–550 riyal) — susah cari saat akhir.','Parents 60+: book a mutawwif + wheelchair service early (~350–550 riyal) — hard to find last minute.')],
 ['keluarga','fb',L('Bawa anak: carrier untuk tawaf di dataran; stroller untuk ziarah. Suami isteri bergilir jaga anak masa Raudhah.','With kids: a carrier for tawaf; a stroller for ziyarah. Spouses take turns with kids at the Rawdah.')],
 ['keluarga','fb',L('Bawa bayi masuk Masjid Nabawi: pastikan kenyang, lampin kering & selesa.','Taking a baby into the Prophet\'s Mosque: make sure they are fed, dry & comfortable.')],
 ['keluarga','web',L('Ambil gelang keselamatan PERCUMA untuk anak/warga emas di pintu utama Masjidil Haram (nombor telefon dicetak).','Get a FREE safety wristband for kids/elderly at the main gates (your phone number is printed).')],
 ['keluarga','buku',L('Bayi berlampin yang dikendong semasa tawaf: menurut modul tempatan dianggap menanggung najis — bergilir: suami tawaf dulu, isteri jaga anak, kemudian bertukar.','Carrying a diapered baby in tawaf: local modules treat it as carrying impurity — take turns: husband first, then wife.')],
 // DUIT
 ['duit','fb',L('Harga Makkah & Madinah tidak jauh beza — beli bila jumpa, jangan habiskan masa meronda.','Prices in Makkah & Madinah are similar — buy when you see it; do not waste time browsing.')],
 ['duit','fb',L('Bawa beg troli kecil untuk barang berat (coklat, kurma). Timbang bagasi sebelum ke airport.','Bring a small trolley bag for heavy buys. Weigh luggage before the airport.')],
 ['duit','fb',L('Beri sedekah kepada cleaners masjid; ramai pesan elak peminta sedekah (didakwa sindiket).','Give to mosque cleaners; many advise avoiding beggars (alleged syndicates).')],
 ['duit','fb',L('Makan di Madinah: kedai Indonesia dekat gate 333/338, Al Romansiah (biryani), cafe Quba Front, ikan goreng Syari\' Qurban.','Food in Madinah: Indonesian stalls near gates 333/338, Al Romansiah (biryani), Quba Front cafes, fried fish at Syari\' Qurban.')],
 ['duit','fb',L('Kak Kiah Souq (Makkah): kurma & kekacang harga borong — ada 2 lokasi, beritahu pemandu yang mana.','Kak Kiah Souq (Makkah): wholesale dates & nuts — 2 locations, tell the driver which.')],
 ['duit','web',L('Makan ~200 m dari pintu masjid lebih murah; dobi di Aziziyah lebih murah dari dobi hotel.','Eat ~200 m from the gates for cheaper meals; laundries in Aziziyah beat hotel prices.')],
 ['duit','buku',L('Kurma Ajwa (paling mahal), Anbarah, Sukkari (manis), Safawi, Mabroom. Periksa kurma besar tidak berulat.','Dates: Ajwa (priciest), Anbarah, Sukkari (sweet), Safawi, Mabroom. Check large dates for worms.')],
 // HATI
 ['hati','fb',L('Tulis doa spesifik sebulan sebelum pergi — ramai "blank" selepas 10 minit di depan Kaabah.','Write specific duas a month ahead — many go "blank" after 10 minutes before the Kaabah.')],
 ['hati','fb',L('Kumpulan tawaf "berangkai" biasanya first timer yang takut terpisah — beri ruang & bersabar.','Linked tawaf groups are often first-timers afraid of separation — give space & be patient.')],
 ['hati','fb',L('Hajar Aswad & Raudhah itu sunat — jangan sampai menyakiti orang atau berasak dengan bukan mahram.','The Black Stone & Rawdah are Sunnah — do not hurt others or push against non-mahram.')],
 ['hati','fb',L('Hadkan hari untuk shopping; kurangkan media sosial — data cukup untuk keluarga, bank & Nusuk.','Limit shopping days; cut social media — enough data for family, banking & Nusuk.')],
 ['hati','fb',L('Rindu Tanah Suci selepas pulang ("umrah blues") itu normal — tanda hati yang hidup.','Missing the Holy Land after returning ("Umrah blues") is normal — a sign of a living heart.')],
 ['hati','buku',L("Jangan termakan cerita “balasan di Tanah Suci” yang menakutkan. Pergi dengan bersangka baik kepada Allah.","Don't be swayed by scary “retribution in the Holy Land” stories. Go with good thoughts of Allah.")],
 ['hati','buku',L('Senyum, beri salam, tolong angkat kerusi roda orang tua, sedekah kurma/air — amalan kecil, pahala besar.','Smile, greet, help with wheelchairs, share dates/water — small deeds, big rewards.')],
 ['hati','buku',L('Bila ditolak/dihimpit: ingat semua datang untuk ibadah. Baca "Allahumma inni a\'uzu bika minal hammi wal hazan".','When pushed: everyone came to worship. Recite "Allahumma inni a\'uzu bika minal hammi wal hazan".')]
].map((r,i)=>({id:'t'+i, cat:r[0], src:r[1], t:r[2]}));

/* ===== APA YANG BERUBAH (untuk yang lama tak pergi) ===== */
const NEWS = [
 {icon:'📱', t:L('Permit umrah Nusuk wajib','Nusuk Umrah permit is mandatory'),
  d:L('Setiap jemaah perlu permit bertarikh & bermasa dalam app Nusuk sebelum ke Masjidil Haram. Tanpa permit boleh dihalang masuk.','Every pilgrim needs a dated, timed permit in the Nusuk app before going to Masjid al-Haram. Without it you may be refused.')},
 {icon:'🌿', t:L('Raudhah: sekali setiap 365 hari, ~10 minit','Rawdah: once every 365 days, ~10 minutes'),
  d:L('Permit percuma melalui Nusuk. Tempahan biasa: sekali setiap 365 hari (permit yang tidak digunakan tetap dikira — batalkan jika tidak dapat hadir). Bila berada dekat Masjid Nabawi, boleh cuba Instant Track dalam Nusuk. Masuk melalui dataran selatan, depan Pintu 37 (Bab Makkah). Jangan beli tasreh daripada sesiapa.','Free permit via Nusuk. Regular booking: once every 365 days (an unused permit still counts — cancel if you cannot attend). When near the Prophet\'s Mosque, try Instant Track in Nusuk. Entry via the southern courtyards, in front of Gate 37 (Bab Makkah). Never buy a permit from anyone.')},
 {icon:'💉', t:L('Vaksin meningococcal ACWY wajib','Meningococcal ACWY vaccine required'),
  d:L('Untuk umur 1 tahun ke atas, sekurang-kurangnya 10 hari sebelum tiba. Vaksin lain disyorkan.','For age 1+, at least 10 days before arrival. Others recommended.')},
 {icon:'🛂', t:L('Visa pelancong boleh untuk umrah','Tourist visas can be used for Umrah'),
  d:L('Ramai jemaah DIY menggunakan visa pelancong Saudi. Namun ia tidak sah untuk masuk Makkah dalam musim haji.','Many DIY pilgrims use a Saudi tourist visa. It is not valid for entering Makkah in Hajj season.')},
 {icon:'🚄', t:L('Keretapi laju Haramain','Haramain high-speed train'),
  d:L('Makkah–Madinah ~2 j 20 min (bas 5–6 jam). Stesen di Terminal 1 Jeddah. Tempah di sar.hhr.sa; naik dibuka 60 min, ditutup 10 min sebelum bertolak.','Makkah–Madinah ~2h20 (bus 5–6h). Station at Jeddah Terminal 1. Book at sar.hhr.sa; boarding opens 60 min and closes 10 min before.')},
 {icon:'🚌', t:L('Makkah Bus SR4 & app teksi','Makkah Bus SR4 & ride apps'),
  d:L('Makkah Bus bukan lagi percuma: SR4 sehala sejak Nov 2023 (beli di app Makkah Bus atau mesin di hentian). Bas awam Makkah 24 jam dengan laluan bernombor. Careem/Uber berharga tetap — lebih selamat daripada teksi jalanan.','Makkah Bus is no longer free: SR4 one way since Nov 2023 (buy in the Makkah Bus app or at stop machines). Makkah public buses run 24h on numbered routes. Careem/Uber have fixed fares — safer than street taxis.')},
 {icon:'🛃', t:L('E-gate di Jeddah','E-gates in Jeddah'),
  d:L('Imbasan muka & cap jari mempercepat imigresen (bergantung pada kaunter).','Face & fingerprint scanning speeds up immigration (depends on counter).')},
 {icon:'🕋', t:L('Dataran mataf untuk yang berihram','Mataf courtyard for those in ihram'),
  d:L('Biasanya hanya yang berihram dibenarkan di dataran; yang lain ke tingkat atas. Kerusi roda & buggy di tingkat 1 & 2.','Usually only those in ihram are allowed in the courtyard; others go upstairs. Wheelchairs & buggies on floors 1 & 2.')},
 {icon:'👶', t:L('Stroller & gelang keselamatan','Strollers & safety wristbands'),
  d:L('Stroller tidak dibenarkan di dataran mataf. Gelang keselamatan percuma untuk anak, warga emas & OKU di pintu utama.','Strollers not allowed in the mataf courtyard. Free safety wristbands for kids, elderly & disabled at main gates.')},
 {icon:'🌐', t:L('Roaming, eSIM & Tawakkalna','Roaming, eSIM & Tawakkalna'),
  d:L('Pakej roaming telco Malaysia atau SIM/eSIM Saudi (perlu pasport). Sesetengah fungsi (Tawakkalna, buggy) perlukan nombor Saudi.','Malaysian roaming plans or a Saudi SIM/eSIM (passport needed). Some features (Tawakkalna, buggies) need a Saudi number.')},
 {icon:'🚫', t:L('Musim haji: umrah digantung','Hajj season: Umrah suspended'),
  d:L('Permit umrah Nusuk tidak dikeluarkan dari awal Zulkaedah hingga 14 Zulhijjah.','Nusuk Umrah permits are not issued from early Dhul Qa\'dah to 14 Dhul Hijjah.')}
];

/* ===== AMARAN SCAM ===== */
const SCAMS = [
 {icon:'🖤', t:L('"Khidmat" cium Hajar Aswad','"Help" to kiss the Black Stone'),
  d:L('"Ibu, mau cium Hajar Aswad?" — mereka tarik tangan, tolak jemaah lain, kemudian minta 100–1,000 riyal. Ada kes beg dibuka & duit dicuri.','"Ma\'am, want to kiss the Black Stone?" — they pull you in, shove others, then demand 100–1,000 riyal. Some bags were opened and robbed.'),
  a:L('Tolak awal. Jangan berpisah dengan kumpulan. Jangan bawa duit banyak masa tawaf.','Refuse early. Stay with your group. Carry little cash in tawaf.')},
 {icon:'♿', t:L('Penolak kerusi roda di airport','Wheelchair pushers at the airport'),
  d:L('Menolak tanpa diminta, kemudian berdiri di sebelah sehingga diberi tip besar (sampai 200 riyal).','Push without being asked, then hover until paid a big tip (up to 200 riyal).'),
  a:L('Tegas: "No, thank you". Guna petugas yang diatur agensi; troli percuma.','Be firm: "No, thank you". Use agency-arranged staff; trolleys are free.')},
 {icon:'🚕', t:L('Pemandu teksi menaikkan harga','Taxi overcharging'),
  d:L('Tambang dinaikkan 10×, atau "50 riyal" rupanya untuk seorang. Ada yang kunci kereta & mengugut.','Fares inflated 10×, or "50 riyal" turns out to be per person. Some lock the car and threaten.'),
  a:L('Guna Careem/Uber. Sahkan harga "untuk semua" sebelum naik.','Use Careem/Uber. Confirm the price "for everyone" before boarding.')},
 {icon:'🎭', t:L('"Ali from London" di Clock Tower','"Ali from London" at the Clock Tower'),
  d:L('Mengaku beg hilang, minta dibelikan makanan & barang di Panda Mart (~400 SAR).','Claims his bag is lost, asks you to buy food & items at Panda Mart (~400 SAR).'),
  a:L('Jangan layan. Arahkan ke pegawai keselamatan.','Do not engage. Point them to security.')},
 {icon:'📿', t:L('Ragut di Masjid Ji\'ranah','Snatching at Ji\'ranah mosque'),
  d:L('Baju dikotorkan dengan coklat, seorang "tolong" basuh di sinki, rakannya membuka rantai.','Clothes smeared with chocolate, one "helps" clean at the sink while a partner unclasps your necklace.'),
  a:L('Jangan pakai emas. Berhati-hati waktu sesak.','Do not wear gold. Be alert in crowds.')},
 {icon:'🔳', t:L('Gambar barcode Raudhah','Photographing Rawdah barcodes'),
  d:L('Di sekitar pintu 367, orang buat-buat tanya slot sambil cuba ambil gambar QR anda.','Around gate 367, people ask about your slot while trying to photograph your QR.'),
  a:L('Jangan tunjuk QR kepada orang tidak dikenali.','Never show your QR to strangers.')},
 {icon:'💧', t:L('"Tolong" isi zamzam','"Help" filling Zamzam'),
  d:L('Petugas tidak rasmi ambil bekas anda dengan kasar, isi, kemudian minta wang.','Unofficial helpers grab your container, fill it, then demand money.'),
  a:L('Tolak dengan sopan; isi sendiri di paip zamzam.','Politely refuse; fill it yourself at the taps.')},
 {icon:'📸', t:L('Gambar polaroid di Jabal Rahmah','Polaroids at Jabal Rahmah'),
  d:L('Tawar SR10 sekeping, kemudian ambil 5 keping & paksa bayar SR50.','Offer SR10 per photo, then take 5 and demand SR50.'),
  a:L('Jangan setuju; nyatakan dengan jelas "tidak".','Decline clearly.')},
 {icon:'🎫', t:L('Penjual tasreh Raudhah / Nusuk','Rawdah permit sellers'),
  d:L('Menjual permit SAR90–200. Permit rasmi PERCUMA; membeli menyokong kecurian data Nusuk.','Sell permits for SAR90–200. Official permits are FREE; buying fuels Nusuk data theft.'),
  a:L('Tempah sendiri dalam Nusuk sahaja.','Book only yourself in Nusuk.')},
 {icon:'🏢', t:L('Agensi tidak berlesen / lari','Unlicensed or absconding agencies'),
  d:L('Banyak kes jemaah tidak diterbangkan walaupun bayar penuh, atau refund tergantung.','Many pilgrims were not flown despite paying in full, or refunds stalled.'),
  a:L('Semak lesen umrah agensi dengan MOTAC (lesen umrah dikeluarkan MOTAC, bukan Tabung Haji); simpan semua bukti bayaran.','Check the agency\'s Umrah licence with MOTAC (Umrah licences come from MOTAC, not Tabung Haji); keep all payment proof.')},
 {icon:'🍫', t:L('Barang tiruan','Counterfeit goods'),
  d:L('Coklat "Konafetto" tiruan (nama hampir sama) dijual sebagai "paling murah".','Fake "Konafetto" chocolate (near-identical name) sold as "cheapest".'),
  a:L('Baca pembungkusan dengan teliti.','Read packaging carefully.')}
];

/* ===== FRASA ARAB RINGKAS ===== */
const PHRASES = [
 ['السَّلَامُ عَلَيْكُمْ','Assalamu \'alaikum',L('Salam sejahtera','Peace be upon you')],
 ['شُكْرًا','Syukran',L('Terima kasih','Thank you')],
 ['جَزَاكَ اللَّهُ خَيْرًا','Jazakallahu khairan',L('Semoga Allah membalas kebaikan','May Allah reward you')],
 ['نَعَم / لَا','Na\'am / La',L('Ya / Tidak','Yes / No')],
 ['بِكَم؟','Bikam?',L('Berapa harganya?','How much?')],
 ['غَالِي','Ghali',L('Mahal','Expensive')],
 ['أَيْنَ الْحَمَّام؟','Ainal hammam?',L('Di mana tandas?','Where is the toilet?')],
 ['بَابِ ...','Bab ...',L('Pintu (nombor) ...','Gate (number) ...')],
 ['مُسْتَشْفَى','Mustasyfa',L('Hospital','Hospital')],
 ['دَوَاء / صَيْدَلِيَّة','Dawa\' / Saidaliyyah',L('Ubat / Farmasi','Medicine / Pharmacy')],
 ['مَاء','Ma\'',L('Air','Water')],
 ['طَرِيق','Toriq!',L('"Jalan / beri laluan!" — laungan petugas','"Move on / make way!" — staff call')],
 ['يَا حَاجّ / يَا حَاجَّة','Ya Hajj / Ya Hajjah',L('Panggilan kepada jemaah (lelaki/wanita)','Addressing a pilgrim (man/woman)')],
 ['مَفْقُود','Mafqud',L('Hilang (orang/barang)','Lost (person/item)')],
 ['سَاعِدْنِي','Sa\'idni',L('Tolong saya','Help me')],
 ['شُوَيّ شُوَيّ','Syuwayya syuwayya',L('Perlahan-lahan','Slowly')]
];

/* ===== NOMBOR PENTING ===== */
const NUMBERS = [
 ['911',L('Kecemasan bersepadu (Makkah, Madinah & wilayah utama)','Unified emergency (Makkah, Madinah & major regions)')],
 ['997',L('Ambulans (Bulan Sabit Merah Saudi)','Ambulance (Saudi Red Crescent)')],
 ['999',L('Polis','Police')],
 ['998',L('Bomba','Fire')],
 ['1966',L('Kementerian Haji & Umrah — pertanyaan & aduan (dalam Saudi)','Ministry of Hajj & Umrah — enquiries & complaints (in Saudi)')],
 ['+966 920002814',L('Kementerian Haji & Umrah (dari luar Saudi)','Ministry of Hajj & Umrah (from abroad)')],
 ['937',L('Kementerian Kesihatan Saudi — nasihat perubatan & laporan kesihatan (24 jam)','Saudi Ministry of Health — medical advice & health reports (24h)')],
 ['+966 12 672 7740',L('Konsulat Jeneral Malaysia, Jeddah (pasport hilang, bantuan konsular). Juga +966 12 672 8019 · mwjeddah@kln.gov.my · Ahad–Khamis 8 pagi–3 petang','Consulate General of Malaysia, Jeddah (lost passport, consular help). Also +966 12 672 8019 · mwjeddah@kln.gov.my · Sun–Thu 8am–3pm')],
 ['+966 57 309 9589',L('Konsulat Malaysia Jeddah — talian 24 jam (Bilik Operasi)','Malaysian Consulate Jeddah — 24-hour line (Operations Room)')],
 ['+966 11 488 7100',L('Kedutaan Besar Malaysia, Riyadh. Juga +966 11 488 7098','Embassy of Malaysia, Riyadh. Also +966 11 488 7098')],
 ['8001111935',L('Bimbingan agama Masjid Nabawi (soalan fiqh, percuma 24 jam)','Prophet\'s Mosque religious guidance (fiqh questions, free 24h)')],
 ['8001222100',L('Bimbingan agama Masjidil Haram (soalan fiqh, percuma)','Masjid al-Haram religious guidance (fiqh questions, free)')],
 ['8001222400',L('Bimbingan agama Masjidil Haram — talian bersepadu (percuma)','Masjid al-Haram religious guidance — unified line (free)')]
];

/* ===== TEMPAT MUSTAJAB DOA ===== */
const MUSTAJAB = [
 L('Multazam','Multazam'), L('Hijr Ismail (di bawah Mizab)','Hijr Ismail (under the Mizab)'), L('Belakang Maqam Ibrahim','Behind Maqam Ibrahim'),
 L('Antara Rukun Yamani & Hajar Aswad','Between the Yemeni Corner & Black Stone'), L('Ketika minum zamzam','While drinking Zamzam'),
 L('Di atas Safa & Marwah','On Safa & Marwah'), L('Ketika pertama kali melihat Kaabah','On first seeing the Kaabah'),
 L('Raudhah, Masjid Nabawi','The Rawdah, Prophet\'s Mosque'), L('Antara azan & iqamah','Between adhan & iqamah'),
 L('Selepas solat fardu & sepertiga akhir malam','After fard prayers & the last third of the night')
];
