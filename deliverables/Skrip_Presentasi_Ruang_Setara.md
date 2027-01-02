# Skrip Presentasi Ruang Setara

Untuk `Slide_Ruang_Setara.pptx`. Batas 10 menit. Durasi di tabel adalah jatah maksimal (total 9:25); teksnya sendiri lebih pendek, kira-kira 7 menit termasuk demo, jadi ada ruang untuk jeda. Teks biasa diucapkan, teks *[miring dalam kurung siku]* adalah aksi.

| Bagian | Pembicara | Durasi | Selesai di |
|---|---|---|---|
| Slide 1–2 | Ghozy | 1:40 | 1:40 |
| Slide 3 | Ilham | 1:10 | 2:50 |
| Slide 4 | Dani | 0:55 | 3:45 |
| Slide 5–6 | Damar | 1:50 | 5:35 |
| Slide 7 | Aisya | 0:30 | 6:05 |
| Demo | Dani | 2:30 | 8:35 |
| Slide 8 | Aisya | 0:50 | 9:25 |

## Sebelum mulai

- Buka https://dashboard-kemiskinan-indonesia.vercel.app di tab terpisah dan tunggu sampai semua grafik muncul. Perlu internet.
- Atur zoom browser supaya terbaca dari belakang ruangan.
- Pastikan pengaturan "kurangi gerakan" di laptop tidak aktif, karena akan mematikan animasi.
- Siapkan screenshot atau rekaman demo sebagai cadangan jika internet bermasalah.

## Slide 1: Judul (Ghozy, 40 detik)

Selamat pagi/siang, Bapak/Ibu dan teman-teman. Kami akan mempresentasikan Ruang Setara, dashboard interaktif tentang kemiskinan di Indonesia menurut provinsi, dari 2015 sampai 2026. Saya Ghozy, bersama Ilham, Dani, Damar, dan Aisya.

Secara nasional, tingkat kemiskinan turun dari 11,22 persen menjadi 8,07 persen. Pertanyaan kami: apakah turunnya merata di semua wilayah?

## Slide 2: Data (Ghozy, 1 menit)

Semua angka kemiskinan kami ambil dari Badan Pusat Statistik, kondisi Maret setiap tahun. Ada enam tabel: persentase penduduk miskin, jumlah penduduk miskin, garis kemiskinan, kedalaman, keparahan, dan Gini Ratio. Datanya 432 baris, satu baris untuk satu wilayah pada satu tahun.

Yang perlu dipahami: persentase penduduk miskin, atau P0, adalah bagian penduduk yang pengeluarannya di bawah garis kemiskinan. Tingkat berbeda dengan jumlah. Papua Tengah tingkatnya tertinggi, 30,41 persen, tetapi orangnya sekitar 321 ribu. Jawa Timur tingkatnya 9,06 persen, tetapi orangnya 3,71 juta.

Satu catatan: mulai data 2024 jumlah provinsi menjadi 38, dari sebelumnya 34, karena pemekaran Papua.

Selanjutnya Ilham akan menjelaskan trennya.

## Slide 3: Tren (Ilham, 1 menit 10 detik)

Kami memakai grafik garis karena datanya berurutan menurut waktu. Ada tiga garis: perdesaan, total, dan perkotaan.

Dalam jangka panjang ketiganya turun. Tingkat nasional turun dari 11,22 menjadi 8,07 persen. Penurunannya tidak mulus. Dari 2019 ke 2021, yang bertepatan dengan pandemi, angkanya naik. Kenaikan itu terutama terjadi di kota, 1,20 poin, sedangkan di desa hanya 0,25 poin.

Garis desa selalu di atas garis kota. Selisihnya menyempit dari 5,92 poin menjadi 4,33 poin, tetapi belum hilang.

Itu angka nasional. Dani akan menunjukkan perbedaan antarprovinsi.

## Slide 4: Peringkat provinsi (Dani, 55 detik)

Di sini hanya ditampilkan lima provinsi tertinggi dan lima terendah pada 2026, dengan batang abu-abu sebagai angka Indonesia. Di dashboard, semua 38 provinsi tampil.

Ada 20 provinsi yang masih di atas angka nasional. Lima teratas semuanya di Tanah Papua. Jarak antara Papua Tengah, 30,41 persen, dan Bali, 3,44 persen, hampir 27 poin.

Meski begitu, ada kabar baik. Dari 32 provinsi yang wilayahnya tidak berubah, 31 mengalami penurunan sejak 2015. Pengecualiannya DKI Jakarta, yang hampir tetap: 3,93 menjadi 3,96 persen.

Damar akan melanjutkan dengan sebarannya.

## Slide 5: Peta dan donat (Damar, 1 menit)

Dua grafik ini menjawab pertanyaan yang berbeda. Peta di kiri menunjukkan tingkat kemiskinan: makin gelap, makin tinggi. Warna paling gelap berkumpul di timur, terutama di Papua.

Donat di kanan menunjukkan jumlah orang. Lebih dari separuh penduduk miskin, 52,4 persen atau sekitar 12 juta orang, tinggal di Jawa. Maluku dan Papua hanya 6,3 persen, karena penduduknya jauh lebih sedikit.

Jadi tingkat tertinggi ada di Papua, tetapi jumlah terbanyak ada di Jawa. Keduanya penting, misalnya saat menentukan sasaran program.

## Slide 6: Kota dan desa (Damar, 50 detik)

Setiap titik adalah satu provinsi. Sumbu mendatar kemiskinan kota, sumbu tegak kemiskinan desa. Garis putus-putus berarti keduanya sama, jadi titik di atas garis berarti desanya lebih miskin.

