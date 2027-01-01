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
