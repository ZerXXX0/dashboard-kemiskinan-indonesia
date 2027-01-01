# Pembagian Tugas Kelompok

Proyek akhir Visualisasi Data: dashboard [Kemiskinan di Indonesia menurut Provinsi](README.md).

Setiap anggota memegang satu bagian dashboard, satu bagian laporan, dan sekitar 2 menit dari 10 menit presentasi. Dashboard sudah berjalan, jadi "memegang" kode berarti memahami, menguji, memperbaiki bila perlu, dan bisa menjelaskannya saat ditanya dosen.

## Ringkasan

| No | Nama (NIM) | Peran | Bagian laporan | Slide |
|---|---|---|---|---|
| 1 | Nama 1 (NIM) | Data dan koordinator | 1. Pendahuluan, 2. Dataset | 1–2 |
| 2 | Nama 2 (NIM) | Grafik tren | 3. Visualisasi (line) | 3 |
| 3 | Nama 3 (NIM) | Grafik peringkat dan filter | 3. Visualisasi (bar), 4. Interaktif & Animasi | 4 |
| 4 | Nama 4 (NIM) | Grafik pulau dan kota-desa | 3. Visualisasi (doughnut, scatter) | 5–6 |
| 5 | Nama 5 (NIM) | Desain dan deployment | 5. Deployment, 6. Kesimpulan | 7–8 |

## Anggota 1: Data dan koordinator

**Kode:** `data.js`; di `app.js`: `hitungNaik`, `teksSelisih`, `perbaruiKpi`, `perbaruiTabel`

- [ ] Cocokkan angka di `data.js` dengan tabel BPS
- [ ] Uji kartu KPI, animasi count-up, dan tabel data
- [ ] Tulis laporan bagian Pendahuluan dan Dataset (sumber, jumlah baris, variabel)
- [ ] Buat slide 1–2: judul, topik, dan data
- [ ] Pantau progres anggota lain dan checklist pengumpulan

**Harus bisa menjelaskan:** arti persentase penduduk miskin (P0), struktur `data.js`, dan mengapa jumlah provinsi berubah dari 34 menjadi 38 mulai 2024.

## Anggota 2: Grafik tren (line)

**Kode:** di `app.js`: `garisTren`, `grafikTren`, `perbaruiTren`

- [ ] Uji tooltip, klik legenda, dan penanda tahun terpilih
- [ ] Tulis laporan grafik tren: screenshot, penjelasan, dan insight
- [ ] Buat slide 3: tren kemiskinan 2015–2026
- [ ] Gabungkan semua bagian laporan menjadi satu PDF (4–6 halaman)

**Harus bisa menjelaskan:** mengapa memakai line chart, perubahan tren total, kota, dan desa, serta mengapa angka Papua sebelum dan sesudah 2024 tidak bisa dibandingkan langsung.

## Anggota 3: Grafik peringkat (bar) dan filter

**Kode:** di `app.js`: `grafikPeringkat`, `perbaruiPeringkat`, `isiPilihanWilayah`, `pilihWilayah`, `pilihTahun`, `perbaruiSemua`

- [ ] Uji filter tahun, filter wilayah, tombol atur ulang, dan klik batang
- [ ] Uji perpindahan ke tahun sebelum 2024 saat provinsi baru Papua sedang dipilih
- [ ] Tulis laporan grafik peringkat serta bagian Interaktif & Animasi
- [ ] Buat slide 4: peringkat provinsi
- [ ] Pimpin demo langsung saat presentasi

**Harus bisa menjelaskan:** bagaimana satu pilihan filter memperbarui semua grafik, dan arti warna pada batang.

## Anggota 4: Grafik pulau (doughnut) dan kota-desa (scatter)

**Kode:** di `app.js`: `WARNA_PULAU`, `grafikPulau`, `perbaruiPulau`, `grafikKotaDesa`, `labelSebar`, `perbaruiKotaDesa`

- [ ] Uji tooltip, legenda, dan klik titik pada scatter
- [ ] Tulis laporan kedua grafik: screenshot, penjelasan, dan insight
- [ ] Buat slide 5–6: sebaran per pulau dan perbandingan kota-desa
- [ ] Gabungkan semua slide menjadi satu file (maks. 8 slide, PDF atau PPTX)

**Harus bisa menjelaskan:** beda jumlah dan persentase penduduk miskin, arti garis putus-putus pada scatter, dan mengapa DKI Jakarta tidak muncul di sana.

## Anggota 5: Desain dan deployment

**Kode:** `index.html`, `style.css`, `README.md`; di `app.js`: `WARNA` dan pengaturan umum Chart.js

- [ ] Uji tampilan di HP dan laptop
- [ ] Pastikan URL Vercel aktif dan memuat versi terbaru
- [ ] Pastikan repository GitHub publik
- [ ] Isi nama dan NIM kelima anggota di `README.md`
- [ ] Tulis laporan bagian Deployment (dengan screenshot URL aktif) dan Kesimpulan
- [ ] Buat slide 7–8: deployment dan kesimpulan

**Harus bisa menjelaskan:** langkah deployment, struktur halaman, dan cara layout menyesuaikan layar HP.

## Tugas semua anggota

- [ ] Kirim bagian laporan ke Anggota 2 dan slide ke Anggota 4 paling lambat hari ke-12
- [ ] Isi deklarasi penggunaan AI masing-masing; jika memakai AI, lampirkan screenshot prompt dan responsnya
- [ ] Ikut latihan presentasi minimal satu kali, maksimal 10 menit
- [ ] Bisa menjelaskan kode dan insight bagian sendiri

Bagian AI pada soal menyebut "notebook", padahal proyek ini berbentuk web. Anggota 1 menanyakan ke dosen di mana deklarasi harus dilampirkan.

## Aturan kerja di Git

1. Buat branch sendiri, misalnya `grafik-tren`.
2. Ubah hanya bagian yang dipegang. `app.js` dipakai bersama, jadi beri tahu pemilik bagian lain sebelum mengubah kodenya.
3. Ambil perubahan terbaru dari `master` sebelum merge, lalu merge satu per satu.
4. Setelah merge, buka dashboard dan cek semua grafik masih berjalan.

## Jadwal pengumpulan

| Dokumen | Batas waktu | Penanggung jawab |
|---|---|---|
| Checkpoint progres ke dosen | Hari 7 | Anggota 1 |
| URL dashboard live | Hari 14 | Anggota 5 |
| Repository GitHub dan README | Hari 14 pagi, sebelum presentasi | Anggota 5 |
| Laporan PDF ke LMS | Hari 14 pagi | Anggota 2 |
| Slide presentasi | Hari 14, saat presentasi | Anggota 4 |
