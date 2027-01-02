# Kemiskinan di Indonesia menurut Provinsi

> Tingkat dan jumlah penduduk miskin di 38 provinsi Indonesia tahun 2015–2026 (kondisi Maret), dari data Badan Pusat Statistik (BPS).

🌐 Demo: https://dashboard-kemiskinan-indonesia.vercel.app

## Isi Dashboard
- Peta tingkat kemiskinan (choropleth): 38 provinsi, dengan pemutar tahun 2015–2026
- Tren kemiskinan (line): persentase penduduk miskin per tahun, untuk total, perkotaan, dan perdesaan
- Tingkat kemiskinan per provinsi (bar): peringkat provinsi, dengan angka Indonesia sebagai pembanding
- Tempat tinggal penduduk miskin (doughnut): pembagian jumlah penduduk miskin menurut kelompok pulau
- Kemiskinan kota dan desa (scatter): tingkat kemiskinan perkotaan dan perdesaan tiap provinsi
- Korelasi antarprovinsi (scatter): tingkat kemiskinan dibandingkan garis kemiskinan, P1, P2, atau Gini Ratio
- Tren garis kemiskinan (line): batas pengeluaran minimum perkotaan dan perdesaan
- Angka utama (KPI) dan tabel data
- Fitur interaktif: tooltip, filter tahun dan wilayah, klik batang, titik, atau peta untuk memilih provinsi, klik legenda untuk menyembunyikan data, pilihan indikator pembanding
- Animasi: entrance Chart.js, angka KPI count-up, CSS fade-in, pemutar peta per tahun

## Sumber Data
Enam tabel Badan Pusat Statistik (BPS), semuanya menurut provinsi dan daerah:

- [Persentase Penduduk Miskin (P0)](https://www.bps.go.id/id/statistics-table/2/MTkyIzI=/persentase-penduduk-miskin--p0--menurut-provinsi-dan-daerah.html)
- [Jumlah Penduduk Miskin (Ribu Jiwa)](https://www.bps.go.id/id/statistics-table/2/MTg1IzI=/jumlah-penduduk-miskin--ribu-jiwa--menurut-provinsi-dan-daerah.html)
- [Garis Kemiskinan (Rupiah/Kapita/Bulan)](https://www.bps.go.id/id/statistics-table/2/MTk1IzI=/garis-kemiskinan--rupiah-kapita-bulan--menurut-provinsi-dan-daerah.html)
- [Indeks Kedalaman Kemiskinan (P1)](https://www.bps.go.id/id/statistics-table/2/NTAzIzI=/indeks-kedalaman-kemiskinan--p1--menurut-provinsi-dan-daerah.html)
- [Indeks Keparahan Kemiskinan (P2)](https://www.bps.go.id/id/statistics-table/2/NTA0IzI=/indeks-keparahan-kemiskinan--p2--menurut-provinsi-dan-daerah.html)
- [Gini Ratio](https://www.bps.go.id/id/statistics-table/2/OTgjMg==/gini-ratio-menurut-provinsi-dan-daerah.html)

Diakses 31 Desember 2026 dan 1 Januari 2027. Batas provinsi untuk peta berasal dari Badan Informasi Geospasial (BIG), lewat [dmxsan/indonesia-admin-boundaries](https://github.com/dmxsan/indonesia-admin-boundaries) versi v2026.06.

Catatan: data tersedia untuk 34 provinsi sampai 2023 dan 38 provinsi mulai 2024, setelah pemekaran Papua. DKI Jakarta tidak memiliki angka perdesaan.

## Cara Jalankan di Lokal
Buka `index.html` langsung melalui browser atau jalankan dengan Live Server. Server HTTP membaca `data.csv`, sedangkan pembukaan langsung memakai salinan lokal `data-lokal.js`. Chart.js dimuat dari CDN.

## Struktur File
- `index.html`: halaman utama
- `style.css`: tampilan
- `data.csv`: dataset utama (P0 dan jumlah penduduk miskin), dibaca lewat HTTP
- `data-lokal.js`: salinan `data.csv` untuk membuka dashboard tanpa server
- `data_korelasi_bps.csv` dan `data_korelasi.js`: dataset konteks (garis kemiskinan, P1, P2, Gini Ratio); dashboard memuat versi `.js`
- `data.js`: pemuatan data dan skrip dashboard
- `dashboard-umum.js`: konfigurasi dan fungsi bersama
- `app.js`: grafik tren, pulau, kota–desa, dan konteks, serta KPI, tabel, dan pembaruan dashboard
- `grafik-peringkat.js` dan `filter.js`: grafik peringkat, filter, dan atur ulang
- `peta.js` dan `peta-data.js`: peta, pemutar tahun, dan batas wilayah
- `ui.js`: keterangan filter aktif dan pesan kegagalan pemuatan grafik
- `assets/`: favicon dan foto dokumenter
- `deliverables/`: laporan, slide, dan skrip presentasi
- `AI Declaration/`: lembar deklarasi penggunaan AI

## Teknologi
- Chart.js, chartjs-plugin-datalabels, dan chartjs-chart-geo (visualisasi)
- HTML + CSS + JavaScript
- Vercel (deployment)

## Kredit Foto
Foto dokumenter oleh Jonathan McIntosh, 2004, dari Wikimedia Commons, lisensi [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).

## Anggota
- Muhammad Ghozy Abdurrahman (103012330264)
- Damar Wahyu Suwarno (103012300090)
- M Dani Riadi (103012300341)
- Aisya Zahra (103012330069)
- Ilham Bashthotan (103012300035)
