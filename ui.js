(() => {
  const tahun = document.getElementById('pilih-tahun');
  const wilayah = document.getElementById('pilih-provinsi');
  const konteks = document.getElementById('konteks-data');

  function perbaruiKonteks() {
    const tahunAktif = tahun.selectedOptions[0]?.textContent;
    const wilayahAktif = wilayah.selectedOptions[0]?.textContent;
    if (tahunAktif && wilayahAktif) {
      konteks.textContent = `${wilayahAktif} · Maret ${tahunAktif}`;
    }
  }

  new MutationObserver(perbaruiKonteks).observe(document.getElementById('judul-tren'), {
    childList: true,
    subtree: true,
    characterData: true,
  });
  perbaruiKonteks();

  if (typeof Chart === 'undefined' || typeof ChartDataLabels === 'undefined') {
    document.getElementById('status-grafik').hidden = false;
    konteks.textContent = 'Visualisasi belum dimuat';
    tahun.disabled = true;
    wilayah.disabled = true;
    document.getElementById('tombol-reset').disabled = true;
    document.querySelectorAll('.kpi .selisih').forEach((item) => {
      item.textContent = 'Data visualisasi belum dimuat';
    });
  }
})();
