const KOLOM_CSV = 'tahun,wilayah,pulau,persen_kota,persen_desa,persen_total,jumlah_kota,jumlah_desa,jumlah_total';
const UKURAN = ['kota', 'desa', 'total'];

function bacaDataCsv(csv) {
  const [header, ...baris] = csv.trim().split(/\r?\n/);
  if (header !== KOLOM_CSV || baris.length === 0) {
    throw new Error('Header atau isi data.csv tidak valid.');
  }

  const records = baris.map((teks) => {
    const [tahun, nama, pulau, ...nilai] = teks.split(',');
    if (!/^\d{4}$/.test(tahun) || !nama || nilai.length !== 6 ||
        nilai.some((angka) => angka !== '' && !Number.isFinite(Number(angka)))) {
      throw new Error('Baris data.csv tidak valid: ' + teks);
    }
    return { tahun: Number(tahun), nama, pulau, nilai: nilai.map((angka) => angka === '' ? null : Number(angka)) };
  });
  const tahun = [...new Set(records.map((record) => record.tahun))].sort((a, b) => a - b);
  const posisiTahun = new Map(tahun.map((angka, i) => [angka, i]));
  const wilayah = new Map();
  const barisTerpakai = new Set();

  // Gunakan urutan wilayah pada tahun terbaru untuk pilihan filter.
  for (const record of records.sort((a, b) => b.tahun - a.tahun)) {
    const kunci = record.tahun + '/' + record.nama;
    if (barisTerpakai.has(kunci)) throw new Error('Baris data.csv ganda: ' + kunci);
    barisTerpakai.add(kunci);

    if (!wilayah.has(record.nama)) {
      const deretKosong = () => Object.fromEntries(UKURAN.map((nama) => [nama, Array(tahun.length).fill(null)]));
      wilayah.set(record.nama, {
        nama: record.nama,
        ...(record.pulau ? { pulau: record.pulau } : {}),
        persen: deretKosong(),
        jumlah: deretKosong(),
      });
    }

    const data = wilayah.get(record.nama);
    const i = posisiTahun.get(record.tahun);
    UKURAN.forEach((nama, kolom) => {
      data.persen[nama][i] = record.nilai[kolom];
      data.jumlah[nama][i] = record.nilai[kolom + UKURAN.length];
    });
  }

  const indonesia = wilayah.get('Indonesia');
  if (!indonesia || indonesia.persen.total.includes(null)) {
    throw new Error('Data nasional tidak lengkap.');
  }
  wilayah.delete('Indonesia');
  return { TAHUN: tahun, INDONESIA: indonesia, PROVINSI: [...wilayah.values()] };
}

function muatSkrip(src) {
  return new Promise((resolve, reject) => {
    const skrip = document.createElement('script');
    skrip.src = src;
    skrip.onload = resolve;
    skrip.onerror = () => reject(new Error('Gagal memuat ' + src));
    document.head.append(skrip);
  });
}

async function mulaiDashboard(csv) {
  if (typeof Chart === 'undefined' || typeof ChartDataLabels === 'undefined') {
    if (khususPeringkat) throw new Error('Pustaka Chart.js belum dimuat.');
    return; // Pesan untuk dashboard utama ditangani oleh ui.js.
  }
  if (csv === undefined) {
    await muatSkrip('data-lokal.js');
  } else {
    Object.assign(window, bacaDataCsv(csv));
  }
  await muatSkrip('dashboard-umum.js');
  if (!khususPeringkat) await muatSkrip('app.js');
  await muatSkrip('grafik-peringkat.js');
  await muatSkrip('filter.js');
  if (!khususPeringkat) await muatPeta();
}

// Peta dimuat paling akhir. Jika gagal, kartunya tetap tersembunyi dan grafik lain tetap jalan.
async function muatPeta() {
  try {
    await muatSkrip('peta-data.js');
    await muatSkrip('peta.js');
  } catch (error) {
    console.warn('Peta tidak ditampilkan.', error);
  }
}

async function ambilCsv() {
  const respons = await fetch('data.csv');
  if (!respons.ok) throw new Error('Gagal memuat data.csv: HTTP ' + respons.status);
  return respons.text();
}

function tampilkanGalat(error) {
  console.error(error);
  const pesan = document.createElement('p');
  pesan.setAttribute('role', 'alert');
  pesan.textContent = khususPeringkat && location.protocol === 'file:'
    ? 'Data gagal dimuat. Pastikan memilih data.csv dari folder proyek atau jalankan melalui Live Server.'
    : 'Dashboard gagal dimuat. Periksa data.csv dan muat ulang halaman.';
  document.body.prepend(pesan);
}

const khususPeringkat = document.currentScript.hasAttribute('data-uji-peringkat');
if (khususPeringkat && location.protocol === 'file:') {
  const pemilih = document.getElementById('pilih-csv');
  pemilih.parentElement.hidden = false;
  pemilih.addEventListener('change', async () => {
    const file = pemilih.files[0];
    if (!file) return;

    pemilih.disabled = true;
    try {
      await mulaiDashboard(await file.text());
      pemilih.parentElement.hidden = true;
    } catch (error) {
      tampilkanGalat(error);
      pemilih.value = '';
      pemilih.disabled = false;
    }
  });
} else {
  if (khususPeringkat) document.getElementById('pilih-csv').parentElement.hidden = true;
  const sumber = location.protocol === 'file:' ? mulaiDashboard() : ambilCsv().then(mulaiDashboard);
  sumber.catch(tampilkanGalat);
}
