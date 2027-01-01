// Peta tingkat kemiskinan per provinsi beserta pemutar tahun.
// Batas wilayah (PETA) berasal dari peta-data.js. Dimuat paling akhir oleh data.js, setelah filter.js.

// Nama di peta BIG yang berbeda dari "nama" di PROVINSI.
const NAMA_PETA = {
  'Daerah Istimewa Yogyakarta': 'DI Yogyakarta',
  'Daerah Khusus Ibukota Jakarta': 'DKI Jakarta',
  'Kepulauan Bangka Belitung': 'Kep. Bangka Belitung',
  'Kepulauan Riau': 'Kep. Riau',
};
const JEDA_TAHUN = 1200; // milidetik per tahun saat diputar

// ---------- Skala warna, sama untuk semua tahun ----------
const semuaPersen = PROVINSI.flatMap((p) => p.persen.total).filter((n) => n !== null);
const PERSEN_MIN = Math.min(...semuaPersen);
const PERSEN_MAKS = Math.max(...semuaPersen);

// Mencampur dua warna heksadesimal. t = 0 menghasilkan warna a, t = 1 warna b.
function campurWarna(a, b, t) {
  const kanal = (warna, k) => parseInt(warna.slice(k, k + 2), 16);
  return '#' + [1, 3, 5]
    .map((k) => Math.round(kanal(a, k) + (kanal(b, k) - kanal(a, k)) * t).toString(16).padStart(2, '0'))
    .join('');
}
// Rendah, tengah, tinggi. Warna tengah adalah WARNA.total yang dimudakan 30%, agar jarak antartingkat merata.
const TANGGA_WARNA = [WARNA.redup, campurWarna(WARNA.total, WARNA.redup, 0.3), WARNA.teks];

// Arsiran untuk provinsi tanpa data, agar tidak tertukar dengan warna terendah.
// Garisnya WARNA.teksKedua yang dimudakan 45%, supaya tidak terlalu ramai.
function buatArsiran() {
  const sisi = 6;
  const kotak = document.createElement('canvas');
  kotak.width = sisi;
  kotak.height = sisi;
  const ctx = kotak.getContext('2d');
  ctx.fillStyle = WARNA.kartu;
  ctx.fillRect(0, 0, sisi, sisi);
  ctx.strokeStyle = campurWarna(WARNA.teksKedua, WARNA.kartu, 0.45);
  ctx.beginPath();
  // Tiga garis miring, agar sambungan antarkotak tidak terputus.
  [-sisi, 0, sisi].forEach((x) => { ctx.moveTo(x - 1, sisi + 1); ctx.lineTo(x + sisi + 1, -1); });
  ctx.stroke();
  return ctx.createPattern(kotak, 'repeat');
}
const ARSIRAN = buatArsiran();

function warnaPeta(n) {
  if (n === null) return ARSIRAN;
  const t = ((n - PERSEN_MIN) / (PERSEN_MAKS - PERSEN_MIN)) * 2;
  return t <= 1
    ? campurWarna(TANGGA_WARNA[0], TANGGA_WARNA[1], t)
    : campurWarna(TANGGA_WARNA[1], TANGGA_WARNA[2], t - 1);
}

// ---------- Grafik peta (choropleth) ----------
// Kartu peta baru ditampilkan jika kedua plugin dan data batas wilayah berhasil dimuat.
const petaSiap = typeof ChartDataLabels !== 'undefined' && typeof ChartGeo !== 'undefined' && typeof PETA !== 'undefined';
el('kartu-peta').hidden = !petaSiap;

// Garis tepi provinsi terpilih digambar paling akhir, agar tidak tertutup provinsi tetangganya.
const garisTerpilih = {
  id: 'garisTerpilih',
  afterDatasetsDraw(chart) {
    const titik = chart.data.datasets[0].data[chart.data.labels.indexOf(pilihan.wilayah)];
    if (!titik) return;
    const { ctx } = chart;
    ctx.save();
    ctx.beginPath();
    chart.scales.projection.geoPath.context(ctx)(titik.feature);
    ctx.lineJoin = 'round';
    const tebalGaris = chart.width < 600 ? 1.2 : 2.5; // lebih tipis di HP, agar warnanya tidak tertutup
    // Lapisan putih di bawahnya membuat garis tetap terlihat di provinsi yang gelap.
    [[WARNA.kartu, tebalGaris * 2.4], [WARNA.teks, tebalGaris]].forEach(([warna, tebal]) => {
      ctx.strokeStyle = warna;
      ctx.lineWidth = tebal;
      ctx.stroke();
    });
    ctx.restore();
  },
};

