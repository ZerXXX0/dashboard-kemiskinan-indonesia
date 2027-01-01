// Logika dashboard. Data (TAHUN, INDONESIA, PROVINSI) dimuat melalui data.js.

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
