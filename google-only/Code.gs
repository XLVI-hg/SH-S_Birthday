// Simpan hanya di Google Apps Script milikmu. Jangan taruh file ini di GitHub.
// Isi alamat publik hadiah, lengkap dengan https:// dan garis miring terakhir.
const GIFT_URL = '';
// Biasanya biarkan kosong. Isi dengan URL /exec dari Deploy jika setup tidak menemukannya.
const WEB_APP_URL = '';

const FLOWERS = ['For your dreams', 'For your mornings', 'For your laughter', 'For the hard days', 'For you'];
const TRACKS = ['Need You The Most', 'Let You Break My Heart Again', 'Mr. Loverman', 'Iris Goo Goo Dolls'];
const NOTE_COUNT = 7;
const STORE = 'gift-v1';

function labels_() {
  const names = {
    visit: 'Tautan dibuka dan pembaruan diizinkan',
    envelope: 'Amplop dibuka',
    letter_open: 'Awal surat utama tampil',
    letter_end: 'Tanda tangan surat utama tampil',
    secret_open: 'Pesan rahasia dibuka',
    secret_end: 'Bagian akhir pesan rahasia tampil',
    secret_confirm: 'Tombol konfirmasi sudah membaca ditekan',
    play_0: 'Musik latar mulai diputar',
    final: 'Ucapan penutup muncul'
  };
  FLOWERS.forEach((name, i) => names['flower_' + (i + 1)] = 'Bunga ' + (i + 1) + ' dibuka · ' + name);
  for (let i = 1; i <= NOTE_COUNT; i++) names['note_' + i] = 'Catatan toples ' + i + ' dibuka';
  TRACKS.forEach((name, i) => {
    names['play_' + (i + 1)] = 'Mulai diputar · ' + name;
    names['chosen_' + (i + 1)] = 'Dipilih dari playlist dan diputar · ' + name;
    names['end_' + (i + 1)] = 'Pemutar mencapai akhir · ' + name;
  });
  return names;
}

function stamp_() {
  return Utilities.formatDate(new Date(), 'Asia/Jakarta', 'dd/MM/yyyy HH:mm:ss') + ' WIB';
}

function read_() {
  return JSON.parse(PropertiesService.getScriptProperties().getProperty(STORE) || 'null');
}
function save_(state) {
  PropertiesService.getScriptProperties().setProperty(STORE, JSON.stringify(state));
}
function deployment_() {
  const url = WEB_APP_URL.trim() || ScriptApp.getService().getUrl() || '';
  const match = /^https:\/\/script\.google\.com\/macros\/s\/([a-zA-Z0-9_-]{24,220})\/exec\/?$/.exec(url);
  if (!match) throw new Error('Deploy sebagai Web app dulu. Jika sudah, salin Web app URL yang berakhiran /exec ke WEB_APP_URL lalu jalankan setup lagi.');
  return match[1];
}
function requireState_() {
  const s = read_();
  if (!s || !s.key) throw new Error('Tautan belum aktif. Jalankan setup dahulu.');
  return s;
}
function withLock_(work) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try { return work(); } finally { lock.releaseLock(); }
}

// Jalankan dari editor setelah Deploy. setup tidak menghapus progres lama.
function setup() {
  createLink_(false);
}

