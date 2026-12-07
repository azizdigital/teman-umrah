/* ===== GAMBAR (folder foto/) =====
   Semua gambar pilihan. Jika fail tiada, app papar ilustrasi warna (fallback).
   f = nama fail, e = emoji fallback, g = warna fallback, t = kapsyen
*/
const FOTO_HERO = [
 {f:'hero-1-kaabah.jpg',      e:'🕋', t:L('Kaabah, Masjidil Haram','The Kaabah, Masjid al-Haram')},
 {f:'hero-2-nabawi.jpg',      e:'🕌', t:L('Masjid Nabawi, Madinah','The Prophet\'s Mosque, Madinah')},
 {f:'hero-3-makkah-malam.jpg',e:'🌙', t:L('Makkah waktu malam','Makkah at night')},
 {f:'hero-4-saie.jpg',        e:'⛰️', t:L('Mas\'a — tempat saie','The Mas\'a — sa\'i area')},
 {f:'hero-5-doa.jpg',         e:'🤲', t:L('Berdoa di Tanah Suci','Praying in the Holy Land')}
];
const FOTO_STEP = {
 s1:'step-1-ihram.jpg', s2:'step-2-miqat.jpg', s3:'step-3-perjalanan.jpg', s4:'step-4-masuk-masjid.jpg', s5:'step-5-tawaf.jpg',
 s6:'step-6-maqam-zamzam.jpg', s7:'step-7-saie.jpg', s8:'step-8-tahallul.jpg', s9:'step-9-selesai.jpg'
};
const FOTO_PLACE = {
 kaabah:{1:'tempat-hajar-aswad.jpg',2:'tempat-pintu-kaabah.jpg',3:'tempat-multazam.jpg',5:'tempat-mizab.jpg',6:'tempat-hijr-ismail.jpg',8:'tempat-rukun-yamani.jpg',9:'tempat-maqam-ibrahim.jpg'},
 saie:{1:'tempat-safa.jpg',2:'tempat-marwah.jpg',3:'tempat-lampu-hijau.jpg'},
 nabawi:{2:'tempat-raudhah.jpg',3:'tempat-mimbar.jpg',4:'tempat-kubah-hijau.jpg',6:'tempat-baqi.jpg',7:'tempat-payung-nabawi.jpg'}
};
const FOTO_SITES = [
 {f:'tempat-quba.jpg',        e:'🕌', t:L('Masjid Quba','Quba Mosque'), d:L('Masjid pertama dibina Nabi ﷺ. Berwuduk dari hotel & solat di sini = pahala seperti umrah.','The first mosque built by the Prophet ﷺ. Wudu at your hotel & pray here = reward like Umrah.')},
 {f:'tempat-uhud.jpg',        e:'⛰️', t:L('Bukit Uhud','Mount Uhud'), d:L('Medan perang Uhud & makam para syuhada termasuk Saidina Hamzah.','Site of the Battle of Uhud & the martyrs\' graves including Hamzah.')},
 {f:'tempat-qiblatain.jpg',   e:'🧭', t:L('Masjid Qiblatain','Qiblatain Mosque'), d:L('Tempat arah kiblat bertukar dari Baitul Maqdis ke Kaabah.','Where the qiblah changed from Jerusalem to the Kaabah.')},
 {f:'tempat-jabal-nur.jpg',   e:'🌄', t:L('Jabal Nur & Gua Hira\'','Jabal Nur & Cave Hira\''), d:L('Tempat wahyu pertama diturunkan. Kini ada musolla & cafe di kaki bukit.','Where the first revelation came. Now has a prayer area & cafe at the foot.')},
 {f:'tempat-jabal-rahmah.jpg',e:'🏔️', t:L('Jabal Rahmah, Arafah','Jabal Rahmah, Arafah'), d:L('Biasanya dalam ziarah Makkah. Awas tawaran gambar polaroid berbayar.','Usually part of Makkah ziyarah. Beware paid polaroid offers.')},
 {f:'tempat-ladang-kurma.jpg',e:'🌴', t:L('Ladang kurma','Date farm'), d:L('Ajwa, Anbarah, Sukkari, Safawi. Kedai depan masjid kadang lebih murah.','Ajwa, Anbarah, Sukkari, Safawi. Shops near the mosque can be cheaper.')},
 {f:'tempat-baqi.jpg',        e:'🪦', t:L('Perkuburan Baqi\'','Baqi\' cemetery'), d:L('Di timur Masjid Nabawi; dibuka waktu tertentu untuk lelaki.','East of the Prophet\'s Mosque; open at set times for men.')},
 {f:'tempat-payung-nabawi.jpg',e:'☂️', t:L('Payung gergasi Nabawi','Nabawi giant umbrellas'), d:L('Terbuka waktu siang; tempat solat di dataran.','Open by day; prayer space in the courtyards.')}
];
const FOTO_DOA = {safar:'doa-perjalanan.jpg', ihram:'doa-ihram.jpg', haram:'doa-haram.jpg', saie:'doa-saie.jpg', madinah:'doa-madinah.jpg', harian:'doa-harian.jpg', all:'doa-semua.jpg', fav:'doa-semua.jpg'};
const FOTO_TIP = {persiapan:'tips-persiapan.jpg', makkah:'tips-makkah.jpg', madinah:'tips-madinah.jpg', sihat:'tips-sihat.jpg', keluarga:'tips-keluarga.jpg', duit:'tips-duit.jpg', hati:'tips-hati.jpg', all:'tips-semua.jpg'};
const FOTO_MOD = 'mod-tanah-suci.jpg';
