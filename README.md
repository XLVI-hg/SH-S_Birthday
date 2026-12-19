# For You, My Love 🌸

Hadiah ulang tahun untuk 23 Desember. Situs statis berorientasi potret, bisa dijalankan tanpa npm atau proses build. Semua font dan ilustrasi sudah disertakan.

## Mulai di sini

1. Ekstrak ZIP, lalu buka folder `december-bloom` di VS Code.
2. Buka `personal.js`. Ganti `nama`, `pengirim` dan `judulKunci`. Jika `nama` masih berisi "You", halaman utama menampilkan "Happy Birthday to You". Bila diganti, namanya tampil di baris ketiga.
3. Sesuaikan isi `surat`, kelima ucapan dalam `buket`, daftar `alasan`, dan kalimat `akhir`. Pertahankan lima entri buket. Isi minimal satu alasan.
4. Simpan foto dan audio yang boleh kamu bagikan di folder `media`. Sebaiknya pakai nama berkas sederhana dengan huruf kecil dan tanpa spasi.
5. Buka `index.html` untuk pratinjau cepat. Kode awalnya **231203**. Setelah enam digit benar, ketuk amplop. Coba situs di browser HP melalui HTTPS untuk menguji mikrofon dan sensor gerak.

Bila ingin pratinjau lokal dengan server, buka terminal di folder ini lalu jalankan `python -m http.server 8000`. Kunjungi [localhost](http://localhost:8000) di komputer yang sama. Bisa juga lewat Live Server di VS Code.

**Animasi.** Saat kamu menggulir, tiap bagian memudar masuk secara bertahap. Jika HP mengaktifkan pengurangan gerakan, efek tetap ada dengan gerakan lebih sedikit. Ketuk **Aktifkan animasi** di sebelah tombol nada untuk mengembalikan gerakan penuh.

## Mengganti isi

Semua teks khusus ada di `personal.js`. Simpan sebagai UTF-8 dan perhatikan tanda petik serta koma. Untuk menggunakan tanda kutip di dalam teks, gunakan tanda kutip melengkung “seperti ini”.

**Foto.** Tiga polaroid awal memakai ilustrasi sementara. Ganti nilai `gambar`, `alt`, dan `keterangan` pada tiap entri. Isi contoh untuk satu foto seperti berikut.

```js
{ gambar: "media/senja.jpg", alt: "Langit jingga di tepi laut", keterangan: "Sore favoritku." }
```

Foto kartu dipotong sesuai ukuran polaroid. Setelah diketuk, foto tampil utuh. Kamu bisa menambah entri.

**Musik.** Isi `musikLatar` dengan `"media/latar.mp3"` dan masukkan berkas yang sesuai. Untuk setiap baris `playlist`, contohnya seperti ini.

```js
{ judul: "Judul lagu", artis: "Nama penyanyi", file: "media/lagu-1.mp3" }
```

Masukkan jalur ke berkas audio langsung. Tautan halaman Spotify atau YouTube tidak diputar oleh pemutar audio ini. Tidak ada rekaman musik bawaan. Musik latar berulang setelah tombol nada diketuk. Lagu dari playlist diputar bergiliran. Memilih audio dari perangkat hanya berlaku pada tab itu sampai dimuat ulang. Agar penerima dapat memutarnya juga, sertakan berkas di repo dan isi jalurnya.

**Kue dan stoples.** Tunggu sampai selesai berdoa sebelum mengetuk tombol mikrofon. Diam sebentar selama kalibrasi lalu tiup perlahan sekitar satu detik ke arah mikrofon. Situs mengukur intensitas dan rentang frekuensi secara lokal. Tidak ada perekaman, unggahan suara, atau pelacakan. Musik dijeda selama mikrofon aktif. Suara keras yang berkelanjutan juga bisa terdeteksi. Mikrofon berhenti saat lilin padam, setelah 30 detik mendengarkan, saat halaman disembunyikan, atau saat keluar dari area kue. Jika izin ditolak, sensor tidak tersedia, atau tiupan belum terdeteksi setelah beberapa saat, tombol sentuh cadangan akan muncul.

Ketuk stoples atau nyalakan sensor gerak, lalu goyangkan HP pelan. Pesan diacak tanpa pengulangan hingga semua terbaca. Buka minimal satu pesan, tutup kartu, lalu gulir sampai bawah untuk melihat ucapan terakhir.

## Simpan ke GitHub

ZIP berisi repo Git lokal pada cabang `main` tanpa tujuan remote. Jangan unggah folder tersembunyi `.git` secara manual. Kode enam digit adalah bagian dari kejutan dan terlihat di kode sumber. Siapa pun yang bisa mengakses situs statis juga bisa mengakses asetnya. Periksa isi foto, data lokasi foto, dan hak membagikan audio sebelum menerbitkan.

**Lewat GitHub Desktop** buka menu **File → Add local repository**, pilih folder hasil ekstraksi, simpan perubahan dengan **Commit to main**, lalu pilih **Publish repository**. Biarkan opsi privat aktif selama menyiapkan hadiah.

**Lewat terminal** setelah Git dan GitHub CLI tersedia, jalankan dari folder proyek. Lakukan commit setelah mengedit isi. Lewati perintah commit jika belum ada perubahan.

```sh
git add .
git commit -m "Personalisasi hadiah ulang tahun"
gh auth login
gh repo create december-bloom --private --source=. --remote=origin --push
```

Jika aplikasi ekstraksi melewatkan folder tersembunyi `.git`, jalankan `git init -b main` sebelum langkah di atas. Untuk perubahan berikutnya, gunakan `git add .`, `git commit -m "Perbarui hadiah"`, lalu `git push`.

**GitHub Pages** dapat membuat isi situs tersedia untuk publik, termasuk saat repositori privat. Di GitHub Free, Pages membutuhkan repo publik. Gunakan hosting dengan autentikasi jika hadiah hanya boleh dilihat penerima. Kalau kamu memang siap menayangkannya dan repositorimu mendukung Pages, pilih **Settings → Pages → Deploy from a branch → main → / (root) → Save**. Buka alamat yang ditampilkan di Pages setelah proses selesai. Coba sekali dari HP sebelum membagikannya.

- [Panduan sumber publikasi GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Panduan membuat repo dengan GitHub CLI](https://cli.github.com/manual/gh_repo_create)

## Isi proyek

- `index.html` berisi struktur layar.
- `personal.js` menyimpan teks, kode, foto, serta pengaturan audio.
- `style.css` memuat gaya responsif, transisi surat dan animasi.
- `garden.js` menggambar kelopak, cabang, daun dan efek bunga mekar dengan SVG.
- `art.js` menggambar buket, kue dan stoples.
- `app.js` mengatur navigasi, pemutar, mikrofon, dialog foto dan sensor gerak.
- `assets/` berisi ilustrasi dan tekstur. `media/` disediakan untuk fotomu dan musikmu.
- `fonts/` menyertakan Cormorant Garamond, DM Sans dan Caveat beserta lisensi SIL Open Font License.
