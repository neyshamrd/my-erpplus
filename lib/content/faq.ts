export const faq = {
  metaTitle: "FAQ & Pusat Bantuan",
  metaDescription:
    "Jawaban atas pertanyaan yang sering diajukan seputar MyERP Plus: manfaat, modul, fasilitas, kustomisasi, dan efisiensi biaya.",
  title: "FAQ & Pusat Bantuan",
  description:
    "Temukan jawaban atas pertanyaan yang sering diajukan seputar MyERP Plus, atau jelajahi sumber bantuan lainnya.",

  // Pencarian & filter
  searchPlaceholder: "Cari pertanyaan (contoh: modul, biaya, kustomisasi)...",
  searchAriaLabel: "Cari pertanyaan",
  clearSearchLabel: "Hapus pencarian",
  countText: "Menampilkan {shown} dari {total} pertanyaan",
  filterAriaLabel: "Filter kategori pertanyaan",
  allCategoriesLabel: "Semua",
  expandAllLabel: "Buka semua",
  collapseAllLabel: "Tutup semua",
  emptyTitle: "Pertanyaan tidak ditemukan",
  emptyText:
    "Coba kata kunci lain, atau hubungi tim kami untuk pertanyaan yang belum terjawab.",
  resetButton: "Reset pencarian",

  // Kategori (dipakai chip filter)
  categories: [
    { id: "umum", label: "Umum" },
    { id: "fitur", label: "Fitur & Modul" },
    { id: "layanan", label: "Layanan & Biaya" },
  ],

  // Daftar pertanyaan
  items: [
    {
      id: "apa-itu-myerp-plus",
      category: "umum",
      question: "Apa itu MyERP Plus?",
      answer:
        "MyERP Plus adalah solusi Enterprise Resource Planning (ERP) berbasis web untuk mengelola berbagai aspek operasional bisnis, seperti finance & accounting, inventory & warehouse, purchase management, sales & distribution management, fixed asset, production, dan modul lainnya. Manfaat utamanya adalah pengelolaan bisnis yang mudah, cepat, dan akurat.",
    },
    {
      id: "manfaat-utama",
      category: "umum",
      question: "Apa manfaat utama menggunakan MyERP Plus untuk bisnis saya?",
      answer:
        "MyERP Plus memberikan efisiensi dalam pencatatan dan perhitungan transaksi bisnis, akses yang mudah, serta pemantauan keuangan yang lebih baik. Sistem ini juga membantu menghemat biaya, mengoptimalkan sumber daya manusia, dan meningkatkan efisiensi melalui otomatisasi proses.",
    },
    {
      id: "pengetahuan-akuntansi",
      category: "umum",
      question:
        "Apakah pengguna MyERP Plus harus memiliki pengetahuan akuntansi yang mendalam?",
      answer:
        "Tidak perlu. MyERP Plus dirancang untuk berbagai kalangan, termasuk yang belum mendalami akuntansi. Antarmukanya ramah pengguna dan banyak prosesnya diotomatisasi, sehingga pemilik bisnis dan tim dapat memakainya tanpa harus menguasai rumus-rumus akuntansi.",
    },
    {
      id: "analisis-data",
      category: "fitur",
      question:
        "Bagaimana MyERP Plus mempermudah pengguna untuk melakukan analisis data dan statistik?",
      answer:
        "MyERP Plus menyediakan fasilitas analisis data dan statistik yang mudah diakses, sehingga pengguna dapat memperoleh wawasan mendalam tentang kinerja bisnis mereka.",
    },
    {
      id: "fasilitas-lengkap",
      category: "fitur",
      question:
        "Apa saja fasilitas yang ditawarkan oleh MyERP Plus untuk memenuhi kebutuhan bisnis secara lengkap?",
      answer:
        "Fasilitas tambahan yang tersedia antara lain statistik dan analisis data, transaksi multi mata uang, manajemen gudang berbasis banyak lokasi, akses multi pengguna, dukungan untuk banyak proyek, divisi, dan pusat biaya, serta pembuatan dan pembongkaran paket produk. Semuanya dirancang agar kebutuhan bisnis Anda terpenuhi secara lengkap.",
    },
    {
      id: "multi-pengguna",
      category: "fitur",
      question:
        "Bagaimana fitur akses multi pengguna pada MyERP Plus mendukung kolaborasi tim dalam suatu organisasi?",
      answer:
        "Fitur akses multi pengguna dirancang untuk memudahkan kolaborasi tim. Setiap anggota tim dapat berkontribusi dan mengakses informasi yang relevan sesuai dengan perannya.",
    },
    {
      id: "modul-tersedia",
      category: "fitur",
      question:
        "Apa saja modul yang disediakan oleh MyERP Plus dan bagaimana dapat membantu mengatasi batasan dalam mengelola aspek bisnis?",
      answer:
        "MyERP Plus menyediakan modul lengkap, yaitu Finance & Accounting, Inventory & Warehouse, Purchase Management, Sales & Distribution Management, Fixed Asset, Production, Klinik & Rumah Sakit, Sekolah & Perguruan Tinggi, dan Point of Sales (POS). Dengan ragam modul ini, tidak ada lagi batasan dalam mengelola berbagai aspek bisnis Anda.",
    },
    {
      id: "kustomisasi",
      category: "layanan",
      question:
        "Apakah MyERP Plus menyediakan layanan kustomisasi untuk memenuhi kebutuhan bisnis yang unik?",
      answer:
        "Ya. Kami memahami bahwa setiap bisnis memiliki kebutuhan yang unik, sehingga tersedia layanan kustomisasi berupa pembuatan modul dan laporan khusus sesuai kebutuhan Anda. Kami siap bekerja sama untuk menyusun solusi yang selaras dengan visi dan kebutuhan bisnis Anda.",
    },
    {
      id: "hemat-biaya",
      category: "layanan",
      question: "Bagaimana MyERP dapat membantu dalam menghemat biaya sistem akuntansi?",
      answer:
        "MyERP dapat digunakan dengan biaya yang lebih terjangkau dibandingkan sistem akuntansi tradisional atau manual. Dengan berkurangnya tenaga kerja dan waktu untuk proses manual, bisnis memperoleh efisiensi biaya yang signifikan.",
    },
  ],

  // Pusat Bantuan (kartu di samping daftar pertanyaan)
  helpTitle: "Pusat Bantuan",
  helpDescription: "Butuh bantuan lain? Pilih salah satu sumber di bawah ini.",
    helpCards: [
    {
      id: "docs",
      icon: "docs",
      title: "Dokumentasi",
      description: "Unduh flowchart dan aset dokumentasi per modul.",
      href: "/dokumen",
    },
    {
      id: "video",
      icon: "video",
      title: "Video Tutorial",
      description: "Tonton demo dan tutorial penggunaan modul.",
      href: "/dokumen#video-tutorial",
    },
    {
      id: "contact",
      icon: "contact",
      title: "Hubungi Kami",
      description: "Konsultasi langsung dengan tim MyERP Plus.",
      href: "/kontak",
    },
  ],

  // Banner ajakan di bawah halaman
  ctaTitle: "Masih Punya Pertanyaan?",
  ctaText:
    "Tim kami siap membantu menjawab kebutuhan Anda. Hubungi kami atau coba langsung MyERP Plus.",
  ctaPrimaryLabel: "Coba Gratis 30 Hari",
  ctaSecondaryLabel: "Hubungi Kami",
  ctaSecondaryHref: "/kontak",
};