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

## Struktur proyek

```text
dashboard-kemiskinan-indonesia/
├── index.html          ← kerangka halaman, filter, KPI, <canvas>, tabel, footer (110 baris)
├── style.css           ← tampilan, layout grid, animasi fade-in, responsif HP (140 baris)
├── data.js             ← data BPS: TAHUN, INDONESIA, PROVINSI (50 baris)
├── app.js              ← logika Chart.js, KPI, tabel, dan filter (400 baris)
├── README.md           ← dokumentasi repository & demo Vercel (42 baris)
├── JOBDESC.md          ← pembagian tugas kelompok
└── Final_Project.pdf   ← soal dan ketentuan proyek akhir
```

### Posisi baris kode per anggota

| Anggota | File & bagian | Baris |
|---|---|---|
| 1 | `data.js` (`TAHUN`, `INDONESIA`, `PROVINSI`) | `1–50` (`TAHUN`: 7, `INDONESIA`: 9, `PROVINSI`: 11–50) |
| 1 | `app.js` (`hitungNaik`, `teksSelisih`) | `224–245`, `247–254` |
| 1 | `app.js` (`perbaruiKpi`, `perbaruiTabel`) | `257–265`, `341–359` |
| 2 | `app.js` (`garisTren`, `grafikTren`) | `59–73`, `75–94` |
| 2 | `app.js` (`perbaruiTren`) | `267–282` |
| 3 | `app.js` (`grafikPeringkat`, `perbaruiPeringkat`) | `97–130`, `284–302` |
| 3 | `app.js` (`perbaruiSemua`, `isiPilihanWilayah`, `pilihWilayah`, `pilihTahun`) | `361–369`, `372–377`, `379–383`, `385–390` |
| 3 | `app.js` (event listener filter & inisialisasi awal) | `392–400` |
| 4 | `app.js` (`WARNA_PULAU`, `PULAU`) | `14–22` |
| 4 | `app.js` (`grafikPulau`, `grafikKotaDesa`, `labelSebar`) | `133–162`, `165–214`, `217–220` |
| 4 | `app.js` (`perbaruiPulau`, `perbaruiKotaDesa`) | `304–319`, `321–339` |
| 5 | `index.html`, `style.css`, `README.md` | `1–110`, `1–140`, `1–42` |
| 5 | `app.js` (`WARNA`, pengaturan umum Chart.js) | `3–12`, `38–49` |
| Bersama | `app.js` (`TANPA_GERAK`, `pilihan`, helper format/cari, `sumbuPersen`, `nilaiKpi`) | `23–36`, `51–56`, `223` |

### Urutan pengerjaan

1. **Anggota 1 — Data & koordinator:** Validasi angka dan struktur `data.js` (`TAHUN`, `INDONESIA`, `PROVINSI`) serta uji kartu KPI dan tabel. Semua grafik bergantung pada file ini.
2. **Anggota 5 — Layout & dasar (awal):** Pastikan kerangka `index.html`, `style.css`, `WARNA`, dan pengaturan umum Chart.js sudah stabil sebelum grafik diubah.
3. **Anggota 2, 3, dan 4 — Grafik & filter (paralel di branch masing-masing):**
   - Ketiganya bisa bekerja bersamaan karena memegang fungsi berbeda di `app.js`.
   - Saat **merge ke `master`**, lakukan satu per satu dengan urutan: **Anggota 3** (filter & `perbaruiSemua`) → **Anggota 2** (grafik tren) → **Anggota 4** (grafik pulau & kota-desa), agar perubahan filter lebih dulu masuk sebelum grafik lain dicek.
4. **Finalisasi dokumen & deploy:**
   - Semua anggota kirim bagian laporan ke **Anggota 2** dan slide ke **Anggota 4** paling lambat hari ke-12.
   - **Anggota 2** menggabungkan laporan PDF (4–6 halaman); **Anggota 4** menggabungkan slide (maks. 8 slide).
   - **Anggota 5** melengkapi 5 nama/NIM di `README.md`, memastikan URL Vercel memuat versi terbaru, dan melampirkan screenshot URL aktif di laporan.
   - **Anggota 1** melakukan pengecekan akhir semua checklist sebelum pengumpulan dan presentasi.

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
