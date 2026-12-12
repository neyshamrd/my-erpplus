// Sumber data TUNGGAL untuk semua profil pelanggan.
// Dipakai oleh:
//  - halaman daftar pelanggan (/pelanggan) dan halaman detail (/pelanggan/[slug])
//  - marquee & popup di beranda, serta daftar "Pengguna sektor" di studi kasus
//    (lewat `trustClients` di bagian bawah file ini, dibentuk otomatis dari `items`)
//
// Menambah pelanggan baru: cukup tambah SATU entri di `items`.
// Field khusus marquee/studi kasus (opsional):
//  - id             : hanya perlu jika memakai logo SVG cadangan di marquee
//  - shortLocation  : lokasi singkat untuk popup marquee (jika kosong memakai `location`)
//  - caseStudySlugs : slug studi kasus sektor tempat pelanggan ini ditampilkan
//  - row            : "top" | "bottom" untuk memaksa baris marquee (kosong = dibagi otomatis)

export const clientProfiles = {
  backLabel: "Kembali ke Daftar Klien",
  modulesSectionTitle: "Modul MyERP yang Digunakan",
  profileSectionTitle: "Tentang Perusahaan",
  ctaTitle: "Ingin Menerapkan Alur Serupa di Perusahaan Anda?",
  ctaText:
    "Diskusikan kebutuhan modul dan proses bisnis Anda bersama tim PT You profit Indonesia.",
  ctaButton: "Coba Gratis 30 Hari",
  items: {
    "pt-kawata-indonesia": {
      id: "kawata",
      slug: "pt-kawata-indonesia",
      caseStudySlugs: ["mesin", "logam"],
      shortLocation: "Cikarang Utara, Kab. Bekasi",
      companyName: "PT Kawata Indonesia",
      shortName: "Kawata",
      industry: "Manufaktur",
      location: "Jababeka Techno Park, Blok E No.2-C KIJ III, Pasirgombong, Kec. Cikarang Utara, Kabupaten Bekasi, Jawa Barat.",
      logoSrc: "/logos/kawata.png",
      headline:
        "PT Kawata Indonesia Menyatukan Alur Produksi, Stok & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Produksi, Stok & Akuntansi" },
        { value: "Real-Time", label: "Monitoring Saldo & Jurnal" },
      ],
      aboutCompany: [
        "PT Kawata Indonesia beroperasi di bidang manufaktur dengan kebutuhan pengelolaan material, jadwal kerja produksi, serta pelaporan operasional yang terstruktur.",
        "Melalui implementasi MyERP Plus, proses pencatatan transaksi dari gudang dan lantai produksi terhubung langsung ke pembukuan sehingga meminimalkan input berulang.",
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
      id: "topla",
      slug: "pt-topla-abadi-jaya",
      caseStudySlugs: ["plastik"],
      shortLocation: "Cikarang Barat, Kab. Bekasi",
      companyName: "PT Topla Abadi Jaya",
      shortName: "Topla",
      industry: "Plastik Injeksi",
      location: "Kawasan Industri, Jl. Mm 2100 Jl. Sulawesi III No.2-37 Blok M 28, Gandamekar, Cikarang Barat, Kabupaten Bekasi, Jawa Barat.",
      logoSrc: "/logos/topla.png",
      headline:
        "PT Topla Abadi Jaya Meningkatkan Ketertiban Produksi & Stok dengan MyERP Plus",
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
      id: "ikuyo",
      slug: "pt-ikuyo-indonesia",
      caseStudySlugs: ["mesin", "plastik"],
      shortLocation: "Cikarang Pusat, Kab. Bekasi",
      companyName: "PT Ikuyo Indonesia",
      shortName: "Ikuyo",
      industry: "Manufaktur Komponen",
      location: "Kawasan Greenland, Batavia, Blok AB No. 48-49, Kota Deltamas, Sukamahi, Kec. Cikarang Pusat, Kabupaten Bekasi, Jawa Barat.",
      logoSrc: "/logos/ikuyo.png",
      headline:
        "PT Ikuyo Indonesia Menyelaraskan Pengadaan, Gudang & Produksi di MyERP Plus",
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
      id: "motasa",
      slug: "pt-motasa-indonesia",
      caseStudySlugs: ["rempah"],
      shortLocation: "Mojosari, Kab. Mojokerto",
      companyName: "PT Motasa Indonesia",
      shortName: "Motasa",
      industry: "Manufaktur",
      location: "Jl. A. Yani, Wonosari, Sumbertanggul, Kec. Mojosari, Kabupaten Mojokerto, Jawa Timur.",
      logoSrc: "/logos/motasa.png",
      headline:
        "PT Motasa Indonesia Memperkuat Koordinasi PPIC, Stok & Keuangan dengan MyERP Plus",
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
      id: "narumi",
      slug: "pt-narumi-indonesia-mfg",
      caseStudySlugs: ["logam", "mesin"],
      shortLocation: "Cikarang Selatan, Kab. Bekasi",
      companyName: "PT Narumi Indonesia Mfg (NIM)",
      shortName: "Narumi (NIM)",
      industry: "Manufaktur Keramik",
      location: "EJIP Industrial Park Plot 7L-1 (dan Plot 7K-2 / Jl. Citanduy 6 No. Plot 7K-2), Desa Sukaresmi, Cikarang Selatan, Kabupaten Bekasi, Jawa Barat.",
      logoSrc: "/logos/narumi.png",
      headline:
        "PT Narumi Indonesia Mfg Meningkatkan Visibilitas Produksi & Keuangan dengan MyERP Plus",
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
      id: "pci",
      slug: "pt-prima-copper-industri",
      caseStudySlugs: ["logam", "mesin"],
      shortLocation: "Batuceper, Tangerang",
      companyName: "PT Prima Copper Industri",
      shortName: "Prima Copper",
      industry: "Pengolahan Logam",
      location: "Jl. Halim Perdana Kusuma No. 88, Batuceper, Tangerang, Banten, Indonesia",
      logoSrc: "/logos/pci.jpg",
      headline:
        "PT Prima Copper Industri Mengoptimalkan Stok, Penjualan & Akuntansi di MyERP Plus",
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
      id: "ujs",
      slug: "pt-unggul-jaya-sejahtera",
      caseStudySlugs: ["tekstil"],
      shortLocation: "Tirto, Kota Pekalongan",
      companyName: "PT Unggul Jaya Sejahtera",
      shortName: "Unggul Jaya",
      industry: "Alat Kesehatan",
      location: "Jl. K.H. Ahmad Dahlan No. 205, Samborejo, Kec. Tirto, Kota Pekalongan, Jawa Tengah.",
      logoSrc: "/logos/ujs.jpg",
      headline:
        "PT Unggul Jaya Sejahtera Menata Distribusi, Inventaris & Keuangan dengan MyERP Plus",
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
      id: "npt",
      slug: "pt-nanda-persada-transport",
      caseStudySlugs: ["ekspedisi"],
      shortLocation: "Pulogadung, Jakarta Timur",
      companyName: "PT Nanda Persada Transport",
      shortName: "Nanda Persada",
      industry: "Ekspedisi & Logistik",
      location: "Jl. Raya Bekasi KM. 18, No. 08, Jatinegara Kaum, Pulogadung, East Jakarta, DKI Jakarta.",
      logoSrc: "/logos/npt.png",
      headline:
        "PT Nanda Persada Transport Menyederhanakan Operasional & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["alkes"],
      shortLocation: "Lowokwaru, Jawa Timur",
      companyName: "Klinik Beauty Medika",
      shortName: "Beauty Medika",
      industry: "Klinik Kesehatan & Kecantikan",
      location:
        "Ruko Grand Soekarno Hatta No. 9, Mojolangu, Kec. Lowokwaru, Kota Malang, Jawa Timur.",
      logoSrc: "/logos/beauty_medika.jpg",
      headline:
        "Klinik Beauty Medika Menyatukan Stok Obat, Layanan Klinik & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["alkes"],
      shortLocation: "Kota Denpasar, Bali",
      companyName: "PT Berliando Mitra Abadi",
      shortName: "Berliando Mitra Abadi",
      industry: "Alat Kesehatan",
      location: "Denpasar, Bali.",
      logoSrc: "/logos/berliando_mitra.png",
      headline:
        "PT Berliando Mitra Abadi Menyatukan Operasional & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["mesin"],
      shortLocation: "Kota Semarang, Jawa Tengah",
      companyName: "PT Bumi Perkasa Lancar",
      shortName: "Bumi Perkasa Lancar",
      industry: "Manufaktur Sepeda",
      location:
        "Jl. Terboyo Industri III No. 2, Kawasan Industri Terboyo Megah, Terboyo Wetan, Kec. Genuk, Kota Semarang, Jawa Tengah.",
      logoSrc: "/logos/bumi_perkasa_lancar.png",
      headline:
        "PT Bumi Perkasa Lancar Menyatukan Perakitan, Stok & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["general-dist", "jasa"],
      shortLocation: "Kab. Tanah Bumbu, Kalimantan Selatan",
      companyName: "PT Cahaya Mitra Perkasa",
      shortName: "Cahaya Mitra Perkasa",
      industry: "Distributor Sparepart dan Bengkel Otomotif",
      location:
        "Jl. Kodeco, RT 003, Desa Gunung Antasari, Kab. Tanah Bumbu (Batulicin), Kalimantan Selatan.",
      logoSrc: "/logos/cahaya_mitra_perkasa.jpg",
      headline:
        "PT Cahaya Mitra Perkasa Menyatukan Proyek, Stok Material & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["mesin"],
      shortLocation: "Kabupaten Bekasi, Jawa Barat",
      companyName: "PT. Enshu Indonesia",
      shortName: "Enshu Indonesia",
      industry: "Manufaktur Mesin Produksi",
      location:
        "Ruko Festive Garden Grand Wisata Blok AA16 No.1, Lambangsari, Tambun Selatan, Bekasi, Jawa Barat 17510.",
      logoSrc: "/logos/enshu_indonesia.png",
      headline:
        "PT. Enshu Indonesia Menyatukan Stok Suku Cadang, Penjualan & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["jasa"],
      shortLocation: "Perum Griya Shanta H-416, Kota Malang",
      companyName: "KAP Hari Purnomo & Jaswadi",
      shortName: "KAP HJA Malang",
      industry: "Jasa Audit, Asurans & Konsultansi Akuntansi",
      location:
        "Perum Griya Shanta H-416, Kota Malang 65142, Jawa Timur, Indonesia.",
      logoSrc: "/logos/kap_hja.jpg",
      headline:
        "KAP Hari Purnomo & Jaswadi Menyelaraskan Pencatatan Akuntansi & Pelaporan Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["general-dist", "alkes"],
      shortLocation: "Parit Tokaya, Kalimantan Barat",
      companyName: "PT. Gloper Prima Mandiri",
      shortName: "Gloper Prima Mandiri",
      industry: "Distributor Alat Kesehatan & Laboratorium",
      location:
        "Jl. Purnama Agung VII No. A32, Parit Tokaya, Pontianak Selatan, Kalimantan Barat (jaringan operasional di Pontianak, Banjarmasin, Samarinda, dan Makassar).",
      logoSrc: "/logos/gloper_prima_mandiri.jpg",
      headline:
        "PT. Gloper Prima Mandiri Menyatukan Stok Alat Kesehatan, Distribusi & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["logam", "mesin"],
      shortLocation: "Serang, Jawa Barat",
      companyName: "PT. High Ace Industries",
      shortName: "High Ace Industries",
      industry: "Manufaktur Peralatan Dapur & Rumah Tangga",
      location:
        "Kawasan Industri Newton Techno Park, Jl. Jati 5 Blok J4 No. 1A, Serang, Cikarang Barat, Kabupaten Bekasi, Jawa Barat 17550.",
      logoSrc: "/logos/high_ace.png",
      headline:
        "PT. High Ace Industries Mengintegrasikan Produksi, Persediaan & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["logam", "mesin"],
      shortLocation: "Jatiuwung, Tangerang",
      companyName: "PT. Nusantara Andalan Indo Kencana",
      shortName: "Nusantara Andalan Indo Kencana",
      industry: "Manufaktur Komponen & Suku Cadang Alat Berat",
      location:
        "Jl. Industri Raya II Blok E2, Pasir Jaya, Kec. Jatiuwung, Kota Tangerang, Banten 15135.",
      logoSrc: "/logos/nusantara_andalan_indo.jpg",
      headline:
        "PT. Nusantara Andalan Indo Kencana Mengintegrasikan Produksi Suku Cadang Alat Berat, Stok & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["mesin", "jasa"],
      shortLocation: "Bantargebang, Bekasi",
      companyName: "PT. Ono Kreasi Gasindo",
      shortName: "Ono Kreasi Gasindo",
      industry: "Distribusi & Peralatan Sistem Gas Industri",
      location:
        "Jl. Raya Narogong KM. 12,5 Pangkalan IV, Cikiwul, Bantargebang, Kota Bekasi, Jawa Barat 17152.",
      logoSrc: "/logos/ono_kreasi_gasindo.jpg",
      headline:
        "PT. Ono Kreasi Gasindo Menyatukan Stok Tabung & Peralatan Gas, Penjualan & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["general-dist", "jasa"],
      shortLocation: "Batulicin, Tanah Bumbu",
      companyName: "PT. Ono Teknologi Indonesia",
      shortName: "Ono Teknologi Indonesia",
      industry: "Solusi IT, Perangkat Digital & Layanan Multimedia",
      location:
        "Jl. Sei Kecil RT 10 RW 03, Simpang Empat, Batulicin, Tanah Bumbu, Kalimantan Selatan.",
      logoSrc: "/logos/ono-tech.jpg",
      headline:
        "PT. Ono Teknologi Indonesia Menyatukan Stok Perangkat IT, Layanan Jasa & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["general-dist", "bangunan"],
      shortLocation: "Cikarang Pusat, Bekasi",
      companyName: "PT. O Well Indonesia",
      shortName: "O Well Indonesia",
      industry: "Perdagangan Cat, Bahan Kimia, Peralatan Pengecatan & LED",
      location:
        "Japanese SME'S Center, Jl. Kenari Raya Blok G6-01 Kav. 17A, Delta Silicon VI, Kel. Jayamukti, Kec. Cikarang Pusat, Kabupaten Bekasi, Jawa Barat 17530.",
      logoSrc: "/logos/owell.png",
      headline:
        "PT. O Well Indonesia Menyatukan Stok Cat, Bahan Kimia, Penjualan & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["rempah"],
      shortLocation: "Gedangan, Sidoarjo",
      companyName: "PT. Supa Surya Niaga",
      shortName: "Supa Surya Niaga",
      industry: "Manufaktur & Pemasok Bahan Pangan Rempah",
      location:
        "Pergudangan Sinar Gedangan Blok C8–C9, Kec. Gedangan, Kabupaten Sidoarjo, Jawa Timur 61254.",
      logoSrc: "/logos/supa_surya.jpg",
      headline:
        "PT. Supa Surya Niaga Mengintegrasikan Pengolahan Rempah, Persediaan & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["tembakau"],
      shortLocation: "Bululawang, Malang",
      companyName: "PR. UD. Putra Bintang Timur",
      shortName: "PR UD Putra Bintang Timur",
      industry: "Manufaktur Hasil Tembakau (Rokok)",
      location:
        "Jl. Raya Krebet Senggrong, Kec. Bululawang, Kabupaten Malang, Jawa Timur 65171.",
      logoSrc: "/logos/putra_bintang_timur.png",
      headline:
        "PR. UD. Putra Bintang Timur Mengintegrasikan Produksi Rokok, Stok Tembakau & Keuangan dengan MyERP Plus",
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
      caseStudySlugs: ["plastik", "general-dist"],
      shortLocation: "Jakarta & Tangerang, Banten",
      companyName: "PT. Putra Cananda Mandiri",
      shortName: "Putra Cananda Mandiri",
      industry: "Manufaktur & Distributor Produk Plastik Industri",
      location:
        "Kawasan Industri Jakarta & Tangerang, Banten.",
      logoSrc: "/logos/putra_cananda_mandiri.jpg",
      headline:
        "PT. Putra Cananda Mandiri Mengintegrasikan Produksi & Distribusi Produk Plastik, Stok & Keuangan dengan MyERP Plus",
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
    "pt-satwa-medika-utama": {
      slug: "pt-satwa-medika-utama",
      caseStudySlugs: ["farmasi", "general-dist"],
      shortLocation: "Bogor, Jawa Barat",
      companyName: "PT Satwa Medika Utama",
      shortName: "Satwa Medika Utama",
      industry: "Manufaktur & Distributor Farmasi / Obat Hewan Ternak",
      location:
        "Bogor & Jawa Barat.",
      logoSrc: "/logos/satwa_medika_utama.jpg",
      headline:
        "PT Satwa Medika Utama Mengintegrasikan Produksi & Distribusi Obat Hewan, Stok & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Produksi, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Produk Veteriner & Jurnal" },
      ],
      aboutCompany: [
        "PT Satwa Medika Utama (juga dikenal dengan merek SADITA) beroperasi di industri kesehatan hewan dan obat hewan yang memproduksi serta mendistribusikan berbagai produk veteriner—seperti premix, multivitamin, probiotik, dan obat ternak—untuk kebutuhan unggas, ruminansia, dan akuatik.",
        "Melalui MyERP Plus, pengelolaan bahan baku dan kemasan, kontrol stok produk jadi di gudang, alur distribusi dan penjualan ke mitra maupun peternak, serta pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok bahan baku, produk obat hewan, vitamin, serta mutasi gudang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur pesanan penjualan, pengiriman produk veteriner ke pelanggan dan mitra distribusi, penagihan, serta kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan bahan baku dan kebutuhan produksi sesuai standar mutu, penerimaan barang, serta kontrol hutang usaha.",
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
    "pt-sehati-bangunan-abadi": {
      slug: "pt-sehati-bangunan-abadi",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Tangerang Selatan, Banten",
      companyName: "PT Sehati Bangunan Abadi",
      shortName: "Sehati Bangunan Abadi",
      industry: "Ritel & Supermarket Bahan Bangunan Modern",
      location:
        "Pondok Aren, Tangerang Selatan, Banten.",
      logoSrc: "/logos/sehati_bangun_abadi.jpg",
      headline:
        "PT Sehati Bangunan Abadi Mengintegrasikan Operasional Ritel Bahan Bangunan, Stok & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Ritel, Stok Gudang & Keuangan" },
        { value: "Real-Time", label: "Monitoring Bahan Bangunan & Jurnal" },
      ],
      aboutCompany: [
        "PT Sehati Bangunan Abadi (beroperasi sebagai Supermarket Bangunan Abadi) merupakan ritel modern bahan bangunan berkonsep one-stop shopping yang berlokasi di Pondok Aren, Tangerang Selatan, Banten. Berawal dari toko bahan bangunan tradisional (Toko Bangunan Abadi) di Jakarta Barat sejak 1989, perusahaan ini bertransformasi menjadi gerai ritel bahan bangunan modern pada Januari 2018.",
        "Melalui MyERP Plus, alur pengadaan material dari berbagai pemasok, pengelolaan stok barang di toko maupun gudang, transaksi penjualan ritel dan proyek, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih cepat dan terkontrol.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok ribuan item bahan bangunan, mutasi stok antara gudang dan area outlet, serta ketersediaan barang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur transaksi penjualan ritel dan proyek, pengiriman material ke pelanggan, penagihan, serta kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan bahan bangunan dari berbagai pemasok, penerimaan barang, serta kontrol hutang usaha.",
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
    "pt-semeru-teknik": {
      slug: "pt-semeru-teknik",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Surabaya, Jawa Timur",
      companyName: "PT. Semeru Teknik",
      shortName: "Semeru Teknik",
      industry: "Distributor Mesin Diesel, Pompa & Spare Part Industri",
      location:
        "Surabaya, Jawa Timur & Cabang di Berbagai Wilayah Indonesia.",
      logoSrc: "/logos/semeru_teknik.png",
      headline:
        "PT. Semeru Teknik Mengintegrasikan Distribusi Mesin & Spare Part Industri, Stok Gudang & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Distribusi, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Mesin, Spare Part & Jurnal" },
      ],
      aboutCompany: [
        "PT. Semeru Teknik berdiri sejak 1979 di Surabaya, Jawa Timur, dan melayani distribusi mesin diesel, pompa, serta suku cadang dan perlengkapan teknik untuk sektor maritim, pertanian, industri, pertambangan, dan kehutanan, termasuk sebagai distributor resmi/agen tunggal merek seperti JIANGDONG, SHANHAI, SPECTEK, YMD, dan YUCHAI.",
        "Melalui MyERP Plus, pengelolaan pengadaan unit mesin dan suku cadang, kontrol stok serta mutasi barang di gudang maupun cabang, pemrosesan pesanan dan pengiriman ke pelanggan, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan akurat.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok mesin diesel, pompa, spare part alat industri, serta mutasi stok gudang dan cabang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur penawaran, pesanan penjualan unit dan suku cadang, pengiriman ke pelanggan di berbagai sektor, penagihan, serta kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan mesin dan suku cadang dari prinsipal maupun pemasok, penerimaan barang, serta kontrol hutang usaha.",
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
    "pt-truewear-asa-link": {
      slug: "pt-truewear-asa-link",
      caseStudySlugs: ["fashion", "retail-pos"],
      shortLocation: "Jakarta Selatan & Tangerang, Banten",
      companyName: "PT Truewear Asa Link",
      shortName: "Truewear Asa Link",
      industry: "Manufaktur & Ritel Pakaian Muslim (Modest Fashion)",
      location:
        "Jakarta Selatan & Tangerang, Banten.",
      logoSrc: "/logos/truewear_asa.jpg",
      headline:
        "PT Truewear Asa Link Mengintegrasikan Produksi & Ritel Pakaian Muslim, Stok & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Produksi, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Koleksi Busana & Jurnal" },
      ],
      aboutCompany: [
        "PT Truewear Asa Link bergerak di industri modest fashion dan pakaian Muslim yang menaungi lini merek seperti L.tru—hadir sejak 2016 sebagai busana Muslimah siap pakai dan berkembang dengan fokus perlengkapan ibadah serta busana harian—melalui kanal penjualan online maupun offline di wilayah Jakarta Selatan dan Tangerang, Banten.",
        "Melalui MyERP Plus, alur pengadaan bahan baku dan produksi koleksi pakaian, pengelolaan stok multi-varian serta mutasi antar-gerai maupun gudang, transaksi penjualan, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok bahan baku tekstil, produk jadi per model/ukuran/warna, serta mutasi stok gudang dan toko secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur pesanan penjualan online maupun ritel/mitra, pengiriman produk, penagihan, serta kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan bahan baku, komponen produksi, dan perlengkapan pendukung, penerimaan barang, serta kontrol hutang usaha.",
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
    "pt-yonasindo-intra-pratama": {
      slug: "pt-yonasindo-intra-pratama",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Kota Tangerang, Banten",
      companyName: "PT Yonasindo Intra Pratama",
      shortName: "Yonasindo Intra Pratama",
      industry: "Lembaga Pelatihan Kerja (LPK) & Penyaluran Tenaga Kerja",
      location:
        "Kota Tangerang, Banten.",
      logoSrc: "/logos/yonasindo_intra_pratama.png",
      headline:
        "PT Yonasindo Intra Pratama Mengintegrasikan Operasional Pelatihan & Penyaluran Tenaga Kerja, Administrasi & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Operasional, Administrasi & Keuangan" },
        { value: "Real-Time", label: "Monitoring Program, Tagihan & Jurnal" },
      ],
      aboutCompany: [
        "PT Yonasindo Intra Pratama (dikenal juga sebagai LPK Yonasindo Intra Pratama) bergerak di bidang pelatihan kerja dan penyaluran tenaga kerja serta program magang ke luar negeri—terutama ke Jepang melalui skema seperti Ginou Jisshu dan Tokutei Ginou—dengan operasional yang berpusat di Kota Tangerang, Banten.",
        "Melalui MyERP Plus, pengelolaan administrasi peserta dan program pelatihan, pengadaan perlengkapan serta kebutuhan operasional, pencatatan pembayaran dan piutang, hingga pelaporan keuangan dikelola secara terpusat agar tata kelola lembaga lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Penjualan & Penagihan",
          description:
            "Mengatur pencatatan administrasi program, penagihan biaya layanan/pelatihan, penerimaan pembayaran, serta kontrol piutang secara terstruktur.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan modul ajar, seragam, perlengkapan pelatihan, serta kebutuhan operasional kantor dan asrama beserta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau ketersediaan perlengkapan pelatihan, seragam, dan aset operasional secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, mutasi kas/bank, serta laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-sembilan-mitra-abadi": {
      slug: "pt-sembilan-mitra-abadi",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Surabaya, Jawa Timur",
      companyName: "PT Sembilan Mitra Abadi",
      shortName: "Sembilan Mitra Abadi",
      industry: "Distributor Alat Kesehatan (Alkes)",
      location:
        "Surabaya, Jawa Timur.",
      logoSrc: "/logos/mitra_sembilan_abadi.jpeg",
      headline:
        "PT Sembilan Mitra Abadi Mengintegrasikan Distribusi Alat Kesehatan, Stok Gudang & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Distribusi, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Alkes, Piutang & Jurnal" },
      ],
      aboutCompany: [
        "PT Sembilan Mitra Abadi merupakan perusahaan distributor yang berbasis di Surabaya, Jawa Timur, dengan fokus operasional pada penyaluran dan penjualan alat kesehatan serta perlengkapan medis ke pelanggan dan fasilitas terkait.",
        "Melalui MyERP Plus, alur pengadaan produk, pengelolaan stok di gudang, pemrosesan pesanan serta pengiriman oleh tim penjualan dan distribusi, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok alat kesehatan, perlengkapan medis, serta mutasi stok gudang di Surabaya secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur pesanan penjualan lapangan, pengiriman alat kesehatan ke pelanggan, penagihan, serta kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan alat kesehatan dan barang dagang dari pemasok, penerimaan barang, serta kontrol hutang usaha.",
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
    "pt-mega-bintang-santoso": {
      slug: "pt-mega-bintang-santoso",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Kabupaten Banjar, Kalimantan Selatan",
      companyName: "PT Mega Bintang Santoso",
      shortName: "Mega Bintang Santoso",
      industry: "General Distributor Spare Part, Tools Teknik & Jasa Instalasi",
      location:
        "Kabupaten Banjar / Wilayah Banjarmasin, Kalimantan Selatan.",
      logoSrc: "/logos/MBS.jpeg",
      headline:
        "PT Mega Bintang Santoso Mengintegrasikan Distribusi Spare Part & Instalasi Sistem, Stok & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Distribusi, Instalasi & Keuangan" },
        { value: "Real-Time", label: "Monitoring Stok Teknik & Jurnal" },
      ],
      aboutCompany: [
        "PT Mega Bintang Santoso berdiri pada 2023 dan beroperasi sebagai general supplier di wilayah Kabupaten Banjar / Banjarmasin, Kalimantan Selatan, yang melayani distribusi spare part serta perkakas teknik—seperti bearing dan tools dari berbagai merek—sekaligus pekerjaan instalasi Autolube System dan Fire Suppression System.",
        "Melalui MyERP Plus, alur pengadaan barang teknik dan komponen instalasi, pengelolaan stok di gudang, pemrosesan pesanan serta pengiriman dan penagihan, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok bearing, perkakas teknik, material instalasi, serta mutasi gudang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur penawaran, pesanan penjualan spare part, tools, maupun paket instalasi, pengiriman, penagihan, serta kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan barang teknik dan komponen sistem dari pemasok atau prinsipal, penerimaan barang, serta kontrol hutang usaha.",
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
    "pt-sinar-bintang-mulia": {
      slug: "pt-sinar-bintang-mulia",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Kabupaten Tanah Bumbu, Kalimantan Selatan",
      companyName: "PT Sinar Bintang Mulia",
      shortName: "Sinar Bintang Mulia",
      industry: "General Distributor Spare Part, Peralatan & Pompa Irigasi",
      location:
        "Batulicin, Kabupaten Tanah Bumbu, Kalimantan Selatan.",
      logoSrc: "/logos/SBM.png",
      headline:
        "PT Sinar Bintang Mulia Mengintegrasikan Distribusi Spare Part & Peralatan, Stok Gudang & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Distribusi, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Suku Cadang & Jurnal" },
      ],
      aboutCompany: [
        "PT Sinar Bintang Mulia berdiri sejak 2008 dan berkantor pusat di Batulicin, Kabupaten Tanah Bumbu, Kalimantan Selatan, dengan fokus penyediaan suku cadang serta peralatan—termasuk untuk sektor pertambangan dan kendaraan bermotor—serta produk pompa irigasi ber-TKDN seperti merek SIBI dan dukungan pekerjaan konstruksi terkait.",
        "Melalui MyERP Plus, alur pengadaan suku cadang dan peralatan, pengelolaan stok di gudang, pemrosesan pesanan serta pengiriman ke pelanggan, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok suku cadang, peralatan pertambangan dan kendaraan, pompa irigasi, serta mutasi gudang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur penawaran, pesanan penjualan spare part dan peralatan, pengiriman ke pelanggan, penagihan, serta kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan suku cadang, unit peralatan, dan material pendukung dari pemasok atau prinsipal, penerimaan barang, serta kontrol hutang usaha.",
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
    "pt-pamitra-jaya-konstruksi": {
      slug: "pt-pamitra-jaya-konstruksi",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Jakarta & Sidoarjo, Jawa Timur",
      companyName: "PT Pamitra Jaya Konstruksi",
      shortName: "Pamitra Jaya Konstruksi",
      industry: "Kontraktor EPCC Energi, Minyak & Gas (Oil & Gas)",
      location:
        "Jakarta & Operasional Sidoarjo / Surabaya, Jawa Timur.",
      logoSrc: "/logos/Pamitra.jpg",
      headline:
        "PT Pamitra Jaya Konstruksi Mengintegrasikan Proyek EPCC Migas, Pengadaan Material, Stok & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Proyek EPCC, Pengadaan & Keuangan" },
        { value: "Real-Time", label: "Monitoring Material Proyek & Jurnal" },
      ],
      aboutCompany: [
        "PT Pamitra Jaya Konstruksi (beroperasi sebagai PAMITRA EPC Oil and Gas) merupakan kontraktor engineering, procurement, construction, and commissioning (EPCC) yang berfokus pada sektor energi, minyak, dan gas. Berdiri sejak 2011 di Sidoarjo/Surabaya, Jawa Timur, dan kini berkantor pusat di Jakarta, perusahaan ini mengerjakan proyek dermaga (jetty), tangki timbun, perpipaan, mekanikal, elektrikal, instrumentasi, sipil, hingga fabrikasi peralatan industri.",
        "Melalui MyERP Plus, alur pengadaan material dan peralatan proyek, pengelolaan stok di gudang maupun lokasi proyek, pencatatan progres tagihan kontrak, hingga pelaporan keuangan dikelola secara terpusat agar kontrol biaya proyek lebih akurat dan terpantau.",
      ],
      usedModules: [
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan material konstruksi, pipa, komponen mekanikal-elektrikal, serta jasa subkontraktor proyek beserta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok material proyek, peralatan kerja, serta mutasi barang antar-gudang dan lokasi proyek secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Penagihan Proyek",
          description:
            "Mengatur pencatatan kontrak pekerjaan EPCC, penagihan berbasis termin/progres proyek, penerimaan pembayaran, serta kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Finansial & Akuntansi",
          description:
            "Menyajikan jurnal otomatis, buku besar, arus kas proyek, dan laporan keuangan terpusat.",
          href: "/modul/finansial",
        },
      ],
    },
    "cv-gunung-satria-abadi": {
      slug: "cv-gunung-satria-abadi",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Kota Banjarmasin, Kalimantan Selatan",
      companyName: "CV. Gunung Satria Abadi",
      shortName: "Gunung Satria Abadi",
      industry: "Manufaktur & Pengemasan Produk Olahan Teh",
      location:
        "Banjarmasin Tengah, Kota Banjarmasin, Kalimantan Selatan.",
      logoSrc: "/logos/gunung_satria.jpg",
      headline:
        "CV. Gunung Satria Abadi Mengintegrasikan Produksi & Distribusi Teh Gunung Satria, Stok & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Produksi, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Produk Teh & Jurnal" },
      ],
      aboutCompany: [
        "CV. Gunung Satria Abadi merupakan produsen dan pengemas teh asal Kota Banjarmasin, Kalimantan Selatan, dengan merek dagang Teh Gunung Satria yang memproduksi berbagai varian seperti teh celup, teh BOP, serta teh hitam bubuk beraroma melati untuk pasar Kalimantan Selatan maupun kanal marketplace.",
        "Melalui MyERP Plus, alur pengadaan bahan baku daun teh, perisa melati, dan bahan kemasan, pengelolaan stok produk jadi di gudang, pemrosesan pesanan serta distribusi ke mitra maupun pelanggan, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok bahan baku teh, bahan kemasan, produk jadi Teh Gunung Satria, serta mutasi gudang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur pesanan penjualan ke agen, mitra, maupun kanal marketplace, pengiriman produk teh, penagihan, serta kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan daun teh, kemasan, dan kebutuhan produksi dari pemasok, penerimaan barang, serta kontrol hutang usaha.",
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
    "pt-multi-karya-cipta-manunggal": {
      slug: "pt-multi-karya-cipta-manunggal",
      caseStudySlugs: ["fashion", "general-dist"],
      shortLocation: "Kota Pekalongan, Jawa Tengah",
      companyName: "PT Multi Karya Cipta Manunggal",
      shortName: "Multi Karya Cipta Manunggal",
      industry: "Manufaktur Tekstil",
      location:
        "Pekalongan Timur, Kota Pekalongan, Jawa Tengah.",
      logoSrc: "/logos/MKCM1.png",
      headline:
        "PT Multi Karya Cipta Manunggal Mengintegrasikan Manufaktur Tekstil, Stok & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Produksi Tekstil, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Bahan, Kain & Jurnal" },
      ],
      aboutCompany: [
        "PT Multi Karya Cipta Manunggal (PT MKCM) merupakan perusahaan manufaktur tekstil yang beroperasi di Pekalongan Timur, Kota Pekalongan, Jawa Tengah, dengan dukungan operasional pabrik serta fungsi administrasi, pemasaran, dan quality control (QC).",
        "Melalui MyERP Plus, alur pengadaan bahan baku dan kebutuhan produksi tekstil, pengelolaan stok serta mutasi barang di gudang maupun area produksi, pemrosesan pesanan serta pengiriman ke pelanggan, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok bahan baku tekstil, bahan pendukung, produk jadi, serta mutasi gudang dan produksi secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur pesanan penjualan tekstil, pengiriman ke pelanggan atau mitra, penagihan, serta kontrol piutang.",
          href: "/modul/penjualan",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan bahan baku tekstil, perlengkapan produksi, dan kebutuhan pabrik dari pemasok, penerimaan barang, serta kontrol hutang usaha.",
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
    "pt-prima-harmoni-industri": {
      slug: "pt-prima-harmoni-industri",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Kota Tangerang, Banten",
      companyName: "PT Prima Harmoni Industri",
      shortName: "Prima Harmoni Industri",
      industry: "Manufaktur Tembaga & Produk Industri",
      location:
        "Batuceper, Kota Tangerang, Banten.",
      logoSrc: "/logos/PHI.png",
      headline:
        "PT Prima Harmoni Industri Mengintegrasikan Manufaktur Tembaga, Stok & Keuangan dengan MyERP Plus",
      highlights: [
        { value: "Terintegrasi", label: "Produksi, Stok & Keuangan" },
        { value: "Real-Time", label: "Monitoring Material Tembaga & Jurnal" },
      ],
      aboutCompany: [
        "PT Prima Harmoni Industri beroperasi di kawasan Batuceper, Kota Tangerang, Banten, dengan fokus pada kegiatan manufaktur tembaga serta pengelolaan rantai pasok dan operasional industri terkait.",
        "Melalui MyERP Plus, alur pengadaan bahan baku dan komponen produksi, pengelolaan stok serta mutasi barang di gudang maupun area produksi, pemrosesan pesanan serta pengiriman ke pelanggan, hingga pencatatan akuntansi dikelola secara terpusat agar operasional lebih tertib dan terpantau.",
      ],
      usedModules: [
        {
          title: "Inventaris & Gudang",
          description:
            "Memantau saldo stok bahan baku tembaga, material pendukung, produk jadi, serta mutasi stok gudang secara real-time.",
          href: "/modul/inventaris",
        },
        {
          title: "Pembelian & Rantai Pasok",
          description:
            "Mengelola pengadaan bahan baku tembaga, perlengkapan produksi, dan kebutuhan pabrik dari pemasok, penerimaan barang, serta kontrol hutang usaha.",
          href: "/modul/pembelian",
        },
        {
          title: "Penjualan & Distribusi",
          description:
            "Mengatur alur pesanan penjualan produk tembaga, pengiriman ke pelanggan industri, penagihan, serta kontrol piutang.",
          href: "/modul/penjualan",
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

/* -------------------------------------------------------------------------- */
/*  Turunan otomatis untuk marquee beranda & daftar pelanggan per sektor      */
/*  (tidak perlu diedit: dibentuk dari `clientProfiles.items` di atas)        */
/* -------------------------------------------------------------------------- */

type ClientProfileSource = {
  id?: string;
  slug: string;
  companyName: string;
  industry: string;
  location: string;
  shortLocation?: string;
  logoSrc?: string;
  caseStudySlugs?: string[];
  row?: "top" | "bottom";
  aboutCompany?: string[];
};

export type TrustClient = {
  id: string;
  slug: string;
  name: string;
  industry: string;
  logoSrc?: string;
  location: string;
  aboutCompany: string[];
  caseStudySlugs: string[];
  row?: "top" | "bottom";
};

export const trustClients: TrustClient[] = Object.values(
  clientProfiles.items as unknown as Record<string, ClientProfileSource>
).map((item) => ({
  id: item.id ?? item.slug,
  slug: item.slug,
  name: item.companyName,
  industry: item.industry,
  logoSrc: item.logoSrc,
  location: item.shortLocation ?? item.location,
  aboutCompany: item.aboutCompany ?? [],
  caseStudySlugs: item.caseStudySlugs ?? [],
  row: item.row,
}));