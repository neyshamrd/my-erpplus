export const clientProfiles = {
  backLabel: "Kembali ke Daftar Klien",
  modulesSectionTitle: "Modul MyERP yang Digunakan",
  profileSectionTitle: "Tentang Perusahaan",
  ctaTitle: "Ingin Menerapkan Alur Serupa di Perusahaan Anda?",
  ctaText:
    "Diskusikan kebutuhan modul dan proses bisnis Anda bersama tim PT You profit Indonesia.",
  ctaButton: "Coba Gratis 30 Hari",

  //BARU: konten dummy perbandingan Sebelum vs Sesudah (default semua klien)
  defaultBeforeAfter: {
    sectionTitle: "Sebelum vs Sesudah Menggunakan MyERP Plus",
    sectionSubtitle:
      "Perbandingan langsung dampak efisiensi operasional sebelum dan sesudah perusahaan mengintegrasikan MyERP Plus ke alur kerja.",
    beforeBadge: "Sebelum MyERP Plus",
    afterBadge: "Sesudah MyERP Plus",
    hint: "Geser garis tengah untuk membandingkan",
    rows: [
      {
        icon: "document",
        label: "Pencatatan Transaksi",
        before: "Input manual berulang di banyak file Excel",
        after: "Satu sistem, jurnal tercatat otomatis",
      },
      {
        icon: "stock",
        label: "Akurasi Stok",
        before: "Selisih stok sering ditemukan saat opname",
        after: "Saldo stok real-time & akurat",
      },
      {
        icon: "clock",
        label: "Waktu Closing Bulanan",
        before: "5 - 7 hari kerja setiap akhir bulan",
        after: "1 - 2 hari, laporan siap",
      },
      {
        icon: "team",
        label: "Koordinasi Antar Divisi",
        before: "Rekap manual, data sering tidak sinkron",
        after: "Data terpusat & dapat diakses lintas divisi",
      },
      {
        icon: "report",
        label: "Pelaporan Manajemen",
        before: "Laporan disusun manual & sering terlambat",
        after: "Dashboard & laporan tersedia real-time",
      },
    ],
  },

  items: {
    "pt-kawata-indonesia": {
      slug: "pt-kawata-indonesia",
      companyName: "PT Kawata Indonesia",
      shortName: "Kawata",
      industry: "Manufaktur",
      location: "Jababeka Techno Park, Blok E No.2-C KIJ III, Pasirgombong, Kec. Cikarang Utara, Kabupaten Bekasi, Jawa Barat.",
      logoSrc: "/logos/kawata.png",
      headline:
        "PT Kawata Indonesia Menyatukan Alur Produksi, Stok & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk menjaga ketertelusuran material, proses produksi, serta pelaporan keuangan.",
      highlights: [
        { value: "Terintegrasi", label: "Produksi, Stok & Akuntansi" },
        { value: "Real-Time", label: "Monitoring Saldo & Jurnal" },
      ],
      aboutCompany: [
        "PT Kawata Indonesia beroperasi di bidang manufaktur dengan kebutuhan pengelolaan material, jadwal kerja produksi, serta pelaporan operasional yang terstruktur.",
        "Melalui implementasi MyERP Plus, proses pencatatan transaksi dari gudang dan lantai produksi terhubung langsung ke pembukuan sehingga meminimalkan input berulang.",
      ],
      // Contoh override khusus klien (opsional). Hapus jika ingin memakai default.
      beforeAfterRows: [
        {
          icon: "document",
          label: "Pencatatan Produksi",
          before: "Laporan produksi dicatat manual di kertas & Excel",
          after: "Work Order & hasil produksi tercatat langsung di sistem",
        },
        {
          icon: "stock",
          label: "Stok Bahan Baku",
          before: "Saldo bahan baku sulit dipantau saat produksi berjalan",
          after: "Saldo stok & pemakaian material real-time",
        },
        {
          icon: "finance",
          label: "Biaya Produksi",
          before: "Kalkulasi biaya dihitung manual di akhir bulan",
          after: "Biaya produksi terhitung otomatis & masuk jurnal",
        },
        {
          icon: "report",
          label: "Pelaporan Keuangan",
          before: "Rekonsiliasi stok dan jurnal memakan waktu berhari-hari",
          after: "Laporan keuangan terpusat siap kapan saja",
        },
      ],
      usedModules: [
        {
          title: "Manufaktur & Produksi",
          description:
            "Mengelola BOM, Work Order, alur proses produksi, serta kalkulasi biaya produksi.",
          href: "/modul/manufaktur",
        },
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok bahan baku, barang dalam proses, dan barang jadi secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-topla-abadi-jaya": {
      slug: "pt-topla-abadi-jaya",
      companyName: "PT Topla Abadi Jaya",
      shortName: "Topla",
      industry: "Plastik Injeksi",
      location: "Kawasan Industri, Jl. Mm 2100 Jl. Sulawesi III No.2-37 Blok M 28, Gandamekar, Cikarang Barat, Kabupaten Bekasi, Jawa Barat.",
      logoSrc: "/logos/topla.png",
      headline:
        "PT Topla Abadi Jaya Meningkatkan Ketertiban Produksi & Stok dengan MyERP Plus",
      summary:
        "Profil perusahaan dan penggunaan modul MyERP Plus untuk mendukung operasional plastik injeksi, pengendalian stok, dan akuntansi.",
      highlights: [
        { value: "Otomatis", label: "Jurnal Stok & Biaya Produksi" },
        { value: "Terpusat", label: "Data Operasional & Keuangan" },
      ],
      aboutCompany: [
        "PT Topla Abadi Jaya bergerak di sektor plastik injeksi yang menuntut ketepatan pemakaian bahan baku, penjadwalan work order, serta akurasi pencatatan persediaan.",
        "Dengan MyERP Plus, setiap pergerakan material dan hasil produksi tercatat secara konsisten dalam satu basis data.",
      ],
      usedModules: [
        {
          title: "Manufaktur & Produksi",
          description:
            "Menangani struktur BOM, Work Order, serta pencatatan hasil produksi.",
          href: "/modul/manufaktur",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengatur alur permintaan, order pembelian, penerimaan barang, dan hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyediakan buku besar, hutang/piutang, serta laporan keuangan.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-ikuyo-indonesia": {
      slug: "pt-ikuyo-indonesia",
      companyName: "PT Ikuyo Indonesia",
      shortName: "Ikuyo",
      industry: "Manufaktur Komponen",
      location: "Kawasan Greenland, Batavia, Blok AB No. 48-49, Kota Deltamas, Sukamahi, Kec. Cikarang Pusat, Kabupaten Bekasi, Jawa Barat.",
      logoSrc: "/logos/ikuyo.png",
      headline:
        "PT Ikuyo Indonesia Menyelaraskan Pengadaan, Gudang & Produksi di MyERP Plus",
      summary:
        "Profil perusahaan dan modul MyERP Plus yang digunakan untuk mendukung rantai pasok, gudang, dan pelaporan.",
      highlights: [
        { value: "End-to-End", label: "Pengadaan hingga Pelaporan" },
        { value: "Akurat", label: "Kontrol Stok & Mutasi" },
      ],
      aboutCompany: [
        "PT Ikuyo Indonesia menjalankan operasional manufaktur komponen dengan kebutuhan koordinasi yang ketat antara pengadaan, penyimpanan gudang, dan produksi.",
        "MyERP Plus membantu menyatukan dokumen transaksi agar alur kerja tim lebih cepat dan terdokumentasi.",
      ],
      usedModules: [
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Menyusun alur PR, PO, GRN, dan PI yang terhubung ke persediaan.",
          href: "/modul/pembelian",
        },
        {
          title: "Inventaris & Gudang",
          description:
            "Mengelola multi-gudang, mutasi stok, serta stock opname.",
          href: "/modul/inventaris",
        },
        {
          title: "Manufaktur & Produksi",
          description:
            "Mendukung perencanaan produksi dan pemantauan WIP.",
          href: "/modul/manufaktur",
        },
      ],
    },
    "pt-motasa-indonesia": {
      slug: "pt-motasa-indonesia",
      companyName: "PT Motasa Indonesia",
      shortName: "Motasa",
      industry: "Manufaktur",
      location: "Jl. A. Yani, Wonosari, Sumbertanggul, Kec. Mojosari, Kabupaten Mojokerto, Jawa Timur.",
      logoSrc: "/logos/motasa.png",
      headline:
        "PT Motasa Indonesia Memperkuat Koordinasi PPIC, Stok & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan penerapan modul MyERP Plus untuk mendukung kelancaran operasional manufaktur.",
      highlights: [
        { value: "Terpadu", label: "PPIC, Gudang & Penjualan" },
        { value: "Transparan", label: "Status Dokumen & Stok" },
      ],
      aboutCompany: [
        "PT Motasa Indonesia merupakan perusahaan manufaktur yang mengandalkan sinkronisasi antara rencana produksi, ketersediaan material, dan pengiriman barang jadi.",
        "Penerapan MyERP Plus membantu mengurangi ketergantungan pada rekap manual antar divisi.",
      ],
      usedModules: [
        {
          title: "Manufaktur & Produksi",
          description:
            "Mengelola alur kerja produksi dan pemakaian material.",
          href: "/modul/manufaktur",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur SQ, SO, DO, dan SI terhubung stok dan piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan laporan keuangan dan jurnal akuntansi terintegrasi.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-narumi-indonesia-mfg": {
      slug: "pt-narumi-indonesia-mfg",
      companyName: "PT Narumi Indonesia Mfg (NIM)",
      shortName: "Narumi (NIM)",
      industry: "Manufaktur Keramik",
      location: "EJIP Industrial Park Plot 7L-1 (dan Plot 7K-2 / Jl. Citanduy 6 No. Plot 7K-2), Desa Sukaresmi, Cikarang Selatan, Kabupaten Bekasi, Jawa Barat.",
      logoSrc: "/logos/narumi.png",
      headline:
        "PT Narumi Indonesia Mfg Meningkatkan Visibilitas Produksi & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan modul MyERP Plus yang digunakan untuk mendukung proses manufaktur dan akuntansi.",
      highlights: [
        { value: "Terkontrol", label: "Proses & Evaluasi Biaya" },
        { value: "Terstandar", label: "Jejak Audit & Laporan" },
      ],
      aboutCompany: [
        "PT Narumi Indonesia Mfg bergerak di bidang manufaktur keramik dengan tahapan proses dan kontrol kualitas yang terstruktur.",
        "Melalui MyERP Plus, data operasional dan keuangan dikelola secara terpusat untuk mendukung evaluasi kinerja pabrik.",
      ],
      usedModules: [
        {
          title: "Manufaktur & Produksi",
          description:
            "Mendukung pencatatan tahapan produksi, WIP, dan hasil akhir.",
          href: "/modul/manufaktur",
        },
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau stok bahan baku, pendukung, dan produk jadi.",
          href: "/modul/inventaris",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyusun jurnal otomatis dan pelaporan keuangan.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-prima-copper-industri": {
      slug: "pt-prima-copper-industri",
      companyName: "PT Prima Copper Industri",
      shortName: "Prima Copper",
      industry: "Pengolahan Logam",
      location: "Jl. Halim Perdana Kusuma No. 88, Batuceper, Tangerang, Banten, Indonesia",
      logoSrc: "/logos/pci.jpg",
      headline:
        "PT Prima Copper Industri Mengoptimalkan Stok, Penjualan & Akuntansi di MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung operasional pengolahan logam dan distribusi.",
      highlights: [
        { value: "Presisi", label: "Saldo Stok & Lot/Batch" },
        { value: "Terhubung", label: "Penjualan, Stok & Jurnal" },
      ],
      aboutCompany: [
        "PT Prima Copper Industri bergerak di sektor pengolahan logam dengan kebutuhan ketepatan pengelolaan stok, pemenuhan pesanan pelanggan, serta pencatatan akuntansi.",
        "MyERP Plus menyatukan alur transaksi agar informasi stok dan piutang selalu selaras.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Mengelola saldo stok, lot/batch, dan mutasi antar gudang.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Menangani pesanan pelanggan, surat jalan, invoice, dan piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menghubungkan transaksi operasional ke buku besar dan laporan keuangan.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-unggul-jaya-sejahtera": {
      slug: "pt-unggul-jaya-sejahtera",
      companyName: "PT Unggul Jaya Sejahtera",
      shortName: "Unggul Jaya",
      industry: "Alat Kesehatan",
      location: "Jl. K.H. Ahmad Dahlan No. 205, Samborejo, Kec. Tirto, Kota Pekalongan, Jawa Tengah.",
      logoSrc: "/logos/ujs.jpg",
      headline:
        "PT Unggul Jaya Sejahtera Menata Distribusi, Inventaris & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan modul MyERP Plus yang digunakan untuk mendukung operasional alat kesehatan dan distribusi.",
      highlights: [
        { value: "Terukur", label: "Distribusi & Piutang Dagang" },
        { value: "Tertib", label: "Dokumentasi & Pelaporan" },
      ],
      aboutCompany: [
        "PT Unggul Jaya Sejahtera bergerak di bidang alat kesehatan dengan kebutuhan ketertelusuran barang, ketepatan pengiriman, serta pelaporan administrasi yang rapi.",
        "Dengan MyERP Plus, alur pengadaan, penyimpanan, pengiriman, dan pencatatan keuangan berjalan saling terhubung.",
      ],
      usedModules: [
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan barang hingga penerimaan dan pencatatan hutang.",
          href: "/modul/pembelian",
        },
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau ketersediaan stok dan mutasi barang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur order, pengiriman, penagihan, dan aging piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyediakan jurnal otomatis dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-nanda-persada-transport": {
      slug: "pt-nanda-persada-transport",
      companyName: "PT Nanda Persada Transport",
      shortName: "Nanda Persada",
      industry: "Ekspedisi & Logistik",
      location: "Jl. Raya Bekasi KM. 18, No. 08, Jatinegara Kaum, Pulogadung, East Jakarta, DKI Jakarta.",
      logoSrc: "/logos/npt.png",
      headline:
        "PT Nanda Persada Transport Menyederhanakan Operasional & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan modul MyERP Plus yang digunakan untuk mendukung operasional ekspedisi dan akuntansi.",
      highlights: [
        { value: "Terintegrasi", label: "Penagihan & Buku Besar" },
        { value: "Terpantau", label: "Aset & Biaya Operasional" },
      ],
      aboutCompany: [
        "PT Nanda Persada Transport bergerak di bidang ekspedisi dan logistik dengan kebutuhan pencatatan penagihan, biaya operasional, serta aset yang teratur.",
        "Melalui MyERP Plus, pencatatan transaksi dan laporan keuangan dapat dipantau lebih ringkas dalam satu sistem.",
      ],
      usedModules: [
        {
          title: "Penjualan & Distribusi",
          description:
            "Mendukung pencatatan layanan, penagihan, dan pemantauan piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Manajemen Aset Tetap",
          description:
            "Membantu pencatatan aset dan jadwal penyusutan.",
          href: "/modul/aset",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan buku besar, kas/bank, dan laporan keuangan.",
          href: "/modul/finansial",
        },
      ],
    },
    "klinik-beauty-medika": {
      slug: "klinik-beauty-medika",
      companyName: "Klinik Beauty Medika",
      shortName: "Beauty Medika",
      industry: "Klinik Kesehatan & Kecantikan",
      location:
        "Ruko Grand Soekarno Hatta No. 9, Mojolangu, Kec. Lowokwaru, Kota Malang, Jawa Timur.",
      logoSrc: "/logos/beauty_medika.jpg",
      headline:
        "Klinik Beauty Medika Menyatukan Stok Obat, Layanan Klinik & Keuangan dengan MyERP Plus",
      summary:
        "Profil klinik dan pemanfaatan modul MyERP Plus untuk mendukung pengelolaan persediaan produk perawatan, transaksi layanan cabang, serta pelaporan keuangan terpusat.",
      highlights: [
        { value: "Terpusat", label: "Stok Produk & Multi-Cabang" },
        { value: "Real-Time", label: "Transaksi Layanan & Jurnal" },
      ],
      aboutCompany: [
        "Klinik Beauty Medika merupakan klinik kesehatan kulit dan perawatan estetika yang telah beroperasi sejak 2009 dengan layanan perawatan wajah serta produk perawatan kulit resmi BPOM di berbagai cabang.",
        "Melalui MyERP Plus, pengelolaan persediaan produk dan bahan habis pakai klinik, pencatatan transaksi layanan, hingga pelaporan keuangan antar cabang dapat dipantau secara teratur dalam satu sistem terintegrasi.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau stok produk skincare, bahan habis pakai klinik, serta mutasi barang antar cabang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mendukung pencatatan transaksi layanan, penjualan produk perawatan, dan penagihan.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengatur alur pengadaan produk, penerimaan barang, dan kontrol hutang pemasok.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-berliando-mitra-abadi": {
      slug: "pt-berliando-mitra-abadi",
      companyName: "PT Berliando Mitra Abadi",
      shortName: "Berliando Mitra Abadi",
      industry: "Alat Kesehatan",
      location: "Denpasar, Bali.",
      logoSrc: "/logos/berliando_mitra.png",
      headline:
        "PT Berliando Mitra Abadi Menyatukan Operasional & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung operasional bisnis dan pelaporan keuangan di Denpasar, Bali.",
      highlights: [
        { value: "Terintegrasi", label: "Operasional & Keuangan" },
        { value: "Real-Time", label: "Monitoring Transaksi & Stok" },
      ],
      aboutCompany: [
        "PT Berliando Mitra Abadi beroperasi di wilayah Denpasar, Bali, dengan kebutuhan pencatatan transaksi operasional serta pengelolaan administrasi dan keuangan yang terstruktur.",
        "Melalui MyERP Plus, proses pencatatan transaksi dan pelaporan keuangan dikelola secara terpusat agar lebih rapi dan mudah dipantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok dan mutasi barang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur transaksi penjualan, pengiriman, penagihan, dan piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-bumi-perkasa-lancar": {
      slug: "pt-bumi-perkasa-lancar",
      companyName: "PT Bumi Perkasa Lancar",
      shortName: "Bumi Perkasa Lancar",
      industry: "Manufaktur Sepeda",
      location:
        "Jl. Terboyo Industri III No. 2, Kawasan Industri Terboyo Megah, Terboyo Wetan, Kec. Genuk, Kota Semarang, Jawa Tengah.",
      logoSrc: "/logos/bumi_perkasa_lancar.png",
      headline:
        "PT Bumi Perkasa Lancar Menyatukan Perakitan, Stok & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung operasional perakitan sepeda, pengendalian stok komponen, serta pencatatan keuangan.",
      highlights: [
        { value: "Terintegrasi", label: "Produksi, Stok & Akuntansi" },
        { value: "Real-Time", label: "Monitoring Komponen & Jurnal" },
      ],
      aboutCompany: [
        "PT Bumi Perkasa Lancar merupakan perusahaan manufaktur di kawasan industri Terboyo, Semarang, yang bergerak di bidang perakitan sepeda dengan kebutuhan pengelolaan komponen, jadwal perakitan, serta pembukuan yang tertib.",
        "Melalui MyERP Plus, alur pencatatan mutasi material, proses perakitan, serta pelaporan keuangan dikelola secara terpusat untuk mendukung ketepatan operasional dan pelaporan.",
      ],
      usedModules: [
        {
          title: "Manufaktur & Produksi",
          description:
            "Mendukung pengelolaan BOM, jadwal perakitan, pemakaian komponen, serta pencatatan hasil produksi.",
          href: "/modul/manufaktur",
        },
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok komponen, suku cadang, dan unit produk jadi secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengatur alur pengadaan komponen, penerimaan barang, dan pencatatan hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, pajak/pembukuan, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-cahaya-mitra-perkasa": {
      slug: "pt-cahaya-mitra-perkasa",
      companyName: "PT Cahaya Mitra Perkasa",
      shortName: "Cahaya Mitra Perkasa",
      industry: "Distributor Sparepart dan Bengkel Otomotif",
      location:
        "Jl. Kodeco, RT 003, Desa Gunung Antasari, Kab. Tanah Bumbu (Batulicin), Kalimantan Selatan.",
      logoSrc: "/logos/cahaya_mitra_perkasa.jpg",
      headline:
        "PT Cahaya Mitra Perkasa Menyatukan Proyek, Stok Material & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung operasional konstruksi, pengendalian material proyek, serta pencatatan keuangan.",
      highlights: [
        { value: "Terintegrasi", label: "Material, Proyek & Keuangan" },
        { value: "Real-Time", label: "Monitoring Stok & Jurnal" },
      ],
      aboutCompany: [
        "PT Cahaya Mitra Perkasa beroperasi di bidang jasa konstruksi dan kontraktor dengan basis operasional di Kabupaten Tanah Bumbu (kawasan Batulicin), Kalimantan Selatan, menangani pekerjaan bangunan gedung maupun infrastruktur sipil.",
        "Melalui MyERP Plus, alur pengadaan material, pemakaian stok proyek, serta pencatatan administrasi dan laporan keuangan dapat dikelola secara terpusat dan terstruktur.",
      ],
      usedModules: [
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengatur alur permintaan, order pembelian material/peralatan, penerimaan barang, serta kontrol hutang pemasok.",
          href: "/modul/pembelian",
        },
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok material, suku cadang, serta mutasi barang antar gudang dan lokasi proyek secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-enshu-indonesia": {
      slug: "pt-enshu-indonesia",
      companyName: "PT. Enshu Indonesia",
      shortName: "Enshu Indonesia",
      industry: "Manufaktur Mesin Produksi",
      location:
        "Ruko Festive Garden Grand Wisata Blok AA16 No.1, Lambangsari, Tambun Selatan, Bekasi, Jawa Barat 17510.",
      logoSrc: "/logos/enshu_indonesia.png",
      headline:
        "PT. Enshu Indonesia Menyatukan Stok Suku Cadang, Penjualan & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung penjualan dan layanan mesin serta suku cadang industri, pengendalian stok, dan pelaporan keuangan.",
      highlights: [
        { value: "Terintegrasi", label: "Stok, Penjualan & Keuangan" },
        { value: "Real-Time", label: "Monitoring Suku Cadang & Jurnal" },
      ],
      aboutCompany: [
        "PT. Enshu Indonesia beroperasi sejak 2009 di bidang penjualan dan layanan mesin serta suku cadang—termasuk peralatan mesin perkakas dan komponen pendukung—dengan kantor di kawasan Grand Wisata, Tambun Selatan, Bekasi.",
        "Melalui MyERP Plus, pengelolaan persediaan suku cadang, transaksi penjualan dan layanan, hingga pencatatan keuangan dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok mesin, suku cadang, serta mutasi barang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur penawaran, pesanan penjualan, pengiriman, penagihan, dan piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan unit dan suku cadang, penerimaan barang, serta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "kap-hari-purnomo-jaswadi": {
      slug: "kap-hari-purnomo-jaswadi",
      companyName: "KAP Hari Purnomo & Jaswadi",
      shortName: "KAP HJA Malang",
      industry: "Jasa Audit, Asurans & Konsultansi Akuntansi",
      location:
        "Perum Griya Shanta H-416, Kota Malang 65142, Jawa Timur, Indonesia.",
      logoSrc: "/logos/kap_hja.jpg",
      headline:
        "KAP Hari Purnomo & Jaswadi Menyelaraskan Pencatatan Akuntansi & Pelaporan Keuangan dengan MyERP Plus",
      summary:
        "Profil kantor akuntan publik dan pemanfaatan MyERP Plus untuk mendukung pengelolaan administrasi, pencatatan akuntansi, serta pelaporan keuangan yang terstruktur dan akurat.",
      highlights: [
        { value: "Terstruktur", label: "Pencatatan Akuntansi & Pelaporan" },
        { value: "Real-Time", label: "Akses Data & Rekap Keuangan" },
      ],
      aboutCompany: [
        "KAP Hari Purnomo & Jaswadi (dikenal sebagai KAP HJA Malang) merupakan persekutuan perdata kantor akuntan publik yang berlokasi di Kota Malang, Jawa Timur, dengan layanan asurans audit dan reviu, jasa terkait, serta jasa konsultansi di bidang akuntansi, perpajakan, sistem informasi akuntansi, dan pelatihan.",
        "Dengan dukungan MyERP Plus, pengelolaan data keuangan dan administrasi operasional dapat dipantau secara terpusat sehingga mendukung ketertiban dokumentasi serta ketepatan pelaporan.",
      ],
      usedModules: [
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok barang serta mutasi persediaan secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan barang/jasa, penerimaan, serta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur transaksi penjualan, penagihan, dan pemantauan piutang.",
          href: "/modul/penjualan",
        },
      ],
    },
    "pt-gloper-prima-mandiri": {
      slug: "pt-gloper-prima-mandiri",
      companyName: "PT. Gloper Prima Mandiri",
      shortName: "Gloper Prima Mandiri",
      industry: "Distributor Alat Kesehatan & Laboratorium",
      location:
        "Jl. Purnama Agung VII No. A32, Parit Tokaya, Pontianak Selatan, Kalimantan Barat (jaringan operasional di Pontianak, Banjarmasin, Samarinda, dan Makassar).",
      logoSrc: "/logos/gloper_prima_mandiri.jpg",
      headline:
        "PT. Gloper Prima Mandiri Menyatukan Stok Alat Kesehatan, Distribusi & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung distribusi alat kesehatan, alat laboratorium, serta perlengkapan medis antar cabang secara terpusat.",
      highlights: [
        { value: "Multi-Kota", label: "Pontianak, Banjarmasin, Samarinda & Makassar" },
        { value: "Terintegrasi", label: "Stok Medis, Distribusi & Keuangan" },
      ],
      aboutCompany: [
        "PT. Gloper Prima Mandiri merupakan distributor alat kesehatan, alat laboratorium, dan perlengkapan medis untuk kebutuhan pribadi maupun rumah sakit yang beroperasi di sejumlah kota di Indonesia, termasuk Pontianak, Banjarmasin, Samarinda, dan Makassar.",
        "Melalui MyERP Plus, pengelolaan stok alat kesehatan serta laboratorium, alur distribusi antar cabang, hingga pencatatan keuangan dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok alat kesehatan, alat laboratorium, dan perlengkapan medis serta mutasi antar cabang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur pesanan penjualan, pengiriman ke pelanggan maupun rumah sakit, penagihan, dan piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan suplai medis dan laboratorium, penerimaan barang, serta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-high-ace-industries": {
      slug: "pt-high-ace-industries",
      companyName: "PT. High Ace Industries",
      shortName: "High Ace Industries",
      industry: "Manufaktur Peralatan Dapur & Rumah Tangga",
      location:
        "Kawasan Industri Newton Techno Park, Jl. Jati 5 Blok J4 No. 1A, Serang, Cikarang Barat, Kabupaten Bekasi, Jawa Barat 17550.",
      logoSrc: "/logos/high_ace.png",
      headline:
        "PT. High Ace Industries Mengintegrasikan Produksi, Persediaan & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung operasional manufaktur peralatan dapur, rumah tangga, serta komponen regulator LPG, pengendalian persediaan, dan pelaporan keuangan.",
      highlights: [
        { value: "Terintegrasi", label: "Produksi, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Bahan Baku & Jurnal" },
      ],
      aboutCompany: [
        "PT. High Ace Industries beroperasi sejak 2015 di bidang manufaktur peralatan dapur dan rumah tangga—termasuk produksi regulator tabung LPG tekanan rendah dan tekanan tinggi—yang berlokasi di Kawasan Industri Newton Techno Park, Cikarang Barat, Kabupaten Bekasi.",
        "Melalui MyERP Plus, alur pengadaan material, pengelolaan stok komponen dan barang jadi, distribusi penjualan, hingga pencatatan akuntansi dikelola secara terpusat agar proses operasional pabrik lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok bahan baku, komponen produksi, barang jadi, serta mutasi gudang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur penawaran, pesanan penjualan, pengiriman produk, penagihan, dan kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan material dan komponen pabrik, penerimaan barang, serta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-nusantara-andalan-indo-kencana": {
      slug: "pt-nusantara-andalan-indo-kencana",
      companyName: "PT. Nusantara Andalan Indo Kencana",
      shortName: "Nusantara Andalan Indo Kencana",
      industry: "Manufaktur Komponen & Suku Cadang Alat Berat",
      location:
        "Jl. Industri Raya II Blok E2, Pasir Jaya, Kec. Jatiuwung, Kota Tangerang, Banten 15135.",
      logoSrc: "/logos/nusantara_andalan_indo.jpg",
      headline:
        "PT. Nusantara Andalan Indo Kencana Mengintegrasikan Produksi Suku Cadang Alat Berat, Stok & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung operasional manufaktur komponen dan suku cadang alat berat, pengelolaan material besi baja, pengendalian persediaan, dan pelaporan keuangan.",
      highlights: [
        { value: "Terintegrasi", label: "Produksi, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Material Baja & Jurnal" },
      ],
      aboutCompany: [
        "PT. Nusantara Andalan Indo Kencana bergerak di bidang manufaktur besi baja dengan spesialisasi produksi komponen serta suku cadang alat berat—termasuk bucket excavator, bulldozer, dan wheel loader dari bahan baku as baja dan pelat besi—yang berlokasi di Jatiuwung, Kota Tangerang.",
        "Melalui MyERP Plus, alur pengadaan bahan baku baja, pengelolaan persediaan komponen dan barang jadi, transaksi penjualan serta distribusi, hingga pencatatan akuntansi dikelola secara terpusat agar operasional pabrik lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok bahan baku as baja, pelat besi, suku cadang, barang jadi, serta mutasi gudang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur penawaran, pesanan penjualan, pengiriman produk ke pelanggan, penagihan, dan kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan material besi baja dan komponen produksi, penerimaan barang, serta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-ono-kreasi-gasindo": {
      slug: "pt-ono-kreasi-gasindo",
      companyName: "PT. Ono Kreasi Gasindo",
      shortName: "Ono Kreasi Gasindo",
      industry: "Distribusi & Peralatan Sistem Gas Industri",
      location:
        "Jl. Raya Narogong KM. 12,5 Pangkalan IV, Cikiwul, Bantargebang, Kota Bekasi, Jawa Barat 17152.",
      logoSrc: "/logos/ono_kreasi_gasindo.jpg",
      headline:
        "PT. Ono Kreasi Gasindo Menyatukan Stok Tabung & Peralatan Gas, Penjualan & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung operasional distribusi gas industri, peralatan instalasi dan suku cadang sistem gas, pengendalian persediaan, serta pelaporan keuangan.",
      highlights: [
        { value: "Terintegrasi", label: "Stok, Distribusi & Keuangan" },
        { value: "Real-Time", label: "Monitoring Tabung Gas & Jurnal" },
      ],
      aboutCompany: [
        "PT. Ono Kreasi Gasindo bergerak di bidang penyediaan gas industri serta peralatan dan komponen pendukung sistem instalasi gas—termasuk regulator, valve, perlengkapan pengelasan, dan tabung gas—yang berlokasi di kawasan Bantargebang, Kota Bekasi.",
        "Melalui MyERP Plus, pengelolaan stok unit tabung dan peralatan gas, alur pengadaan barang, transaksi penjualan serta pengiriman ke pelanggan industri, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok tabung gas, peralatan instalasi, suku cadang, serta mutasi keluar-masuk gudang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur penawaran, pesanan penjualan, jadwal pengiriman ke pelanggan industri, penagihan, dan kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan pasokan gas, tabung, dan komponen peralatan, penerimaan barang, serta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-ono-teknologi-indonesia": {
      slug: "pt-ono-teknologi-indonesia",
      companyName: "PT. Ono Teknologi Indonesia",
      shortName: "Ono Teknologi Indonesia",
      industry: "Solusi IT, Perangkat Digital & Layanan Multimedia",
      location:
        "Jl. Sei Kecil RT 10 RW 03, Simpang Empat, Batulicin, Tanah Bumbu, Kalimantan Selatan.",
      logoSrc: "/logos/ono-tech.jpg",
      headline:
        "PT. Ono Teknologi Indonesia Menyatukan Stok Perangkat IT, Layanan Jasa & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung penjualan perangkat IT dan digital, layanan servis, jaringan, software, periklanan multimedia, pengendalian persediaan, serta pelaporan keuangan.",
      highlights: [
        { value: "Terintegrasi", label: "Stok, Penjualan & Keuangan" },
        { value: "Real-Time", label: "Monitoring Perangkat IT & Jurnal" },
      ],
      aboutCompany: [
        "PT. Ono Teknologi Indonesia beroperasi sejak 2021 di bidang penyediaan solusi IT, perlengkapan digital, serta layanan periklanan dan multimedia—meliputi penjualan dan servis perangkat komputer, instalasi jaringan dan CCTV, pengembangan software, hingga percetakan digital—yang berlokasi di Batulicin, Tanah Bumbu, Kalimantan Selatan.",
        "Melalui MyERP Plus, pengelolaan persediaan perangkat dan aksesori IT, transaksi penjualan produk maupun layanan jasa, pengadaan barang, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok perangkat komputer, printer, tinta, aksesori digital, serta mutasi barang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur penawaran, pesanan penjualan produk maupun proyek layanan IT, pengiriman, penagihan, dan piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan unit perangkat IT, suku cadang, dan perlengkapan multimedia, penerimaan barang, serta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-o-well-indonesia": {
      slug: "pt-o-well-indonesia",
      companyName: "PT. O Well Indonesia",
      shortName: "O Well Indonesia",
      industry: "Perdagangan Cat, Bahan Kimia, Peralatan Pengecatan & LED",
      location:
        "Japanese SME'S Center, Jl. Kenari Raya Blok G6-01 Kav. 17A, Delta Silicon VI, Kel. Jayamukti, Kec. Cikarang Pusat, Kabupaten Bekasi, Jawa Barat 17530.",
      logoSrc: "/logos/owell.png",
      headline:
        "PT. O Well Indonesia Menyatukan Stok Cat, Bahan Kimia, Penjualan & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung operasional perdagangan produk cat, bahan kimia, peralatan pengecatan, dan lampu LED, pengendalian persediaan, serta pelaporan keuangan.",
      highlights: [
        { value: "Terintegrasi", label: "Stok, Penjualan & Keuangan" },
        { value: "Real-Time", label: "Monitoring Persediaan & Jurnal" },
      ],
      aboutCompany: [
        "PT. O Well Indonesia beroperasi sejak 8 Oktober 2012 di bidang perdagangan produk cat, bahan kimia, peralatan pengecatan, dan lampu LED yang berkantor di kawasan Delta Silicon VI, Cikarang Pusat, Kabupaten Bekasi.",
        "Melalui MyERP Plus, pengelolaan persediaan berbagai varian cat, bahan kimia, serta peralatan pendukung, transaksi penjualan dan distribusi, pengadaan barang, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok produk cat, bahan kimia, peralatan pengecatan, lampu LED, serta mutasi gudang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur penawaran, pesanan penjualan, pengiriman barang ke pelanggan, penagihan, dan kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan produk cat, bahan kimia, dan perlengkapan industri, penerimaan barang, serta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-supa-surya-niaga": {
      slug: "pt-supa-surya-niaga",
      companyName: "PT. Supa Surya Niaga",
      shortName: "Supa Surya Niaga",
      industry: "Manufaktur & Pemasok Bahan Pangan Rempah",
      location:
        "Pergudangan Sinar Gedangan Blok C8–C9, Kec. Gedangan, Kabupaten Sidoarjo, Jawa Timur 61254.",
      logoSrc: "/logos/supa_surya.jpg",
      headline:
        "PT. Supa Surya Niaga Mengintegrasikan Pengolahan Rempah, Persediaan & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung operasional pengolahan dan pemasokan B2B rempah-rempah serta kacang mente, pengendalian stok bahan baku hingga barang jadi, dan pelaporan keuangan.",
      highlights: [
        { value: "Terintegrasi", label: "Produksi, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Rempah & Jurnal" },
      ],
      aboutCompany: [
        "PT. Supa Surya Niaga beroperasi sejak 1999 sebagai produsen dan pemasok bahan pangan B2B bersertifikat FSSC 22000 yang berfokus pada pengolahan, pembersihan, pengeringan, penggilingan, dan pengemasan rempah-rempah serta kacang mente—seperti kayu manis, pala, jahe, cengkeh, dan lada—yang berlokasi di Gedangan, Sidoarjo, Jawa Timur.",
        "Melalui MyERP Plus, pengelolaan stok hasil bumi dan barang jadi, pemenuhan pesanan B2B untuk industri makanan maupun ekspor, pengadaan bahan baku, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok bahan baku rempah dan kacang mente, produk olahan setengah jadi maupun jadi, serta mutasi gudang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur penawaran B2B, pesanan penjualan partai besar maupun ekspor, pengiriman, penagihan, dan kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan bahan baku rempah, kacang mente, dan kemasan, penerimaan barang, serta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pr-ud-putra-bintang-timur": {
      slug: "pr-ud-putra-bintang-timur",
      companyName: "PR. UD. Putra Bintang Timur",
      shortName: "PR UD Putra Bintang Timur",
      industry: "Manufaktur Hasil Tembakau (Rokok)",
      location:
        "Jl. Raya Krebet Senggrong, Kec. Bululawang, Kabupaten Malang, Jawa Timur 65171.",
      logoSrc: "/logos/putra_bintang_timur.png",
      headline:
        "PR. UD. Putra Bintang Timur Mengintegrasikan Produksi Rokok, Stok Tembakau & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung operasional pabrik rokok, pengendalian persediaan tembakau, cengkeh, dan bahan pembantu, distribusi penjualan, serta pelaporan keuangan.",
      highlights: [
        { value: "Terintegrasi", label: "Produksi, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Bahan Baku & Jurnal" },
      ],
      aboutCompany: [
        "PR. UD. Putra Bintang Timur merupakan perusahaan manufaktur pengolahan hasil tembakau (pabrik rokok) yang memproduksi produk sigaret kretek dan berlokasi di kawasan Bululawang, Kabupaten Malang, Jawa Timur.",
        "Melalui MyERP Plus, alur pengadaan bahan baku tembakau, cengkeh, dan kemasan, pengelolaan persediaan barang jadi, distribusi penjualan, hingga pencatatan akuntansi dikelola secara terpusat agar operasional pabrik lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok bahan baku tembakau, cengkeh, saus, kemasan, barang jadi, serta mutasi gudang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur pesanan penjualan, pengiriman produk ke distributor dan agen, penagihan, serta kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan tembakau, cengkeh, dan material produksi lainnya, penerimaan barang, serta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-putra-cananda-mandiri": {
      slug: "pt-putra-cananda-mandiri",
      companyName: "PT. Putra Cananda Mandiri",
      shortName: "Putra Cananda Mandiri",
      industry: "Manufaktur & Distributor Produk Plastik Industri",
      location:
        "Kawasan Industri Jakarta & Tangerang, Banten.",
      logoSrc: "/logos/putra_cananda_mandiri.jpg",
      headline:
        "PT. Putra Cananda Mandiri Mengintegrasikan Produksi & Distribusi Produk Plastik, Stok & Keuangan dengan MyERP Plus",
      summary:
        "Profil perusahaan dan pemanfaatan modul MyERP Plus untuk mendukung operasional manufaktur dan distribusi grosir produk plastik—seperti terpal, karung, waring, dan tali rafia—pengendalian persediaan, serta pelaporan keuangan.",
      highlights: [
        { value: "Terintegrasi", label: "Produksi, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Produk Plastik & Jurnal" },
      ],
      aboutCompany: [
        "PT. Putra Cananda Mandiri beroperasi sejak 2018 sebagai produsen sekaligus distributor produk berbahan dasar plastik (juga dikenal dengan merek Indopesona) yang memproduksi serta memasarkan terpal plastik, karung plastik, waring, tali rafia, dan perlengkapan plastik industri secara grosir di wilayah Jakarta dan Tangerang, Banten.",
        "Melalui MyERP Plus, alur pengadaan bahan baku plastik, pengelolaan stok barang jadi di gudang, transaksi penjualan grosir dan distribusi, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok bahan baku plastik, terpal, karung, waring, tali rafia, serta mutasi gudang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur penawaran, pesanan penjualan grosir, pengiriman produk ke mitra dan pelanggan, penagihan, serta kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan bahan baku plastik dan perlengkapan pendukung, penerimaan barang, serta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, kas/bank, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
  },
};