Itu terjadi di 32 dari 37 provinsi. Selisih terbesar di Papua Tengah: 39,37 persen di desa, 4,18 persen di kota. Ada lima pengecualian, misalnya Jambi. DKI Jakarta tidak muncul karena tidak punya angka perdesaan.

Selanjutnya Aisya.

## Slide 7: Dashboard (Aisya, 30 detik)

Semua grafik tadi bisa dibuka siapa saja lewat browser. Kodenya disimpan di GitHub dan di-deploy di Vercel sebagai situs statis. Setiap perubahan di branch master otomatis dipasang. Tampilannya juga menyesuaikan layar HP. Sekarang Dani akan mendemokan fiturnya.

## Demo (Dani, 2 menit 30 detik)

1. *[Buka tab dashboard, gulir ke "Indonesia dalam angka".]*
   Ini angka utama untuk 2026: tingkat kemiskinan 8,07 persen atau 22,93 juta orang, turun 0,40 poin dari 2025.
2. *[Gulir ke peta, klik "Putar". Tunggu sekitar 15 detik sambil bicara.]*
   Peta ini diputar dari 2015 sampai 2026. Skala warnanya sama untuk semua tahun, jadi perubahannya bisa dibandingkan. Bagian yang diarsir di Papua belum punya data, karena provinsi barunya baru ada mulai 2024.
3. *[Gulir ke atas, pilih Wilayah: Papua. Gulir ke grafik tren.]*
   Saat memilih satu provinsi, semua bagian ikut berubah. Di tren Papua ada garis putus-putus antara 2023 dan 2024. Penurunan di situ karena wilayahnya berubah, jadi tidak boleh dibaca sebagai kemiskinan yang berkurang.
4. *[Di grafik peringkat, klik batang Jawa Timur. Arahkan kursor ke batangnya.]*
   Grafiknya juga bisa diklik. Tooltip menampilkan 9,06 persen atau 3,71 juta orang.
5. *[Di grafik kota dan desa, klik titik paling atas, Papua Tengah.]*
   Titik di grafik sebar juga bisa dipilih.
6. *[Gulir ke "Di balik batas miskin BPS", pilih "Kesenjangan antarwarga (Gini)".]*
   Di bagian ini tingkat kemiskinan bisa dibandingkan dengan indikator lain. Dengan Gini hubungannya lemah, r = 0,17. Artinya provinsi dengan kemiskinan rendah belum tentu merata. Contohnya DKI Jakarta: kemiskinannya 3,96 persen, tetapi Gini-nya tertinggi.
7. *[Gulir ke atas, klik "Atur ulang".]*
   Tombol ini mengembalikan tahun dan wilayah ke awal. Kembali ke Aisya.

Catatan: kotak filter tidak ikut bergulir, jadi harus gulir ke atas untuk mengganti wilayah. "Atur ulang" tidak mengembalikan pilihan indikator Gini.

## Slide 8: Kesimpulan (Aisya, 50 detik)

Menjawab pertanyaan di awal: kemiskinan turun, tetapi belum merata. Hampir semua provinsi membaik, namun Papua Tengah masih 30,41 persen sementara Bali 3,44 persen, dan desa masih 10,67 persen dibandingkan kota 6,34 persen.

Kendala utama kami adalah pemekaran Papua, yang membuat data sebelum dan sesudah 2024 tidak sebanding. Karena itu kami memberi tanda putus-putus dan catatan. Ke depan, kami ingin menambahkan data kabupaten/kota, perbandingan dua provinsi, dan data kondisi September.

Terima kasih. Kami siap menerima pertanyaan.

## Cadangan tanya jawab

**Ghozy (data)**
- *Data dimuat dari mana?* Dari `data.csv`, dibaca oleh `data.js`. Jika halaman dibuka langsung dari komputer, dipakai salinannya di `data-lokal.js`.
- *Apakah angkanya sudah dicek?* Angka 2026 sudah dicocokkan dengan tabel BPS dan tidak ada selisih.

**Ilham (tren)**
- *Mengapa Papua turun tajam pada 2024?* Cakupan wilayahnya berubah setelah pemekaran, jadi tidak bisa dibandingkan langsung.
- *Bagaimana dengan garis kemiskinan?* Di kota naik dari Rp342.541 (2015) menjadi Rp692.906 (2026) per orang per bulan, secara nominal. Di dashboard angkanya ditampilkan per hari, yaitu per bulan dibagi 30.

**Dani (peringkat dan filter)**
- *Bagaimana filter bekerja?* Pilihan tahun atau wilayah disimpan, lalu `perbaruiSemua()` memperbarui semua grafik, angka, peta, dan tabel.
- *Apa arti warna batang di dashboard?* Abu-abu untuk Indonesia. Hijau tua untuk semua provinsi, atau hanya provinsi terpilih; yang lain dipudarkan.
- *Mengapa hanya 32 provinsi yang dibandingkan?* Dari 34 provinsi pada 2015, Papua dan Papua Barat dikeluarkan karena wilayahnya berubah.

**Damar (pulau, peta, kota-desa)**
- *Mengapa donat memakai jumlah, bukan persentase?* Donat menunjukkan bagian dari keseluruhan. Jumlah orang bisa dijumlahkan, sedangkan tingkat kemiskinan antarprovinsi tidak bisa.
- *Mengapa DKI Jakarta tidak ada di grafik sebar?* Tidak memiliki angka perdesaan.

**Aisya (desain dan deployment)**
- *Bagaimana tampilan di HP?* CSS memakai media query; pada lebar 820 piksel ke bawah, grafik disusun satu kolom.
- *Apa langkah deployment-nya?* Kode di GitHub, repositori dihubungkan ke Vercel, lalu setiap perubahan di `master` dipasang otomatis.
