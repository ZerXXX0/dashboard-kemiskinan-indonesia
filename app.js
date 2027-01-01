// Logika dashboard. Data (TAHUN, INDONESIA, PROVINSI) berasal dari data.js.

const WARNA = {
  total: '#3e7055',
  kota: '#4d8497',
  desa: '#ba7947',
  redup: '#d3dfcd',
  teks: '#23382e',
  teksKedua: '#627168',
  garis: '#e1e7df',
  kartu: '#ffffff',
};
// Warna tetap per kelompok pulau, berbeda dari warna perkotaan dan perdesaan.
const WARNA_PULAU = {
  'Jawa': '#257de0',
  'Sumatera': '#f2a600',
  'Bali & Nusa Tenggara': '#ee7fac',
  'Sulawesi': '#008a17',
  'Maluku & Papua': '#6a4ce2',
  'Kalimantan': '#ec4647',
};
const PULAU = Object.keys(WARNA_PULAU);
const TANPA_GERAK = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Pilihan pengguna saat ini. i = posisi tahun di dalam array TAHUN.
const pilihan = { i: TAHUN.length - 1, wilayah: 'Indonesia' };

const el = (id) => document.getElementById(id);
const angka = (n, desimal = 2) =>
  n.toLocaleString('id-ID', { minimumFractionDigits: desimal, maximumFractionDigits: desimal });
const persen = (n) => (n === null ? 'tidak ada' : angka(n) + '%');
const orang = (ribu) => (ribu >= 1000 ? angka(ribu / 1000) + ' juta' : angka(ribu, 1) + ' ribu');

const cariWilayah = (nama) => (nama === 'Indonesia' ? INDONESIA : PROVINSI.find((p) => p.nama === nama));
// Hanya provinsi yang punya angka pada tahun terpilih (34 sebelum 2024, 38 sesudahnya).
const provinsiTahunIni = () => PROVINSI.filter((p) => p.persen.total[pilihan.i] !== null);

// ---------- Pengaturan umum Chart.js ----------
Chart.register(ChartDataLabels);
Chart.defaults.font.family = '"Segoe UI", system-ui, -apple-system, sans-serif';
Chart.defaults.font.size = 12;
Chart.defaults.color = WARNA.teksKedua;
Chart.defaults.borderColor = WARNA.garis;
Chart.defaults.maintainAspectRatio = false;
Chart.defaults.animation.duration = TANPA_GERAK ? 0 : 900;
Chart.defaults.plugins.datalabels.display = false;
Chart.defaults.plugins.datalabels.color = WARNA.teks;
Chart.defaults.plugins.tooltip.padding = 10;
Chart.defaults.plugins.tooltip.boxPadding = 4;
Chart.defaults.plugins.tooltip.backgroundColor = '#193e31';
Chart.defaults.plugins.tooltip.titleColor = '#f3f8eb';
Chart.defaults.plugins.tooltip.bodyColor = '#f3f8eb';
Chart.defaults.plugins.tooltip.cornerRadius = 7;

const sumbuPersen = (judul) => ({
  beginAtZero: true,
  title: { display: Boolean(judul), text: judul },
  ticks: { callback: (v) => v + '%' },
  border: { display: false },
});

// ---------- Grafik 1: tren (line) ----------
const garisTren = (label, warna) => ({
  label,
  data: [],
  borderColor: warna,
  backgroundColor: warna,
  borderWidth: 2,
  pointRadius: 0,
  pointHoverRadius: 5,
  tension: 0,
  datalabels: {
    display: (ctx) => ctx.dataIndex === TAHUN.length - 1,
    align: 'right',
    formatter: (v) => persen(v),
  },
});