const grafikPeta = petaSiap ? new Chart(el('grafik-peta'), {
  type: 'choropleth',
  data: {
    labels: PETA.features.map((f) => NAMA_PETA[f.properties.WADMPR] ?? f.properties.WADMPR),
    datasets: [{
      outline: PETA,
      data: PETA.features.map((f) => ({ feature: f, value: null })),
      borderWidth: 0.5,
    }],
  },
  options: {
    layout: { padding: 2 },
    scales: {
      projection: { axis: 'x', projection: 'mercator' },
      color: { axis: 'x', display: false }, // warna dan legenda dibuat sendiri
    },
    onClick: (_, elemen) => {
      if (!elemen.length) return;
      const nama = grafikPeta.data.labels[elemen[0].index];
      if (cariWilayah(nama).persen.total[pilihan.i] !== null) pilihWilayah(nama);
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          // Nama diambil dari labels, karena plugin peta tidak mengisi label tooltip.
          title: (item) => (item.length ? grafikPeta.data.labels[item[0].dataIndex] : ''),
          label: (ctx) => {
            const p = cariWilayah(grafikPeta.data.labels[ctx.dataIndex]);
            const n = p.persen.total[pilihan.i];
            if (n === null) return [' Belum ada data,', ' provinsi baru hasil pemekaran'];
            return [` ${persen(n)} penduduk miskin`, ` ${orang(p.jumlah.total[pilihan.i])} orang`];
          },
        },
      },
    },
  },
  plugins: [garisTerpilih],
}) : null;

// Dipanggil dari perbaruiSemua() di app.js setiap kali tahun atau wilayah diganti.
function perbaruiPeta() {
  if (!petaSiap) return;
  const { i } = pilihan;
  const data = grafikPeta.data.datasets[0];
  const nilai = grafikPeta.data.labels.map((nama) => cariWilayah(nama).persen.total[i]);
  data.data.forEach((titik, k) => { titik.value = nilai[k]; });
  data.backgroundColor = nilai.map(warnaPeta);
  // Provinsi yang diarsir diberi garis batas gelap, karena garis putih tidak terlihat di sana.
  data.borderColor = nilai.map((n) => (n === null ? WARNA.teksKedua : WARNA.kartu));
  grafikPeta.update();

  const urut = provinsiTahunIni().sort((a, b) => b.persen.total[i] - a.persen.total[i]);
  const atas = urut[0];
  const bawah = urut[urut.length - 1];
  el('judul-peta').textContent = `Peta tingkat kemiskinan, ${TAHUN[i]}`;
  el('ket-peta').textContent =
    `Tertinggi ${atas.nama} (${persen(atas.persen.total[i])}), terendah ${bawah.nama} (${persen(bawah.persen.total[i])}).`;
  el('tahun-peta').textContent = TAHUN[i];
  el('geser-tahun').value = i;
  el('geser-tahun').setAttribute('aria-valuetext', TAHUN[i]);
  // Tempatnya tetap disediakan, agar halaman tidak bergeser saat animasi melewati 2024.
  el('catatan-peta').style.visibility = TAHUN[i] < 2024 ? 'visible' : 'hidden';
}

// ---------- Pemutar tahun ----------
let jadwal = null; // null = sedang tidak diputar

function jedaPeta() {
  clearTimeout(jadwal);
  jadwal = null;
  el('tombol-putar').textContent = 'Putar';
}

function majuSetahun() {
  pilihTahun(pilihan.i + 1);
  if (pilihan.i === TAHUN.length - 1) jedaPeta();
  else jadwal = setTimeout(majuSetahun, JEDA_TAHUN);
}

function putarPeta() {
  if (pilihan.i === TAHUN.length - 1) pilihTahun(0);
  jadwal = setTimeout(majuSetahun, JEDA_TAHUN);
  el('tombol-putar').textContent = 'Jeda';
}

if (petaSiap) {
  el('geser-tahun').max = TAHUN.length - 1;
  el('skala-peta').style.background = `linear-gradient(to right, ${TANGGA_WARNA.join(', ')})`;
  el('skala-min').textContent = persen(PERSEN_MIN);
  el('skala-maks').textContent = persen(PERSEN_MAKS);

  el('tombol-putar').addEventListener('click', () => (jadwal === null ? putarPeta() : jedaPeta()));
  el('geser-tahun').addEventListener('input', (e) => {
    jedaPeta();
    pilihTahun(Number(e.target.value));
  });
  // Mengganti tahun sendiri lewat dropdown atau "Atur ulang" juga menghentikan animasi.
  el('pilih-tahun').addEventListener('change', jedaPeta);
  el('tombol-reset').addEventListener('click', jedaPeta);

  // filter.js sudah memanggil pilihTahun() sebelum file ini dimuat, jadi peta digambar sekali di sini.
  perbaruiPeta();
}
