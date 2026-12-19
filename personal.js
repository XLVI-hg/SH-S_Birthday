// Ubah isi hadiah di sini. Simpan file sebagai UTF-8.
// Gunakan tanda petik dua dan pertahankan koma di tiap daftar.
window.HADIAH = {
  kode: "231203",                 // Enam digit. Ini bagian dari kejutan, bukan pengaman.
  nama: "You",                   // Misalnya "Naya"
  judulKunci: "For You, My Love",
  tanggal: "23rd December",
  pengirim: "Ivan",
  buket: [                       // Urutan dari atas, kiri, kanan, depan kiri, depan kanan.
    { judul: "Untuk mimpimu", pesan: "Semoga satu mimpi yang masih kamu simpan diam-diam mulai menemukan jalannya tahun ini." },
    { judul: "Untuk pagimu", pesan: "Semoga lebih sering ada pagi ketika kamu bangun dengan hati ringan dan sesuatu yang kamu tunggu-tunggu." },
    { judul: "Untuk tawamu", pesan: "Semoga banyak hal kecil bikin kamu ketawa sampai lupa tadi mau cerita apa." },
    { judul: "Untuk hari yang berat", pesan: "Kalau suatu hari semuanya terasa terlalu ramai, semoga kamu punya tempat yang nyaman untuk pulang dan beristirahat." },
    { judul: "Untuk dirimu", pesan: "Semoga kamu bisa melihat betapa berharganya dirimu, bahkan di hari saat kamu merasa biasa-biasa saja." }
  ],
  surat: {
    salam: "Hai, kamu.",
    paragraf: [
      "Dari semua tanggal di bulan Desember, ada satu yang selalu gampang aku ingat. Tanggal 23. Hari ketika dunia kedatangan kamu.",
      "Tadi aku sempat mikir, kalau bisa membungkus satu hal untukmu, aku mau kasih apa, ya? Rasanya aku mau membungkus satu hari yang tenang. Kamu bangun tanpa alarm, makan makanan favoritmu, lalu ketawa sampai pipimu pegal.",
      "Aku senang pernah mengenalmu. Terima kasih untuk cerita-cerita kecil yang dulu bikin hari biasa terasa istimewa.",
      "Di umur yang baru ini, semoga kamu punya waktu untuk hal-hal yang kamu sayang, keberanian untuk mencoba lagi, dan cukup ruang untuk jadi dirimu sendiri."
    ],
    penutup: "Selamat ulang tahun. Semoga hari ini baik sekali sama kamu.",
    tandaTangan: "Dengan tulus,"
  },
  // Ganti gambar dengan foto milikmu, misalnya "media/senja.jpg". Bisa tambah atau hapus entri.
  foto: [
    { gambar: "assets/senja.svg", alt: "Matahari tenggelam di laut", keterangan: "Langit sore yang ingin kusimpan." },
    { gambar: "assets/hujan.svg", alt: "Dua cangkir di dekat jendela ketika hujan", keterangan: "Obrolan yang membuat kita lupa waktu." },
    { gambar: "assets/malam.svg", alt: "Bulan sabit dan lampu-lampu kota", keterangan: "Jalan pulang yang terasa terlalu cepat." }
  ],
  // Sediakan sendiri audio yang boleh kamu bagikan. Kosongkan file untuk memilih dari perangkat.
  // Jika ada lagu, tombol nada memutarnya. Tidak ada autoplay saat membuka situs.
  musikLatar: "",                 // Misalnya "media/latar.mp3"
  playlist: [
    { judul: "Untuk mengawali harimu", artis: "", file: "" },
    { judul: "Saat perjalanan pulang", artis: "", file: "" },
    { judul: "Sebelum kamu terlelap", artis: "", file: "" }
  ],
  alasan: [
    "Kamu membuatku lebih peka sama hal-hal kecil yang biasanya terlewat.",
    "Aku suka caramu bercerita waktu kamu lagi bersemangat tentang sesuatu.",
    "Berkat kamu, aku tahu betapa menyenangkannya punya seseorang untuk diajak tertawa karena hal sepele.",
    "Ada lagu-lagu bagus yang mungkin nggak pernah kudengar kalau aku nggak kenal kamu.",
    "Kamu pernah membuat hari yang panjang terasa jauh lebih ringan.",
    "Mengenalmu mengajarkanku untuk lebih berani bilang terima kasih.",
    "Aku senang pernah punya kesempatan untuk melihat dunia dari sudut pandangmu."
  ],
  akhir: "Semoga ada banyak hari di tahun ini yang membuatmu tersenyum saat mengingatnya nanti."
};