const grafikTren = new Chart(el('grafik-tren'), {
  type: 'line',
  data: {
    labels: TAHUN,
    datasets: [
      garisTren('Perdesaan', WARNA.desa),
      garisTren('Total', WARNA.total),
      garisTren('Perkotaan', WARNA.kota),
    ],
  },
  options: {
    interaction: { mode: 'index', intersect: false },
    layout: { padding: { right: 60 } },
    scales: { x: { grid: { display: false }, ticks: { maxRotation: 0 } }, y: sumbuPersen() },
    plugins: {
      legend: { align: 'start', labels: { usePointStyle: true, pointStyle: 'line' } },
      tooltip: { callbacks: { label: (ctx) => ` ${persen(ctx.raw)}  ${ctx.dataset.label}` } },
    },
  },
});

// ---------- Grafik 2: peringkat provinsi (bar) ----------
const grafikPeringkat = new Chart(el('grafik-peringkat'), {
  type: 'bar',
  data: { labels: [], datasets: [{ data: [], borderRadius: { topRight: 4, bottomRight: 4 }, maxBarThickness: 18, categoryPercentage: 0.8 }] },
  options: {
    indexAxis: 'y',
    layout: { padding: { right: 48 } },
    onClick: (_, elemen) => elemen.length && pilihWilayah(grafikPeringkat.data.labels[elemen[0].index]),
    interaction: { mode: 'nearest', axis: 'y', intersect: false },
    scales: {
      x: { ...sumbuPersen(), position: 'top' },
      y: { grid: { display: false }, ticks: { autoSkip: false, font: { size: 11 } } },
    },
    plugins: {
      legend: { display: false },
      datalabels: {
        // Label hanya untuk batang yang penting: tertinggi, terendah, Indonesia, dan pilihan pengguna.
        display: (ctx) => {
          const nama = ctx.chart.data.labels[ctx.dataIndex];
          const ujung = ctx.dataIndex === 0 || ctx.dataIndex === ctx.dataset.data.length - 1;
          return ujung || nama === 'Indonesia' || nama === pilihan.wilayah;
        },
        anchor: 'end',
        align: 'end',
        formatter: (v) => persen(v),
      },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${persen(ctx.raw)} penduduk miskin`,
          afterLabel: (ctx) => ' ' + orang(cariWilayah(ctx.label).jumlah.total[pilihan.i]) + ' orang',
        },
      },
    },
  },
});

// ---------- Grafik 3: pembagian menurut pulau (doughnut) ----------
const grafikPulau = new Chart(el('grafik-pulau'), {
  type: 'doughnut',
  data: {
    labels: PULAU,
    datasets: [{ data: [], backgroundColor: Object.values(WARNA_PULAU), borderColor: WARNA.kartu, borderWidth: 2 }],
  },
  options: {
    cutout: '62%',
    layout: { padding: 8 },
    plugins: {
      legend: {
        position: window.innerWidth < 600 ? 'bottom' : 'right',
        labels: {
          boxWidth: 12,
          padding: 12,
          // Legenda bawaan Chart.js, ditambah persentase tiap kelompok pulau.
          generateLabels: (chart) => {
            const nilai = chart.data.datasets[0].data;
            const total = nilai.reduce((a, b) => a + b, 0);
            return Chart.overrides.doughnut.plugins.legend.labels.generateLabels(chart).map((item) => ({
              ...item,
              text: `${angka((nilai[item.index] / total) * 100, 1)}%  ${item.text}`,
            }));
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            return [` ${orang(ctx.raw)} orang miskin`, ` ${angka((ctx.raw / total) * 100, 1)}% dari total nasional`];
          },
        },
      },
    },
  },
});

// ---------- Grafik 4: perkotaan dan perdesaan (scatter) ----------
const grafikKotaDesa = new Chart(el('grafik-kotadesa'), {
  type: 'scatter',
  data: {
    datasets: [
      {
        label: 'Provinsi',
        data: [],
        pointRadius: 5,
        pointHoverRadius: 7,
        pointHitRadius: 12,
        pointBorderColor: WARNA.kartu,
        pointBorderWidth: 1.5,
      },
      {
        label: 'Tingkat kemiskinan kota = desa',
        type: 'line',
        pointStyle: 'line',
        data: [],
        borderColor: WARNA.teksKedua,
        borderWidth: 1.5,
        borderDash: [6, 4],
        pointRadius: 0,
        pointHitRadius: 0,
      },
    ],
  },
  options: {
    onClick: (_, elemen) => {
      if (elemen.length && elemen[0].datasetIndex === 0) pilihWilayah(grafikKotaDesa.data.datasets[0].data[elemen[0].index].nama);
    },
    interaction: { mode: 'nearest', intersect: true },
    scales: { x: sumbuPersen('Kemiskinan perkotaan'), y: sumbuPersen('Kemiskinan perdesaan') },
    plugins: {
      legend: {
        align: 'start',
        labels: {
          usePointStyle: true,
          pointStyleWidth: 26,
          filter: (item) => item.datasetIndex === 1,
          // Legenda bawaan Chart.js, ditambah pola putus-putus yang sama dengan garis acuan.
          generateLabels: (chart) => Chart.defaults.plugins.legend.labels.generateLabels(chart).map((item) => ({
            ...item,
            lineDash: chart.data.datasets[item.datasetIndex].borderDash,
          })),
        },
      },
      datalabels: {
        display: (ctx) => ctx.datasetIndex === 0 && ctx.dataset.data[ctx.dataIndex].nama === labelSebar(),
        // Titik tertinggi diberi label di atasnya, agar tidak menimpa titik di sebelahnya.
        align: (ctx) => {
          const titik = ctx.dataset.data[ctx.dataIndex];
          if (titik.y === Math.max(...ctx.dataset.data.map((t) => t.y))) return 'top';
          return titik.x > 10 ? 'left' : 'right';
        },
        offset: 6,
        formatter: (titik) => titik.nama,
      },
      tooltip: {
        filter: (item) => item.datasetIndex === 0,
        callbacks: {
          title: (item) => (item.length ? item[0].raw.nama : ''),
          label: (ctx) => [` ${persen(ctx.raw.y)} perdesaan`, ` ${persen(ctx.raw.x)} perkotaan`],
        },
      },
    },
  },
});

// Titik yang diberi nama: provinsi pilihan (bila punya titik), atau provinsi dengan kemiskinan desa tertinggi.
function labelSebar() {
  const titik = grafikKotaDesa.data.datasets[0].data;
  if (titik.some((t) => t.nama === pilihan.wilayah)) return pilihan.wilayah;
  return titik.reduce((a, b) => (b.y > a.y ? b : a)).nama;
}

// ---------- Angka KPI yang naik dari 0 ----------
const nilaiKpi = {};
function hitungNaik(id, tujuan, format) {
  if (tujuan === null) {
    nilaiKpi[id] = 0;
    el(id).textContent = 'Tidak ada';
    return;
  }
  const awal = nilaiKpi[id] ?? 0;
  const mulai = performance.now();
  nilaiKpi[id] = tujuan;
  if (TANPA_GERAK) {
    el(id).textContent = format(tujuan);
    return;
  }
  const langkah = (kini) => {
    if (nilaiKpi[id] !== tujuan) return; // sudah diganti pilihan baru
    // Waktu frame pertama bisa lebih awal dari "mulai", jadi t dijaga agar tidak negatif.
    const t = Math.min(Math.max((kini - mulai) / 900, 0), 1);
    const halus = 1 - (1 - t) ** 3;
    el(id).textContent = format(awal + (tujuan - awal) * halus);
    if (t < 1) requestAnimationFrame(langkah);
  };
  requestAnimationFrame(langkah);
}

function teksSelisih(deret, format) {
  const kini = deret[pilihan.i];
  const lalu = deret[pilihan.i - 1];
  if (kini === null || lalu === undefined || lalu === null) return 'belum ada pembanding tahun sebelumnya';
  const beda = kini - lalu;
  if (Math.abs(beda) < 0.005) return `sama dengan ${TAHUN[pilihan.i - 1]}`;
  return `${beda < 0 ? '▼ turun' : '▲ naik'} ${format(Math.abs(beda))} dari ${TAHUN[pilihan.i - 1]}`;
}

// ---------- Memperbarui tampilan ----------
function perbaruiKpi(w) {
  const { i } = pilihan;
  hitungNaik('kpi-persen', w.persen.total[i], persen);
  hitungNaik('kpi-jumlah', w.jumlah.total[i], orang);
  hitungNaik('kpi-kota', w.persen.kota[i], persen);
  hitungNaik('kpi-desa', w.persen.desa[i], persen);
  el('kpi-persen-selisih').textContent = teksSelisih(w.persen.total, (n) => angka(n) + ' poin persen');
  el('kpi-jumlah-selisih').textContent = teksSelisih(w.jumlah.total, orang);
}

function perbaruiTren(w) {
  const [desa, total, kota] = grafikTren.data.datasets;
  desa.data = w.persen.desa;
  total.data = w.persen.total;
  kota.data = w.persen.kota;
  // Titik penanda pada tahun yang sedang dipilih.
  [desa, total, kota].forEach((d) => { d.pointRadius = TAHUN.map((_, i) => (i === pilihan.i ? 4 : 0)); });
  grafikTren.update();

  el('judul-tren').textContent = `Tren kemiskinan ${w.nama}`;
  const papua = w.nama.startsWith('Papua');
  const baru = papua && w.persen.total[0] === null;
  el('catatan-tren').textContent = baru
    ? 'Provinsi hasil pemekaran. BPS menerbitkan angkanya mulai 2024.'
    : papua ? 'Sebelum 2024, angka ini mencakup wilayah yang kini menjadi provinsi baru.' : '';
}

function perbaruiPeringkat(w) {
  const { i } = pilihan;
  const urut = [...provinsiTahunIni(), INDONESIA].sort((a, b) => b.persen.total[i] - a.persen.total[i]);
  const data = grafikPeringkat.data;
  data.labels = urut.map((p) => p.nama);
  data.datasets[0].data = urut.map((p) => p.persen.total[i]);
  data.datasets[0].backgroundColor = urut.map((p) => {
    if (p.nama === 'Indonesia') return WARNA.teksKedua;
    return w.nama === 'Indonesia' || p.nama === w.nama ? WARNA.total : WARNA.redup;
  });
  grafikPeringkat.update();

  const prov = urut.filter((p) => p.nama !== 'Indonesia');
  const atas = prov[0];
  const bawah = prov[prov.length - 1];
  el('judul-peringkat').textContent = `Tingkat kemiskinan per provinsi, ${TAHUN[i]}`;
  el('ket-peringkat').textContent =
    `Tertinggi ${atas.nama} (${persen(atas.persen.total[i])}), terendah ${bawah.nama} (${persen(bawah.persen.total[i])}).`;
}

function perbaruiPulau(w) {
  const { i } = pilihan;
  const jumlah = PULAU.map((pulau) =>
    provinsiTahunIni().filter((p) => p.pulau === pulau).reduce((n, p) => n + p.jumlah.total[i], 0));
  const total = jumlah.reduce((a, b) => a + b, 0);
  const sorot = w.pulau ?? PULAU[jumlah.indexOf(Math.max(...jumlah))];
  const data = grafikPulau.data.datasets[0];
  data.data = jumlah;
  // Kelompok pulau dari provinsi yang dipilih digeser sedikit keluar.
  data.offset = PULAU.map((p) => (p === w.pulau ? 14 : 0));
  grafikPulau.update();

  const bagian = angka((jumlah[PULAU.indexOf(sorot)] / total) * 100, 1);
  el('judul-pulau').textContent = `Tempat tinggal penduduk miskin, ${TAHUN[i]}`;
  el('ket-pulau').textContent = `${bagian}% penduduk miskin Indonesia tinggal di ${sorot}. Persentase dihitung dari total nasional.`;
}

function perbaruiKotaDesa(w) {
  const { i } = pilihan;
  const titik = provinsiTahunIni()
    .filter((p) => p.persen.desa[i] !== null)
    .map((p) => ({ x: p.persen.kota[i], y: p.persen.desa[i], nama: p.nama }));
  const [sebar, acuan] = grafikKotaDesa.data.datasets;
  const batas = Math.ceil(Math.max(...titik.map((t) => t.x)) / 5) * 5;
  // DKI Jakarta tidak punya titik. Saat dipilih, titik lain tidak dipudarkan.
  const adaTitik = titik.some((t) => t.nama === w.nama);
  sebar.data = titik;
  sebar.pointBackgroundColor = titik.map((t) =>
    (!adaTitik || t.nama === w.nama ? WARNA.total : WARNA.redup));
  acuan.data = [{ x: 0, y: 0 }, { x: batas, y: batas }];
  grafikKotaDesa.options.scales.x.max = batas;
  // Dilebihkan 5% agar label titik tertinggi punya ruang.
  grafikKotaDesa.options.scales.y.max = Math.ceil(Math.max(...titik.map((t) => t.y)) / 5) * 5 + 5;
  grafikKotaDesa.update();

  const lebihTinggi = titik.filter((t) => t.y > t.x).length;
  el('judul-kotadesa').textContent = `Kemiskinan kota dan desa, ${TAHUN[i]}`;
  const tanpaDesa = adaTitik || w.nama === 'Indonesia' ? '' : ` ${w.nama} tidak punya angka perdesaan, jadi tidak muncul di grafik ini.`;
  el('ket-kotadesa').textContent =
    `Di ${lebihTinggi} dari ${titik.length} provinsi, kemiskinan desa lebih tinggi (titik di atas garis putus-putus).${tanpaDesa}`;
}

function perbaruiTabel(w) {
  const { i } = pilihan;
  el('judul-tabel').textContent = `Lihat tabel data ${TAHUN[i]}`;
  const baris = [INDONESIA, ...provinsiTahunIni()].map((p) => {
    const tr = document.createElement('tr');
    if (p.nama === w.nama) tr.className = 'terpilih';
    const nama = document.createElement('th');
    nama.scope = 'row';
    nama.textContent = p.nama;
    tr.append(nama);
    [p.persen.total[i], p.persen.kota[i], p.persen.desa[i], p.jumlah.total[i]].forEach((n) => {
      const td = document.createElement('td');
      td.textContent = n === null ? '–' : angka(n);
      tr.append(td);
    });
    return tr;
  });
  el('isi-tabel').replaceChildren(...baris);
}

function perbaruiSemua() {
  const w = cariWilayah(pilihan.wilayah);
  perbaruiKpi(w);
  perbaruiTren(w);
  perbaruiPeringkat(w);
  perbaruiPulau(w);
  perbaruiKotaDesa(w);
  perbaruiTabel(w);
  if (typeof perbaruiPeta === 'function') perbaruiPeta(); // peta.js dimuat setelah file ini
}

// ---------- Filter ----------
function isiPilihanWilayah() {
  const nama = ['Indonesia', ...provinsiTahunIni().map((p) => p.nama)];
  // Provinsi baru Papua tidak punya data sebelum 2024, jadi kembali ke Indonesia.
  if (!nama.includes(pilihan.wilayah)) pilihan.wilayah = 'Indonesia';
  el('pilih-provinsi').replaceChildren(...nama.map((n) => new Option(n, n, false, n === pilihan.wilayah)));
}

function pilihWilayah(nama) {
  pilihan.wilayah = nama;
  el('pilih-provinsi').value = nama;
  perbaruiSemua();
}

function pilihTahun(i) {
  pilihan.i = i;
  el('pilih-tahun').value = i;
  isiPilihanWilayah();
  perbaruiSemua();
}

el('pilih-tahun').replaceChildren(...TAHUN.map((t, i) => new Option(t, i)).reverse());
el('pilih-tahun').addEventListener('change', (e) => pilihTahun(Number(e.target.value)));
el('pilih-provinsi').addEventListener('change', (e) => pilihWilayah(e.target.value));
el('tombol-reset').addEventListener('click', () => {
  pilihan.wilayah = 'Indonesia';
  pilihTahun(TAHUN.length - 1);
});

pilihTahun(TAHUN.length - 1);
