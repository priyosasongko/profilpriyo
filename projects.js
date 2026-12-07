/* =========================================================
   PRIYO SASONGKO PORTFOLIO — projects.js
   File ini HANYA berisi data proyek.
   Kartu proyek dan isi modal dibuat otomatis oleh script.js.

   Untuk menambah, mengubah, atau menghapus proyek, cukup
   edit file ini. Kamu tidak perlu menyentuh index.html.
   ========================================================= */


/* ---------------------------------------------------------
   DAFTAR KATEGORI
   - Nama di sebelah kiri (web, uiux, system, academic) adalah
     "kode kategori". Kode ini harus SAMA dengan nilai
     data-filter pada tombol filter di index.html.
   - Tulisan di sebelah kanan adalah label yang tampil di kartu.
   --------------------------------------------------------- */
const projectCategories = {
  web: "Web Development",
  uiux: "UI/UX",
  system: "System Information",
  academic: "Academic Projects"
};


/* ---------------------------------------------------------
   DAFTAR PROYEK
   Semua isi di bawah adalah CONTOH PLACEHOLDER.
   Ganti dengan proyek aslimu. Jika sebuah proyek benar-benar
   milikmu dan sudah selesai, ubah isPlaceholder menjadi false
   agar tanda "Contoh" pada kartu hilang.

   Penjelasan field:
   id            : nomor unik, tidak boleh sama dengan proyek lain
   title         : nama proyek
   category      : kode kategori (web / uiux / system / academic)
   shortDesc     : deskripsi singkat untuk kartu
   description   : deskripsi lengkap untuk modal
   goal          : tujuan proyek
   problem       : masalah yang ingin diselesaikan
   technologies  : daftar teknologi, tulis dalam tanda kutip
   process       : langkah pengerjaan, satu langkah per baris
   role          : peranmu dalam proyek
   result        : hasil proyek
   thumbnail     : lokasi gambar di assets/images/projects/
                   (jika file belum ada, tampil inisial cadangan)
   github        : link GitHub, isi "" jika tidak ada
   demo          : link Live Demo, isi "" jika tidak ada
   isPlaceholder : true = contoh, false = proyek asli
   --------------------------------------------------------- */
