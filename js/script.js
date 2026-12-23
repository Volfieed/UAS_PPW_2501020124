const cari = document.getElementById('cari');
const filter = document.getElementById('filter');
const kartu = document.querySelectorAll('.kartu');
const kosong = document.getElementById('kosong');

// Pencarian teks dan filter kategori digabung
function saring() {
  const kata = cari.value.trim().toLowerCase();
  let jumlah = 0;
  kartu.forEach(k => {
    const cocok = k.textContent.toLowerCase().includes(kata) &&
      (filter.value === 'Semua' || k.dataset.kategori === filter.value);
    k.hidden = !cocok;
    if (cocok) jumlah++;
  });
  kosong.hidden = jumlah > 0;
}
cari.addEventListener('input', saring);
filter.addEventListener('change', saring);
document.getElementById('reset').addEventListener('click', () => {
  cari.value = '';
  filter.value = 'Semua';
  saring();
});

// Validasi formulir di sisi klien
const form = document.getElementById('formulir');
const sukses = document.getElementById('sukses');
const aturan = {
  nama: v => v.length >= 3 ? '' : 'Isi nama minimal 3 karakter.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Isi email yang benar, contoh: nama@email.com.',
  topik: v => v ? '' : 'Pilih salah satu topik.',
  pesan: v => v.length >= 10 ? '' : 'Tulis pesan minimal 10 karakter.'
};

function periksa(id) {
  const el = document.getElementById(id);
  const galat = aturan[id](el.value.trim());
  document.getElementById('e-' + id).textContent = galat;
  el.setAttribute('aria-invalid', galat ? 'true' : 'false');
  return !galat;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const salah = Object.keys(aturan).filter(id => !periksa(id));
  if (salah.length) {
    sukses.textContent = '';
    document.getElementById(salah[0]).focus();
    return;
  }
  sukses.textContent = 'Terima kasih, ' + form.nama.value.trim() + '. Minatmu sudah dicatat.';
  form.reset();
});
form.addEventListener('input', () => { sukses.textContent = ''; });
