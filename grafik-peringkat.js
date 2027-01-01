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
