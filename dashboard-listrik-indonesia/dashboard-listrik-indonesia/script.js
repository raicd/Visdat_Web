const NAMA = {coal:'Batu bara', gas:'Gas', oil:'Minyak', hydro:'Air', other_renewable_exc_biofuel:'Panas bumi & terbarukan lain', biofuel:'Bioenergi', solar:'Surya', wind:'Angin'};
const WARNA = ['#343a40','#e07a1f','#a23b3b','#1f77b4','#8e5ea2','#3a8f5c','#e0b000','#3bb3c3'];
const keys = Object.keys(NAMA);
const labels = keys.map(k => NAMA[k]);
const select = document.getElementById('tahun');
const sumbu = (x, y) => ({
  x: {title: {display: true, text: x}},
  y: {beginAtZero: true, title: {display: true, text: y}}
});
const opsi = {responsive: true, maintainAspectRatio: false};

new Chart(document.getElementById('line'), {
  type: 'line',
  data: {
    labels: DATA.tahun,
    datasets: [
      {label: 'Total produksi', data: DATA.total, borderColor: '#1f77b4', backgroundColor: '#1f77b4'},
      {label: 'Dari batu bara', data: DATA.sumber.coal, borderColor: '#343a40', backgroundColor: '#343a40'}
    ]
  },
  options: {...opsi, interaction: {mode: 'index', intersect: false}, scales: sumbu('Tahun', 'TWh')}
});

const bar = new Chart(document.getElementById('bar'), {
  type: 'bar',
  data: {labels, datasets: [{label: 'Produksi (TWh)', data: [], backgroundColor: WARNA}]},
  options: {...opsi, plugins: {legend: {display: false}}, scales: sumbu('Sumber energi', 'TWh')}
});

const pie = new Chart(document.getElementById('pie'), {
  type: 'pie',
  data: {labels, datasets: [{data: [], backgroundColor: WARNA}]},
  options: {...opsi, plugins: {
    legend: {position: 'bottom'},
    tooltip: {callbacks: {label: c => {
      const total = c.dataset.data.reduce((a, b) => a + b, 0);
      return ` ${c.label}: ${(c.raw / total * 100).toFixed(1)}%`;
    }}}
  }}
});

function perbarui() {
  const i = DATA.tahun.indexOf(Number(select.value));
  const nilai = keys.map(k => DATA.sumber[k][i]);
  for (const chart of [bar, pie]) {
    chart.data.datasets[0].data = nilai;
    chart.update();
  }
}

[...DATA.tahun].reverse().forEach(t => select.add(new Option(t, t)));
select.addEventListener('change', perbarui);
perbarui();
