# Teman Umrah

Panduan umrah interaktif dalam Bahasa Melayu dan Inggeris. Ia boleh dipasang di telefon sebagai app (PWA) dan digunakan tanpa internet.

**Buka app:** https://azizdigital.github.io/teman-umrah/

## Kandungan app

- Panduan langkah umrah, doa beserta audio
- Senarai: Persiapan (tugasan ikut masa), Barang (kuantiti ikut tempoh trip & dobi) dan Hari bertolak (5 perjalanan, jadual tarikh, semakan akhir beg)
- Ziarah & Sirah: 81 tempat di Makkah, Taif, Madinah, Badar dan Al-'Ula, peta Hijrah, dan Pasport Ziarah
- Belajar: jamak & qasar, solat dalam kenderaan, solat jenazah, sujud tilawah, Bahasa Arab mudah
- Mod Tanah Suci: kaunter tawaf & saie, kiblat, kecemasan
- 3 tema warna; data pengguna disimpan dalam peranti sahaja

## Cara pasang di telefon

- **iPhone / iPad:** buka pautan di atas dalam Safari, tekan **Kongsi**, kemudian pilih **Add to Home Screen**.
- **Android:** buka pautan dalam Chrome, tekan menu **⋮**, kemudian pilih **Install app**.

Pada kali pertama dibuka (dengan internet), app memuat turun semua foto dan audio (~15 MB) ke dalam peranti. Bar kemajuan menunjukkan status muat turun. Selepas itu app berfungsi sepenuhnya tanpa internet.

## Struktur repo

| Folder / fail | Kegunaan |
| --- | --- |
| `docs/` | App siap guna yang diterbitkan oleh GitHub Pages. Jangan edit terus; folder ini dijana semula. |
| `src/` | Kod sumber: HTML, CSS, data (doa, langkah, ziarah, dll.) dan logik app |
| `media/` | Foto, audio dan gambar ayat asal (resolusi penuh) |
| `build_pwa.py` | Bina `docs/`: optimumkan foto, jana ikon, manifest, service worker dan senarai aset |
| `build.py` | Bina versi satu fail `dist/Teman_Umrah.html` (`--embed` untuk benamkan semua media) |
| `tests/` | Ujian automatik (Playwright) |

## Kemas kini app

1. Ubah fail dalam `src/` atau tambah media dalam `media/`.
2. Naikkan `APP_VER` dalam `src/app.js` jika perlu.
3. Jalankan `python3 build_pwa.py`.
4. Commit dan push. GitHub Pages akan menerbitkan versi baru dalam beberapa minit.

App dikemas kini **secara automatik** untuk semua pengguna (termasuk yang pasang di skrin utama): bila app dibuka atau dikembalikan ke skrin dan ada internet, versi baru dipasang dan app dimuat semula sendiri. Data pengguna tidak terjejas. Dalam Tetapan masih ada butang **Semak versi baru** dan **Paksa kemas kini**. Foto dan audio yang berubah sahaja akan dimuat turun semula.

## Ujian

```bash
pip install playwright pillow && python3 -m playwright install chromium
python3 build.py && python3 tests/objscan.py     # semak semua skrin (BM & EN)
python3 tests/check_test.py                         # 3 checklist (migrasi, kuantiti, jadual, semakan akhir)
python3 build_pwa.py && python3 tests/pwa_test.py # muat turun offline, mod tanpa internet
python3 tests/force_update_test.py                  # kemas kini automatik dari versi dalam git HEAD
```

## Kredit & lesen

- **Foto:** Wikimedia Commons (CC BY / CC BY-SA / domain awam) dan Unsplash. Senarai penuh pengkarya dan lesen ada dalam app (Tetapan → Kredit foto). Foto telah diubah saiz.
- **Audio:** Hisn al-Muslim (domain awam), EveryAyah.com (Mishary Rashid Alafasy), dan JpnMuslim *Do'a & Manasik Haji dan Umrah* (CC BY-NC-ND 4.0). Kerana lesen JpnMuslim, **app ini tidak boleh dijual atau digunakan untuk tujuan komersial**.
- Kandungan agama ialah ringkasan untuk panduan dan bukan fatwa. Untuk hukum, rujuk ustaz atau mutawwif.

Teman Umrah — Aziz Mohamad