const projects = [

  /* ---------- Proyek 1 ---------- */
  {
    id: 1,
    title: "Gym Workout Planner Website",
    category: "web",
    shortDesc: "Website untuk membantu pengguna melihat jadwal latihan gym, informasi latihan, dan program workout.",
    description: "Website untuk membantu pengguna melihat jadwal latihan gym, informasi latihan, dan program workout. Pengguna dapat memilih program sesuai tujuannya lalu melihat daftar gerakan dan jadwal mingguannya.",
    goal: "Mempermudah pengguna menyusun dan mengikuti jadwal latihan gym secara teratur.",
    problem: "Jadwal dan program latihan sering dicatat secara terpisah sehingga sulit diikuti dan mudah terlewat.",
    technologies: ["HTML", "CSS", "JavaScript"],
    process: [
      "Menentukan fitur utama dan alur penggunaan website",
      "Merancang tampilan halaman (wireframe)",
      "Membuat struktur halaman dengan HTML dan CSS",
      "Menambahkan interaksi dengan JavaScript",
      "Menguji tampilan di berbagai ukuran layar"
    ],
    role: "Contoh placeholder: ganti dengan peranmu, misalnya perancang tampilan dan pembuat seluruh kode.",
    result: "Contoh placeholder: ganti dengan hasil nyata proyekmu.",
    thumbnail: "assets/images/projects/gym-planner.png",
    github: "",
    demo: "",
    isPlaceholder: true
  },

  /* ---------- Proyek 2 ---------- */
  {
    id: 2,
    title: "Catatan Hutang Teman",
    category: "system",
    shortDesc: "Aplikasi sederhana untuk mencatat transaksi hutang, nominal, nama teman, dan status pembayaran.",
    description: "Aplikasi sederhana untuk mencatat transaksi hutang, nominal, nama teman, dan status pembayaran. Pengguna dapat melihat siapa saja yang masih berhutang dan menandai hutang yang sudah lunas.",
    goal: "Membantu pencatatan hutang piutang antar teman agar lebih rapi dan mudah dilacak.",
    problem: "Catatan hutang yang hanya diingat atau ditulis sembarangan mudah terlupa dan bisa menimbulkan salah paham.",
    technologies: ["JavaScript", "HTML", "CSS", "MySQL"],
    process: [
      "Menganalisis kebutuhan pencatatan hutang",
      "Merancang data yang dicatat: nama, nominal, tanggal, status",
      "Membuat desain tampilan formulir dan daftar",
      "Mengimplementasikan fitur tambah, ubah, dan hapus catatan",
      "Menguji fitur dengan data contoh"
    ],
    role: "Contoh placeholder: ganti dengan peranmu, misalnya analis kebutuhan dan pengembang.",
    result: "Contoh placeholder: ganti dengan hasil nyata proyekmu.",
    thumbnail: "assets/images/projects/catatan-hutang.png",
    github: "",
    demo: "",
    isPlaceholder: true
  },

  /* ---------- Proyek 3 ---------- */
  {
    id: 3,
    title: "Shoe Cleaning Business Website",
    category: "web",
    shortDesc: "Konsep website bisnis layanan perawatan dan pembersihan sepatu dengan informasi layanan, harga, dan kontak.",
    description: "Konsep website bisnis layanan perawatan dan pembersihan sepatu dengan informasi layanan, harga, dan kontak. Website ini dirancang agar calon pelanggan mudah memahami layanan dan menghubungi pemilik usaha.",
    goal: "Menyajikan informasi layanan usaha secara jelas dan menarik bagi calon pelanggan.",
    problem: "Usaha kecil sering belum memiliki halaman resmi yang memuat daftar layanan, harga, dan cara menghubungi.",
    technologies: ["HTML", "CSS", "JavaScript", "Figma"],
    process: [
      "Menentukan konsep dan target pelanggan",
      "Membuat rancangan tampilan di Figma",
      "Menyusun halaman layanan, harga, dan kontak",
      "Membuat tampilan responsif untuk HP",
      "Meninjau ulang isi dan tampilan"
    ],
    role: "Contoh placeholder: ganti dengan peranmu, misalnya perancang UI dan pembuat website.",
    result: "Contoh placeholder: ganti dengan hasil nyata proyekmu.",
    thumbnail: "assets/images/projects/shoe-cleaning.png",
    github: "",
    demo: "",
    isPlaceholder: true
  },

  /* ---------- Proyek 4 ---------- */
  {
    id: 4,
    title: "Database Management Project",
    category: "academic",
    shortDesc: "Proyek perancangan database yang mencakup ERD, struktur tabel, relasi, dan pengelolaan data.",
    description: "Proyek perancangan database yang mencakup ERD, struktur tabel, relasi, dan pengelolaan data. Proyek ini menunjukkan proses merancang database dari analisis kebutuhan sampai pengelolaan data dengan MySQL.",
    goal: "Merancang database yang terstruktur, konsisten, dan mudah dikelola.",
    problem: "Data yang tidak terorganisir menyebabkan duplikasi, sulit dicari, dan rawan tidak konsisten.",
    technologies: ["MySQL", "ERD", "Database Design"],
    process: [
      "Mengidentifikasi kebutuhan data",
      "Menggambar ERD (Entity Relationship Diagram)",
      "Menentukan tabel, kolom, dan relasi",
      "Membuat database dan tabel di MySQL",
      "Menguji pengelolaan data dengan query"
    ],
    role: "Contoh placeholder: ganti dengan peranmu dalam proyek ini.",
    result: "Contoh placeholder: ganti dengan hasil nyata proyekmu.",
    thumbnail: "assets/images/projects/database-project.png",
    github: "",
    demo: "",
    isPlaceholder: true
  }

  /* ---------------------------------------------------------
     CARA MENAMBAH PROYEK BARU:
     1. Salin satu blok proyek di atas (dari { sampai }).
     2. Beri tanda koma "," setelah blok sebelumnya.
     3. Tempel di bawahnya, lalu ganti id dengan nomor baru
        dan ubah isinya.

     CARA MENGHAPUS PROYEK:
     Hapus satu blok { ... } beserta koma yang menyertainya.
     --------------------------------------------------------- */
];