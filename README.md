# Kemiskinan di Indonesia menurut Provinsi

> Tingkat dan jumlah penduduk miskin di 38 provinsi Indonesia tahun 2015–2026 (kondisi Maret), dari data Badan Pusat Statistik (BPS).

🌐 Demo: https://dashboard-kemiskinan-indonesia.vercel.app

## Isi Dashboard
- Chart 1: Tren kemiskinan (line): persentase penduduk miskin per tahun, untuk total, perkotaan, dan perdesaan
- Chart 2: Tingkat kemiskinan per provinsi (bar): peringkat provinsi, dengan angka Indonesia sebagai pembanding
- Chart 3: Tempat tinggal penduduk miskin (doughnut): pembagian jumlah penduduk miskin menurut kelompok pulau
- Chart 4: Kemiskinan kota dan desa (scatter): tingkat kemiskinan perkotaan dan perdesaan tiap provinsi
- Fitur interaktif: tooltip, filter tahun dan wilayah, klik batang atau titik untuk memilih provinsi, klik legenda untuk menyembunyikan data
- Animasi: entrance Chart.js, angka KPI count-up, CSS fade-in

## Sumber Data
- Nama dataset: Persentase Penduduk Miskin (P0) Menurut Provinsi dan Daerah, BPS
- URL sumber: https://www.bps.go.id/id/statistics-table/2/MTkyIzI=/persentase-penduduk-miskin--p0--menurut-provinsi-dan-daerah.html
- Nama dataset: Jumlah Penduduk Miskin (Ribu Jiwa) Menurut Provinsi dan Daerah, BPS
- URL sumber: https://www.bps.go.id/id/statistics-table/2/MTg1IzI=/jumlah-penduduk-miskin--ribu-jiwa--menurut-provinsi-dan-daerah.html
- Diakses: 31 Desember 2026

Catatan: data tersedia untuk 34 provinsi sampai 2023 dan 38 provinsi mulai 2024, setelah pemekaran Papua. DKI Jakarta tidak memiliki angka perdesaan.

## Cara Jalankan di Lokal
Buka `index.html` langsung melalui browser atau jalankan dengan Live Server. Server HTTP membaca `data.csv`, sedangkan pembukaan langsung memakai salinan lokal `data-lokal.js`. Chart.js dimuat dari CDN.

## Struktur File
- `index.html`: halaman utama
- `style.css`: tampilan
- `data.csv`: dataset BPS yang digunakan melalui HTTP
- `data-lokal.js`: salinan dataset untuk membuka dashboard tanpa server
- `data.js` dan `dashboard-umum.js`: pemuatan data, konfigurasi, dan fungsi bersama
- `app.js`: grafik lain, KPI, tabel, dan pembaruan dashboard
- `grafik-peringkat.js` dan `filter.js`: grafik peringkat, filter, dan reset
- `uji-anggota-3.html`: halaman uji grafik peringkat dan filter
- `ui.js`: konteks filter dan pesan kegagalan pemuatan grafik
- `assets/`: favicon serta foto dokumenter dengan sumber di bagian lisensi

## Teknologi
- Chart.js dan chartjs-plugin-datalabels (visualisasi)
- HTML + CSS + JavaScript
- Vercel (deployment)

## Anggota
- Nama 1 (NIM)
- Nama 2 (NIM)
- Nama 3 (NIM)
- Nama 4 (NIM)
- Nama 5 (NIM)
