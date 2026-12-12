export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
  bullets?: {
    title?: string;
    description: string;
  }[];
  callout?: {
    title: string;
    content: string;
  };
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category:
    | 'Inventori & Operasional'
    | 'Integritas Proses Bisnis'
    | 'Strategi & Skalabilitas'
    | 'Manajemen Operasional'
    | 'Keuangan & Akuntansi';
  readingTime: string;
  publishedAt: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
  popular?: boolean;
  tags: string[];
  keyTakeaways: string[];
  sections: ArticleSection[];
  relatedSolutionPillar: string;
}

const TEAM_AUTHOR = 'Tim Riset & Operasional MyERP PLus';

export const ARTIKEL_DATA: ArticleItem[] = [
  {
    id: 'art-01',
    slug: 'penyebab-stok-fisik-dan-catatan-selisih',
    title: 'Mengapa Stok Fisik dan Catatan Sering Selisih Saat Bisnis Mulai Tumbuh?',
    subtitle:
      'Membedah celah kecil dalam alur keluar-masuk barang yang kerap memicu selisih inventori dan menghambat kecepatan pengiriman.',
    excerpt:
      'Ketika frekuensi pesanan naik, selisih antara barang di gudang dan angka di laporan umumnya bukan karena kelalaian semata, melainkan jeda pencatatan antar divisi yang berjalan terpisah.',
    category: 'Inventori & Operasional',
    readingTime: '4 mnt baca',
    publishedAt: '2026-12-01',
    author: TEAM_AUTHOR,
    coverImage: '/images/artikel/stok-gudang.jpg',
    coverAlt: 'Staf gudang memeriksa stok barang di rak',
    featured: true,
    popular: true,
    tags: ['#StokGudang', '#Inventori', '#Operasional'],
    keyTakeaways: [
      'Selisih stok sering berasal dari jeda waktu pencatatan (input delay) antara fisik barang keluar dan pembaruan dokumen.',
      'Transaksi pengecualian seperti retur, barang rusak, dan pemindahan antar gudang wajib memiliki dokumen penyesuaian yang terikat dengan jurnal.',
      'Integrasi antara penjualan, gudang, dan pembelian mencegah tim menjanjikan stok yang sebenarnya sudah dipesan.',
    ],
    sections: [
      {
        paragraphs: [
          'Pada fase awal operasional, mencatat barang masuk dan keluar menggunakan spreadsheet atau kartu stok manual sering terasa memadai. Namun, begitu volume transaksi harian meningkat dan variasi SKU bertambah, muncul masalah klasik: jumlah barang di rak gudang tidak lagi sama dengan angka di laporan admin.',
          'Kondisi ini jarang disebabkan oleh satu kesalahan fatal. Sebaliknya, selisih stok umumnya terbentuk dari akumulasi celah kecil dalam rutinitas kerja lintas divisi yang tidak saling terhubung secara langsung.',
        ],
      },
      {
        heading: 'Akar Masalah yang Sering Terjadi di Lapangan',
        paragraphs: [
          'Berdasarkan pola operasional di banyak perusahaan distribusi dan manufaktur skala berkembang, ada empat faktor utama yang memicu ketidaksinkronan data persediaan:',
        ],
        bullets: [
          {
            title: 'Jeda Waktu Pencatatan (Input Delay)',
            description:
              'Barang fisik sudah dikirim ke pelanggan atau diterima dari pemasok hari ini, tetapi dokumen administrasinya baru diinput keesokan harinya. Di jeda waktu tersebut, tim penjualan berisiko menawarkan stok yang sebenarnya sudah habis.',
          },
          {
            title: 'Penanganan Retur dan Barang Rusak yang Terpisah',
            description:
              'Barang retur pelanggan, barang rusak di gudang, atau pengambilan sampel sering kali diproses cepat di lapangan tanpa dokumen penyesuaian (stock adjustment) yang tercatat rapi.',
          },
          {
            title: 'Data Terpecah Antar Divisi',
            description:
              'Tim gudang menyimpan rekap sendiri, tim penjualan memakai daftar stok berbeda, dan bagian keuangan baru mencocokkan nilai persediaan saat tutup buku bulanan.',
          },
          {
            title: 'Tidak Ada Pemisahan Status Stok (Fisik vs Reserved)',
            description:
              'Barang yang masih ada di rak sering dianggap siap jual, padahal sebagian sudah dialokasikan untuk pesanan pelanggan lain yang menunggu jadwal pengiriman.',
          },
        ],
      },
      {
        heading: 'Dampak Langsung ke Arus Kas dan Layanan Pelanggan',
        paragraphs: [
          'Ketika catatan persediaan tidak lagi menjadi acuan tunggal, tim operasional terpaksa melakukan pengecekan fisik berulang kali sebelum memproses pesanan. Akibatnya, proses pemenuhan order melambat, modal kerja tertahan pada barang yang menumpuk tanpa disadari, atau perusahaan kehilangan omzet akibat kehabisan produk unggulan.',
        ],
      },
      {
        heading: 'Menjaga Akurasi Melalui Integritas Alur Transaksi',
        paragraphs: [
          'Solusi jangka panjang untuk menjaga akurasi stok bukan sekadar menambah frekuensi lembur untuk stock opname, melainkan memastikan setiap pergerakan barang lahir dari dokumen transaksi yang sah.',
          'Di dalam pendekatan MyERP Plus, setiap penerimaan barang otomatis mengacu pada Purchase Order (PO), dan setiap pengiriman barang otomatis mengurangi saldo stok sekaligus memperbarui nilai persediaan di pembukuan. Dengan alur yang saling mengunci ini, kondisi fisik gudang dan laporan manajemen selalu selaras.',
        ],
        callout: {
          title: 'Prinsip Utama Pengelolaan Inventori',
          content:
            'Stok yang akurat bukan hasil dari pengecekan ulang di akhir bulan, melainkan hasil dari pencatatan transaksi harian yang terhubung sejak barang pertama kali berpindah.',
        },
      },
    ],
    relatedSolutionPillar: 'Keterpaduan Transaksi & Stok Real-Time',
  },
  {
    id: 'art-02',
    slug: 'biaya-tersembunyi-data-bisnis-tersebar',
    title: 'Biaya Tersembunyi di Balik Data Bisnis yang Tersebar di Banyak File',
    subtitle:
      'Mengapa mengandalkan puluhan spreadsheet dan aplikasi terpisah diam-diam menguras waktu produktif tim dan memperlambat keputusan strategis.',
    excerpt:
      'Menggunakan berbagai file terpisah memang terlihat hemat di awal, namun sering memicu pekerjaan input berulang, risiko file rusak, dan proses rekonsiliasi yang menyita waktu berhari-hari.',
    category: 'Integritas Proses Bisnis',
    readingTime: '4 mnt baca',
    publishedAt: '2026-12-03',
    author: TEAM_AUTHOR,
    coverImage: '/images/artikel/data-tersebar.jpg',
    coverAlt: 'Staf administrasi bekerja dengan banyak spreadsheet di layar',
    featured: false,
    popular: true,
    tags: ['#IntegritasData', '#Spreadsheet', '#ERP'],
    keyTakeaways: [
      'Spreadsheet sangat baik untuk analisis ad-hoc, tetapi tidak dirancang untuk menjaga integritas alur kerja lintas departemen secara real-time.',
      'Input ulang data yang sama dari penawaran, surat jalan, hingga faktur memperbesar risiko salah ketik dan selisih angka.',
      'Menyatukan alur dokumen membuat data mengalir otomatis dari hulu ke hilir tanpa perlu dicocokkan manual.',
    ],
    sections: [
      {
        paragraphs: [
          'Banyak perusahaan menjalankan operasional sehari-hari dengan ekosistem file yang terfragmentasi: penawaran harga dibuat di dokumen terpisah, rekap pesanan disimpan di spreadsheet admin, konfirmasi pengiriman dikirim lewat pesan instan, dan tagihan dicatat di aplikasi akuntansi berbeda.',
          'Pola kerja ini memang terasa fleksibel ketika transaksi masih sedikit. Namun seiring bertambahnya tim dan cabang, fragmentasi data mulai menimbulkan beban operasional tersembunyi.',
        ],
      },
      {
        heading: 'Titik Jenuh Pencatatan Terpisah',
        paragraphs: [
          'Ketika informasi tidak berada dalam satu pusat data yang terintegrasi, perusahaan mulai merasakan gejala berikut setiap minggu:',
        ],
        bullets: [
          {
            title: 'Pekerjaan Ganda (Double Entry) di Setiap Divisi',
            description:
              'Nama pelanggan, rincian item, kuantitas, dan harga harus diketik ulang berkali-kali oleh tim penjualan, gudang, dan penagihan. Setiap kali data disalin manual, potensi human error ikut meningkat.',
          },
          {
            title: 'Rekonsiliasi Akhir Bulan yang Menyita Waktu',
            description:
              'Tim keuangan menghabiskan berhari-hari hanya untuk mengumpulkan file dari berbagai bagian, mencari baris yang tidak cocok, dan memperbaiki rumus yang tergeser sebelum menyusun laporan.',
          },
          {
            title: 'Tidak Ada Jejak Perubahan (Audit Trail)',
            description:
              'Pada file dokumen biasa, sulit melacak siapa yang mengubah angka harga, kapan revisi dilakukan, dan apa alasan perubahan tersebut ketika terjadi selisih di kemudian hari.',
          },
          {
            title: 'Keterlambatan Informasi bagi Pengambil Keputusan',
            description:
              'Manajemen tidak bisa langsung melihat posisi margin kotor, status pengiriman, atau tagihan tertunda hari ini karena harus menunggu rekap manual dari masing-masing koordinator.',
          },
        ],
      },
      {
        heading: 'Beralih dari Pencatatan Terpisah ke Alur Terhubung',
        paragraphs: [
          'Integritas proses bisnis tercapai ketika satu data induk mengalir mulus dari tahap awal hingga akhir. Pesanan penjualan yang sudah disetujui langsung menjadi rujukan bagi tim gudang untuk menyiapkan barang, dan surat jalan yang terbit otomatis menjadi dasar pembuatan invoice serta jurnal piutang.',
          'Melalui arsitektur proses bisnis yang terstruktur seperti di MyERP Plus, setiap divisi tetap bekerja sesuai perannya masing-masing, namun seluruh hasilnya langsung bermuara pada satu sumber kebenaran (single source of truth) yang konsisten.',
        ],
        callout: {
          title: 'Evaluasi Singkat',
          content:
            'Jika tim Anda menghabiskan lebih dari 5 jam setiap minggu hanya untuk menyalin dan mencocokkan data antar file, itu sinyal kuat bahwa alur kerja perlu disatukan.',
        },
      },
    ],
    relatedSolutionPillar: 'Single Source of Truth & Eliminasi Input Ganda',
  },
  {
    id: 'art-03',
    slug: 'tanda-perusahaan-butuh-alur-kerja-terintegrasi',
    title: '5 Tanda Perusahaan Anda Sudah Membutuhkan Alur Kerja Terintegrasi',
    subtitle:
      'Panduan praktis mengenali momentum transisi sebelum kompleksitas operasional menghambat laju pertumbuhan usaha.',
    excerpt:
      'Menunda penyatuan sistem kerja hingga operasional benar-benar kewalahan justru membuat proses adaptasi terasa lebih berat. Kenali lima indikator utamanya sejak dini.',
    category: 'Strategi & Skalabilitas',
    readingTime: '4 mnt baca',
    publishedAt: '2026-12-06',
    author: TEAM_AUTHOR,
    coverImage: '/images/artikel/alur-integrasi.jpg',
    coverAlt: 'Tim manajemen berdiskusi strategi pertumbuhan bisnis',
    featured: false,
    popular: true,
    tags: ['#Skalabilitas', '#StrategiBisnis', '#Transformasi'],
    keyTakeaways: [
      'Pertumbuhan omzet yang sehat seharusnya tidak selalu memaksa penambahan staf admin hanya untuk merekap dokumen.',
      'Persetujuan transaksi yang masih mengandalkan pesan chat berisiko menimbulkan kebocoran biaya dan miskomunikasi.',
      'Sistem terintegrasi membantu pemilik bisnis mengambil keputusan berbasis data aktual, bukan sekadar perkiraan.',
    ],
    sections: [
      {
        paragraphs: [
          'Banyak pemilik bisnis menunda pembenahan sistem operasional karena merasa cara kerja lama masih bisa diakali dengan menambah jam kerja atau merekrut tenaga admin tambahan. Padahal, sistem yang tidak terintegrasi memiliki batas kapasitas yang akan terasa begitu transaksi meningkat.',
          'Berikut lima indikator nyata bahwa perusahaan Anda sudah berada di titik perlu menyatukan alur operasionalnya:',
        ],
      },
      {
        heading: 'Lima Indikator Kesiapan Transisi',
        paragraphs: [],
        bullets: [
          {
            title: '1. Laporan Keuangan Baru Selesai Berminggu-Minggu Setelah Tutup Bulan',
            description:
              'Jika manajemen baru bisa mengetahui laba rugi atau posisi kas bulan lalu pada pertengahan bulan berikutnya, artinya proses konsolidasi data antar divisi masih terlalu lambat untuk mendukung keputusan cepat.',
          },
          {
            title: '2. Alur Persetujuan (Approval) Masih Lewat Chat atau Lisan',
            description:
              'Ketika permintaan pembelian, diskon khusus pelanggan, atau pengeluaran operasional disetujui tanpa alur otorisasi yang terdokumentasi, perusahaan rentan mengalami pemborosan dan kebingungan saat pemeriksaan.',
          },
          {
            title: '3. Kenaikan Omzet Selalu Diikuti Penambahan Staf Admin',
            description:
              'Apabila setiap lonjakan pesanan memaksa perusahaan menambah staf administrasi semata-mata untuk menginput dan mencocokkan dokumen, struktur biaya operasional akan membengkak seiring pertumbuhan bisnis.',
          },
          {
            title: '4. Sering Terjadi Miskomunikasi Antara Penjualan, Gudang, dan Keuangan',
            description:
              'Misalnya, barang tetap dikirim ke pelanggan yang masih memiliki piutang lewat jatuh tempo, atau bagian pembelian memesan ulang barang yang sebenarnya masih menumpuk di cabang lain.',
          },
          {
            title: '5. Sulit Mengukur Profitabilitas Per Produk atau Cabang Secara Cepat',
            description:
              'Saat ingin mengetahui produk mana yang memberikan margin terbaik atau cabang mana yang paling efisien, tim membutuhkan waktu lama untuk menggabungkan biaya pokok, diskon, dan beban operasional.',
          },
        ],
      },
      {
        heading: 'Memulai Transisi Secara Terukur',
        paragraphs: [
          'Beralih ke sistem ERP yang terintegrasi tidak harus dilakukan secara mendadak untuk seluruh lini sekaligus. Pendekatan yang paling efektif adalah memetakan alur inti perusahaan terlebih dahulu—mulai dari pembelian, pengelolaan stok, penjualan, hingga pencatatan keuangan—lalu memastikan setiap tahapannya saling terhubung.',
          'Dengan fondasi integritas proses bisnis yang rapi sejak awal, perusahaan dapat berekspansi membuka cabang baru atau menambah lini produk tanpa kehilangan kendali operasional.',
        ],
      },
    ],
    relatedSolutionPillar: 'Skalabilitas Operasional & Kontrol Lintas Divisi',
  },
  {
    id: 'art-04',
    slug: 'membangun-sop-pencatatan-harian-rapi',
    title: 'Membangun SOP Pencatatan Harian yang Rapi Tanpa Membebani Tim',
    subtitle:
      'Bagaimana merancang standar operasional yang sederhana, realistis dijalankan di lapangan, dan terjaga otomatis oleh alur sistem.',
    excerpt:
      'SOP yang efektif bukanlah dokumen tebal yang sulit diikuti saat jam sibuk, melainkan aturan alur kerja ringkas yang menjaga akurasi data sejak transaksi pertama dibuat.',
    category: 'Manajemen Operasional',
    readingTime: '4 mnt baca',
    publishedAt: '2026-12-09',
    author: TEAM_AUTHOR,
    coverImage: '/images/artikel/sop-harian.jpg',
    coverAlt: 'Karyawan mencatat prosedur kerja harian di kantor',
    featured: false,
    popular: false,
    tags: ['#SOP', '#ApprovalFlow', '#TataKelola'],
    keyTakeaways: [
      'SOP yang terpisah dari alat kerja harian cenderung dilewati ketika volume transaksi sedang padat.',
      'Terapkan aturan cut-off harian agar transaksi hari itu selesai dicatat sebelum jam kerja berakhir.',
      'Validasi berbasis sistem mencegah transaksi melompati tahap persetujuan tanpa perlu pengawasan manual terus-menerus.',
    ],
    sections: [
      {
        paragraphs: [
          'Tidak sedikit perusahaan yang sudah menyusun buku Standard Operating Procedure (SOP) secara lengkap, tetapi penerapannya di lapangan tetap tidak konsisten. Penyebab utamanya sederhana: prosedur ditulis sebagai aturan terpisah yang menambah beban administratif tim saat jam operasional sedang sibuk.',
          'Agar SOP benar-benar hidup dalam keseharian kerja, prosedurnya harus ringkas, jelas penanggung jawabnya, dan menyatu dengan sistem yang digunakan tim.',
        ],
      },
      {
        heading: 'Empat Prinsip SOP Operasional yang Praktis',
        paragraphs: [
          'Dalam merancang disiplin pencatatan harian lintas bagian, fokuslah pada empat aturan dasar berikut:',
        ],
        bullets: [
          {
            title: 'Tetapkan Satu Titik Masuk Data (Single Point of Entry)',
            description:
              'Pastikan transaksi dicatat satu kali di bagian yang paling awal berinteraksi dengan aktivitas tersebut, lalu diteruskan ke bagian berikutnya sebagai dokumen lanjutan.',
          },
          {
            title: 'Berlakukan Batas Waktu Pencatatan Harian (Daily Cut-Off)',
            description:
              'Biasakan seluruh bukti penerimaan barang, surat jalan, dan kas harian selesai diinput sebelum jam kerja ditutup. Menunda pencatatan hingga akhir pekan adalah sumber utama lupa dan selisih.',
          },
          {
            title: 'Perjelas Batas Wewenang dan Persetujuan',
            description:
              'Tentukan dengan tegas siapa yang berhak membuat draft transaksi, siapa yang memverifikasi kesesuaian fisik, dan nominal berapa yang wajib mendapatkan persetujuan manajer.',
          },
          {
            title: 'Pisahkan Prosedur Pengecualian',
            description:
              'Berikan alur baku untuk kondisi di luar rencana seperti pembatalan pesanan, barang rusak saat pengiriman, atau selisih hitung saat opname agar tidak ditangani secara improvisasi.',
          },
        ],
      },
      {
        heading: 'Menjadikan Sistem sebagai Penjaga Konsistensi SOP',
        paragraphs: [
          'SOP akan jauh lebih ringan dijalankan ketika sistem ikut menjaga urutannya. Misalnya, surat jalan tidak dapat diterbitkan apabila pesanan belum disetujui, atau pembayaran ke pemasok membutuhkan kecocokan antara PO, bukti penerimaan barang, dan tagihan (three-way matching).',
          'Pendekatan inilah yang diterapkan dalam kerangka integritas proses bisnis MyERP Plus: alur sistem memandu pengguna mengikuti langkah yang benar secara alami, sehingga kepatuhan prosedur terjaga tanpa memperlambat ritme kerja tim.',
        ],
        callout: {
          title: 'Kunci Keberhasilan SOP',
          content:
            'SOP terbaik adalah prosedur yang membuat cara kerja yang benar menjadi cara kerja yang paling mudah dilakukan oleh tim.',
        },
      },
    ],
    relatedSolutionPillar: 'Kepatuhan Prosedur & Validasi Alur Kerja Otomatis',
  },
  {
    id: 'art-05',
    slug: 'cara-membaca-kesehatan-arus-kas-dan-piutang',
    title: 'Cara Membaca Kesehatan Arus Kas dan Piutang Tanpa Menunggu Tutup Buku',
    subtitle:
      'Memahami hubungan antara penjualan, umur piutang, dan perputaran stok agar likuiditas perusahaan tetap terjaga sepanjang bulan.',
    excerpt:
      'Angka penjualan yang tinggi di atas kertas belum tentu mencerminkan kas yang sehat. Memantau umur piutang dan perputaran persediaan secara berkala menjaga napas operasional usaha.',
    category: 'Keuangan & Akuntansi',
    readingTime: '5 mnt baca',
    publishedAt: '2026-12-11',
    author: TEAM_AUTHOR,
    coverImage: '/images/artikel/arus-kas-piutang.jpg',
    coverAlt: 'Laporan keuangan dan kalkulator di atas meja kerja',
    featured: false,
    popular: false,
    tags: ['#ArusKas', '#Piutang', '#Akuntansi'],
    keyTakeaways: [
      'Pertumbuhan omzet yang didominasi penjualan kredit tanpa kontrol jatuh tempo dapat menekan likuiditas kas.',
      'Laporan umur piutang (Aging Receivable) membantu tim keuangan memprioritaskan penagihan sebelum macet.',
      'Keterhubungan antara modul operasional dan akuntansi membuat posisi kas, piutang, dan utang terbaca setiap saat.',
    ],
    sections: [
      {
        paragraphs: [
          'Salah satu situasi yang paling sering mengejutkan pemilik usaha adalah ketika laporan penjualan menunjukkan tren naik, tetapi perusahaan justru mengalami ketatnya arus kas saat harus membayar pemasok atau biaya operasional rutin.',
          'Fenomena ini terjadi karena keuntungan di atas kertas baru akan menjadi uang tunai setelah barang terjual dan piutang pelanggan tertagih tepat waktu. Oleh karena itu, memantau kesehatan arus kas tidak bisa hanya dilakukan sebulan sekali saat laporan keuangan selesai disusun.',
        ],
      },
      {
        heading: 'Tiga Indikator Utama yang Perlu Dipantau Berkala',
        paragraphs: [
          'Untuk menjaga likuiditas tetap sehat sepanjang bulan, manajemen perlu memantau tiga indikator keuangan operasional berikut secara rutin:',
        ],
        bullets: [
          {
            title: '1. Umur Piutang Pelanggan (Aging Receivable)',
            description:
              'Kelompokkan piutang berdasarkan lama waktu jatuh temponya (misalnya 1–30 hari, 31–60 hari, dan di atas 60 hari). Semakin lama piutang tertahan, semakin besar beban modal kerja yang harus ditanggung perusahaan.',
          },
          {
            title: '2. Perputaran Persediaan (Inventory Turnover)',
            description:
              'Stok barang yang terlalu lama mengendap di gudang pada hakikatnya adalah uang tunai yang berhenti berputar. Memantau kecepatan keluarnya barang membantu perusahaan menyeimbangkan antara ketersediaan stok dan efisiensi kas.',
          },
          {
            title: '3. Jadwal Kewajiban Utang Usaha (Aging Payable)',
            description:
              'Memetakan tanggal jatuh tempo tagihan pemasok memungkinkan bagian keuangan menyusun rencana pembayaran secara terukur, menjaga reputasi dengan vendor, sekaligus menghindari denda keterlambatan.',
          },
        ],
      },
      {
        heading: 'Saat Operasional dan Pembukuan Berjalan dalam Satu Alur',
        paragraphs: [
          'Kendala utama dalam memantau ketiga indikator di atas biasanya terletak pada jeda pencatatan antara tim operasional dan bagian akuntansi. Jika invoice baru dicatat beberapa hari setelah pengiriman atau pelunasan pelanggan belum langsung diperbarui di kartu piutang, angka yang dilihat manajemen menjadi kurang akurat.',
          'Dengan integrasi transaksi di MyERP Plus, setiap pengiriman barang, penerbitan faktur, hingga penerimaan pembayaran langsung memperbarui posisi piutang, saldo kas, dan buku besar secara otomatis. Manajemen pun dapat melihat kondisi kesehatan keuangan kapan saja sebagai dasar keputusan yang lebih tenang dan presisi.',
        ],
        callout: {
          title: 'Catatan Keuangan Praktis',
          content:
            'Omzet menunjukkan seberapa besar bisnis Anda bergerak, tetapi arus kas dan ketepatan penagihan piutang menentukan seberapa sehat bisnis Anda bertahan.',
        },
      },
    ],
    relatedSolutionPillar: 'Visibilitas Keuangan & Keterhubungan Jurnal Otomatis',
  },
];

export const ARTIKEL_CATEGORIES = [
  'Semua',
  'Inventori & Operasional',
  'Integritas Proses Bisnis',
  'Strategi & Skalabilitas',
  'Manajemen Operasional',
  'Keuangan & Akuntansi',
] as const;

export type ArtikelCategory = (typeof ARTIKEL_CATEGORIES)[number];

export function getArtikelBySlug(slug: string): ArticleItem | undefined {
  return ARTIKEL_DATA.find((item) => item.slug === slug);
}

export function getAdjacentArtikel(slug: string): {
  prev: ArticleItem | null;
  next: ArticleItem | null;
} {
  const index = ARTIKEL_DATA.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? ARTIKEL_DATA[index - 1] : null,
    next: index < ARTIKEL_DATA.length - 1 ? ARTIKEL_DATA[index + 1] : null,
  };
}