// Jalankan setelah uji coba. Tautan lama tetap membuka hadiah, tetapi tak mengirim email lagi.
function resetLink() {
  createLink_(true);
}
function createLink_(reset) {
  const owner = Session.getEffectiveUser().getEmail();
  if (!owner) throw new Error('Gunakan akun Google kamu dan beri izin Apps Script membaca alamat email kamu.');
  const url = GIFT_URL.trim();
  if (url && !/^https:\/\/[A-Za-z0-9.-]+(?:\/[^?#\s]*)?$/.test(url)) {
    throw new Error('Isi GIFT_URL dengan alamat HTTPS hadiah tanpa parameter atau #. Bisa juga dikosongkan.');
  }
  const deployment = deployment_();
  withLock_(() => {
    const prev = read_();
    if (prev && prev.owner !== owner) throw new Error('Gunakan akun pemilik awal project.');
    const state = (!reset && prev && prev.key) ? prev : {
      owner: owner,
      key: (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '').toLowerCase(),
      seen: {},
      pending: []
    };
    const fragment = '#gift=' + deployment + '.' + state.key;
    const body = [
      'Halo Ivan,',
      '',
      url ? 'Salin alamat lengkap di bawah, termasuk bagian #gift= sampai karakter terakhir.' :
        'Tambahkan baris berikut tepat setelah alamat situs hadiah, tanpa spasi, lalu bagikan alamat lengkapnya.',
      '',
      url + fragment,
      '',
      'Simpan tautan ini untuk penerima hadiah. Jangan unggah ke GitHub.',
      'Pembaruan hanya aktif jika pengunjung memilih Share updates.',
      'Setelah uji coba, jalankan resetLink untuk mendapatkan tautan baru dengan progres kosong.',
      'Jalankan checkStatus kapan saja untuk meminta rekap ke email ini.'
    ].join('\n');
    MailApp.sendEmail(owner, 'December Bloom · Tautan hadiah ' + (reset ? 'baru' : 'siap'), body);
    save_(state);
  });
}

// Menghapus kunci dan catatan progres di project. Tidak menghapus email yang sudah terkirim.
function disableLink() {
  withLock_(() => {
    const state = requireState_();
    if (state.owner !== Session.getEffectiveUser().getEmail()) throw new Error('Gunakan akun pemilik.');
    PropertiesService.getScriptProperties().deleteProperty(STORE);
  });
}

function count_(s, prefix, n) {
  let total = 0;
  for (let i = 1; i <= n; i++) if (s[prefix + i]) total++;
  return total;
}

function allMessages_(s) {
  return !!(s.envelope && s.letter_open && s.letter_end && s.secret_open && s.final &&
    count_(s, 'flower_', FLOWERS.length) === FLOWERS.length &&
    count_(s, 'note_', NOTE_COUNT) === NOTE_COUNT);
}
function report_(state, fresh) {
  const s = state.seen, labels = labels_();
  const flag = id => s[id] ? '✓ ' : '– ';
  const count = (prefix, n) => count_(s, prefix, n) + '/' + n;
  const lines = ['December Bloom  ·  ' + stamp_(), ''];
  if (!s.visit) return lines.concat([
    'Belum ada pembaruan yang diterima.',
    'Ini juga bisa terjadi jika pengunjung memilih Keep private atau pengiriman gagal.'
  ]).join('\n');
  if (fresh.length) {
    lines.push('BARU DITERIMA');
    fresh.forEach(id => lines.push('• ' + labels[id] + '  (' + s[id] + ')'));
    lines.push('');
  }
  if (allMessages_(s)) lines.push('SEMUA PESAN SUDAH DIBUKA', '');
  lines.push('SURAT DAN UCAPAN');
  ['visit', 'envelope', 'letter_open', 'letter_end', 'secret_open', 'secret_end', 'secret_confirm', 'final']
    .forEach(id => lines.push(flag(id) + labels[id] + (s[id] ? '  (' + s[id] + ')' : '')));
  lines.push('', 'BUNGA  ·  ' + count('flower_', FLOWERS.length));
  FLOWERS.forEach((name, i) => lines.push(flag('flower_' + (i + 1)) + name));
  lines.push('', 'CATATAN TOPLES  ·  ' + count('note_', NOTE_COUNT));
  const notes = [];
  for (let n = 1; n <= NOTE_COUNT; n++) notes.push(flag('note_' + n) + n);
  lines.push(notes.join('    '), '', 'MUSIK', flag('play_0') + labels.play_0,
    'Playlist diputar ' + count('play_', TRACKS.length) + '  ·  mencapai akhir ' + count('end_', TRACKS.length));
  TRACKS.forEach((name, i) => {
    const n = i + 1;
    const status = s['chosen_' + n] ? 'dipilih dan diputar' : s['play_' + n] ? 'diputar' : 'belum tercatat';
    lines.push('• ' + name + '  ·  ' + status + (s['end_' + n] ? '  ·  mencapai akhir' : ''));
  });
  lines.push('', '✓ tercatat    – belum tercatat', '',
    'Waktu menunjukkan kapan pembaruan pertama diterima. Rekap ini menggabungkan sesi dari tautan yang sama.',
    'Bagian akhir yang tampil tidak membuktikan isi dibaca. Konfirmasi membaca hanya berasal dari tombol sukarela.',
    'Lagu bisa berjalan otomatis atau digeser. Pemutar mencapai akhir tidak berarti seluruh lagu didengarkan.');
  return lines.join('\n');
}

function notify_(state, manual) {
  if (!manual && !state.pending.length) return;
  if (MailApp.getRemainingDailyQuota() < 1) {
    if (manual) throw new Error('Kuota email harian habis. Coba lagi setelah kuota pulih.');
    return;
  }
  const ids = state.pending;
  let title = 'Rekap progres hadiah';
  if (!manual) {
    const newlyComplete = allMessages_(state.seen) && ids.some(id => {
      const before = Object.assign({}, state.seen);
      delete before[id];
      return !allMessages_(before);
    });
    if (newlyComplete) title = 'Semua pesan sudah dibuka';
    else if (ids.includes('secret_confirm')) title = 'Konfirmasi membaca pesan rahasia';
    else if (ids.includes('secret_end')) title = 'Akhir pesan rahasia tampil';
    else if (ids.includes('secret_open')) title = 'Pesan rahasia dibuka';
    else title = labels_()[ids[0]] + (ids.length > 1 ? ' (+' + (ids.length - 1) + ')' : '');
  }
  MailApp.sendEmail(state.owner, 'December Bloom · ' + title, report_(state, ids));
  state.pending = [];
  save_(state);
}

function checkStatus() {
  withLock_(() => notify_(requireState_(), true));
}

// Web app publik. Tidak menerima alamat email, teks bebas, berkas, atau perintah lewat HTTP.
function doGet() {
  return ContentService.createTextOutput('December Bloom');
}
function doPost(e) {
  const blank = () => ContentService.createTextOutput('OK');
  try {
    const raw = e && e.postData && e.postData.contents;
    if (typeof raw !== 'string' || raw.length > 1800) return blank();
    let p;
    try { p = JSON.parse(raw); } catch (invalidJson) { return blank(); }
    const labels = labels_();
    if (!p || p.v !== 1 || typeof p.key !== 'string' || !Array.isArray(p.ids) ||
        p.ids.length > Object.keys(labels).length || !p.ids.includes('visit') ||
        !p.ids.every(id => typeof id === 'string' && Object.prototype.hasOwnProperty.call(labels, id)) ||
        Object.keys(p).some(k => !['key','ids','v'].includes(k))) return blank();
    const before = read_();
    if (!before || !before.key || before.key !== p.key) return blank();
    withLock_(() => {
      const state = read_();
      if (!state || !state.key || state.key !== p.key) return;
      const now = stamp_();
      p.ids.forEach(id => {
        if (state.seen[id]) return;
        state.seen[id] = now;
        state.pending.push(id);
      });
      if (!state.pending.length) return;
      save_(state); // Progres tetap tersimpan jika kuota email habis.
      notify_(state, false);
    });
  } catch (err) {
    // Jangan log payload atau kirim detail kesalahan ke pengunjung.
    console.warn('Receipt could not be processed. Run checkStatus from the editor.');
  }
  return blank();
}
