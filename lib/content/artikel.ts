import type { Locale } from "@/lib/i18n";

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
  titleEn?: string;
  subtitle: string;
  subtitleEn?: string;
  excerpt: string;
  excerptEn?: string;
  category:
    | 'Inventori & Operasional'
    | 'Integritas Proses Bisnis'
    | 'Strategi & Skalabilitas'
    | 'Manajemen Operasional'
    | 'Keuangan & Akuntansi';
  categoryEn?: string;
  readingTime: string;
  readingTimeEn?: string;
  publishedAt: string;
  author: string;
  authorEn?: string;
  authoren?: string;
  coverImage: string;
  coverAlt: string;
  coverAltEn?: string;
  featured?: boolean;
  popular?: boolean;
  tags: string[];
  tagsEn?: string[];
  keyTakeaways: string[];
  keyTakeawaysEn?: string[];
  sections: ArticleSection[];
  sectionsEn?: ArticleSection[];
  relatedSolutionPillar: string;
  relatedSolutionPillarEn?: string;
}

const TEAM_AUTHOR = 'Tim Riset & Operasional MyERP PLus';
const TEAM_AUTHOREN = "MyERP Plus Research and Operations Team";

export const ARTIKEL_DATA: ArticleItem[] = [
  {
    id: 'art-01',
    slug: 'penyebab-stok-fisik-dan-catatan-selisih',
    title: 'Mengapa Stok Fisik dan Catatan Sering Selisih Saat Bisnis Mulai Tumbuh?',
    titleEn: 'Why Physical Stock and Records Often Diverge as Your Business Grows',
    subtitle:
      'Membedah celah kecil dalam alur keluar-masuk barang yang kerap memicu selisih inventori dan menghambat kecepatan pengiriman.',
    subtitleEn:
      'Examining small gaps in inbound and outbound goods flows that trigger inventory discrepancies and slow down fulfillment.',
    excerpt:
      'Ketika frekuensi pesanan naik, selisih antara barang di gudang dan angka di laporan umumnya bukan karena kelalaian semata, melainkan jeda pencatatan antar divisi yang berjalan terpisah.',
    excerptEn:
      'When order frequency rises, discrepancies between warehouse stock and reports are rarely due to negligence alone they stem from recording delays across disconnected departments.',
    category: 'Inventori & Operasional',
    categoryEn: 'Inventory & Operations',
    readingTime: '4 mnt baca',
    readingTimeEn: '4 min read',
    publishedAt: '2026-12-01',
    author: TEAM_AUTHOR,
    authorEn: TEAM_AUTHOREN,
    authoren: TEAM_AUTHOREN,
    coverImage: '/images/artikel/stok-gudang.jpg',
    coverAlt: 'Staf gudang memeriksa stok barang di rak',
    coverAltEn: 'Warehouse staff checking inventory on shelves',
    featured: true,
    popular: true,
    tags: ['#StokGudang', '#Inventori', '#Operasional'],
    tagsEn: ['#WarehouseStock', '#Inventory', '#Operations'],
    keyTakeaways: [
      'Selisih stok sering berasal dari jeda waktu pencatatan (input delay) antara fisik barang keluar dan pembaruan dokumen.',
      'Transaksi pengecualian seperti retur, barang rusak, dan pemindahan antar gudang wajib memiliki dokumen penyesuaian yang terikat dengan jurnal.',
      'Integrasi antara penjualan, gudang, dan pembelian mencegah tim menjanjikan stok yang sebenarnya sudah dipesan.',
    ],
    keyTakeawaysEn: [
      'Stock discrepancies often originate from input delays between physical goods movement and document updates.',
      'Exception transactions such as returns, damaged goods, and inter-warehouse transfers must have adjustment documents tied to accounting journals.',
      'Integration between sales, warehouse, and purchasing prevents teams from promising stock that is already allocated.',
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
    sectionsEn: [
      {
        paragraphs: [
          'In early operations, tracking inbound and outbound goods using spreadsheets or manual stock cards often feels sufficient. However, as daily transaction volume grows and SKU variety expands, a classic issue emerges: physical counts on warehouse shelves no longer match administrative reports.',
          'This rarely stems from a single major mistake. Instead, stock variances build up from small gaps in cross-department routines that are not directly connected.',
        ],
      },
      {
        heading: 'Common Root Causes in Daily Operations',
        paragraphs: [
          'Based on operational patterns across growing distribution and manufacturing businesses, four main factors trigger inventory synchronization issues:',
        ],
        bullets: [
          {
            title: 'Recording Delays (Input Delay)',
            description:
              'Physical goods are shipped to customers or received from suppliers today, while administrative documents are only entered the next day. In the meantime, sales teams risk promising stock that is already depleted.',
          },
          {
            title: 'Disconnected Handling of Returns and Damaged Goods',
            description:
              'Customer returns, damaged warehouse items, or sample withdrawals are often processed quickly on the floor without properly recorded stock adjustment documents.',
          },
          {
            title: 'Fragmented Data Across Departments',
            description:
              'Warehouse teams keep their own logs, sales teams rely on a separate stock list, and finance only reconciles inventory values during monthly closing.',
          },
          {
            title: 'No Separation Between Physical and Reserved Stock',
            description:
              'Items still sitting on shelves are often treated as available to sell, even when part of that quantity is already allocated to pending customer orders.',
          },
        ],
      },
      {
        heading: 'Direct Impact on Cash Flow and Customer Service',
        paragraphs: [
          'When inventory records stop serving as a single source of truth, operations teams must perform repeated physical checks before processing orders. Fulfillment slows down, working capital gets tied up in unnoticed excess stock, or revenue is lost due to stockouts on top-selling items.',
        ],
      },
      {
        heading: 'Maintaining Accuracy Through Transaction Integrity',
        paragraphs: [
          'The long-term solution for stock accuracy is not simply scheduling more overtime for stock counts, but ensuring every inventory movement originates from a validated transaction document.',
          'In MyERP Plus, every goods receipt automatically references a Purchase Order (PO), and every delivery automatically deducts stock balances while updating inventory valuation in accounting. With interlocking workflows, warehouse reality and management reports stay aligned.',
        ],
        callout: {
          title: 'Core Inventory Management Principle',
          content:
            'Accurate stock is not the result of month-end recounts it is the result of connected daily transaction recording from the moment goods first move.',
        },
      },
    ],
    relatedSolutionPillar: 'Keterpaduan Transaksi & Stok Real Time',
    relatedSolutionPillarEn: 'Real-Time Transaction & Inventory Integration',
  },
  {
    id: 'art-02',
    slug: 'biaya-tersembunyi-data-bisnis-tersebar',
    title: 'Biaya Tersembunyi di Balik Data Bisnis yang Tersebar di Banyak File',
    titleEn: 'The Hidden Cost of Business Data Scattered Across Multiple Files',
    subtitle:
      'Mengapa mengandalkan puluhan spreadsheet dan aplikasi terpisah diam-diam menguras waktu produktif tim dan memperlambat keputusan strategis.',
    subtitleEn:
      'Why relying on dozens of spreadsheets and disconnected tools silently drains team productivity and slows down strategic decisions.',
    excerpt:
      'Menggunakan berbagai file terpisah memang terlihat hemat di awal, namun sering memicu pekerjaan input berulang, risiko file rusak, dan proses rekonsiliasi yang menyita waktu berhari-hari.',
    excerptEn:
      'Using separate files looks inexpensive at first, yet often triggers repetitive data entry, broken formulas, and days of manual reconciliation.',
    category: 'Integritas Proses Bisnis',
    categoryEn: 'Business Process Integrity',
    readingTime: '4 mnt baca',
    readingTimeEn: '4 min read',
    publishedAt: '2026-12-03',
    author: TEAM_AUTHOR,
    authorEn: TEAM_AUTHOREN,
    authoren: TEAM_AUTHOREN,
    coverImage: '/images/artikel/data-tersebar.jpg',
    coverAlt: 'Staf administrasi bekerja dengan banyak spreadsheet di layar',
    coverAltEn: 'Administrative staff working with multiple spreadsheets on screen',
    featured: false,
    popular: true,
    tags: ['#IntegritasData', '#Spreadsheet', '#ERP'],
    tagsEn: ['#DataIntegrity', '#Spreadsheets', '#ERP'],
    keyTakeaways: [
      'Spreadsheet sangat baik untuk analisis ad-hoc, tetapi tidak dirancang untuk menjaga integritas alur kerja lintas departemen secara real time.',
      'Input ulang data yang sama dari penawaran, surat jalan, hingga faktur memperbesar risiko salah ketik dan selisih angka.',
      'Menyatukan alur dokumen membuat data mengalir otomatis dari hulu ke hilir tanpa perlu dicocokkan manual.',
    ],
    keyTakeawaysEn: [
      'Spreadsheets are great for ad-hoc analysis, but they are not built to enforce real time cross-department workflow integrity.',
      'Re-entering the same data from quotations to delivery notes and invoices multiplies typo risks and numeric variances.',
      'Unifying document flows lets data move seamlessly end-to-end without manual matching.',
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
    sectionsEn: [
      {
        paragraphs: [
          'Many companies run daily operations on fragmented file ecosystems: quotations in separate documents, order logs in admin spreadsheets, delivery confirmations in chat threads, and invoices in a standalone accounting tool.',
          'This setup feels flexible while transaction volume is small. Yet as teams and branches expand, data fragmentation creates hidden operational overhead.',
        ],
      },
      {
        heading: 'The Breaking Point of Disconnected Records',
        paragraphs: [
          'When information does not live in one integrated data hub, companies begin experiencing these symptoms every week:',
        ],
        bullets: [
          {
            title: 'Double Entry Across Every Department',
            description:
              'Customer names, item details, quantities, and prices are retyped repeatedly by sales, warehouse, and billing teams increasing human error every time data is copied manually.',
          },
          {
            title: 'Time-Consuming Month-End Reconciliation',
            description:
              'Finance teams spend days gathering files from different departments, hunting mismatched rows, and fixing shifted formulas before closing reports.',
          },
          {
            title: 'No Reliable Audit Trail',
            description:
              'In standalone files, it is hard to trace who changed a price, when a revision happened, and why adjustments were made when discrepancies surface later.',
          },
          {
            title: 'Delayed Visibility for Decision Makers',
            description:
              'Management cannot immediately see gross margin, delivery status, or overdue receivables without waiting for manual summaries from coordinators.',
          },
        ],
      },
      {
        heading: 'Moving from Isolated Files to Connected Workflows',
        paragraphs: [
          'Business process integrity is achieved when master data flows smoothly from start to finish. Approved sales orders immediately guide warehouse picking, and issued delivery notes automatically generate invoices and receivable journals.',
          'With a structured architecture like MyERP Plus, every department works within its role while all outputs converge into one consistent single source of truth.',
        ],
        callout: {
          title: 'Quick Self-Check',
          content:
            'If your team spends more than 5 hours every week copying and reconciling data across files, it is a clear signal to unify your workflow.',
        },
      },
    ],
    relatedSolutionPillar: 'Single Source of Truth & Eliminasi Input Ganda',
    relatedSolutionPillarEn: 'Single Source of Truth & Eliminating Double Entry',
  },
  {
    id: 'art-03',
    slug: 'tanda-perusahaan-butuh-alur-kerja-terintegrasi',
    title: '5 Tanda Perusahaan Anda Sudah Membutuhkan Alur Kerja Terintegrasi',
    titleEn: '5 Signs Your Company Is Ready for an Integrated Workflow',
    subtitle:
      'Panduan praktis mengenali momentum transisi sebelum kompleksitas operasional menghambat laju pertumbuhan usaha.',
    subtitleEn:
      'A practical guide to spotting the right transition moment before operational complexity slows down your business growth.',
    excerpt:
      'Menunda penyatuan sistem kerja hingga operasional benar-benar kewalahan justru membuat proses adaptasi terasa lebih berat. Kenali lima indikator utamanya sejak dini.',
    excerptEn:
      'Delaying system unification until operations are overwhelmed makes adaptation much harder. Recognize these five early indicators.',
    category: 'Strategi & Skalabilitas',
    categoryEn: 'Strategy & Scalability',
    readingTime: '4 mnt baca',
    readingTimeEn: '4 min read',
    publishedAt: '2026-12-06',
    author: TEAM_AUTHOR,
    authorEn: TEAM_AUTHOREN,
    authoren: TEAM_AUTHOREN,
    coverImage: '/images/artikel/alur-integrasi.jpg',
    coverAlt: 'Tim manajemen berdiskusi strategi pertumbuhan bisnis',
    coverAltEn: 'Management team discussing business growth strategy',
    featured: false,
    popular: true,
    tags: ['#Skalabilitas', '#StrategiBisnis', '#Transformasi'],
    tagsEn: ['#Scalability', '#BusinessStrategy', '#Transformation'],
    keyTakeaways: [
      'Pertumbuhan omzet yang sehat seharusnya tidak selalu memaksa penambahan staf admin hanya untuk merekap dokumen.',
      'Persetujuan transaksi yang masih mengandalkan pesan chat berisiko menimbulkan kebocoran biaya dan miskomunikasi.',
      'Sistem terintegrasi membantu pemilik bisnis mengambil keputusan berbasis data aktual, bukan sekadar perkiraan.',
    ],
    keyTakeawaysEn: [
      'Healthy revenue growth should not force you to hire extra admin staff just to re-key documents.',
      'Transaction approvals handled over chat carry high risks of cost leakage and miscommunication.',
      'An integrated system helps business owners make decisions from live actuals rather than estimates.',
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
          'Beralih ke sistem ERP yang terintegrasi tidak harus dilakukan secara mendadak untuk seluruh lini sekaligus. Pendekatan yang paling efektif adalah memetakan alur inti perusahaan terlebih dahulu mulai dari pembelian, pengelolaan stok, penjualan, hingga pencatatan keuangan lalu memastikan setiap tahapannya saling terhubung.',
          'Dengan fondasi integritas proses bisnis yang rapi sejak awal, perusahaan dapat berekspansi membuka cabang baru atau menambah lini produk tanpa kehilangan kendali operasional.',
        ],
      },
    ],
    sectionsEn: [
      {
        paragraphs: [
          'Many business owners postpone operational system upgrades because legacy routines still seem manageable with overtime or extra admin hires. Yet disconnected workflows hit a hard capacity ceiling as transaction volume grows.',
          'Here are five concrete signs that your company is ready to unify its operational workflows:',
        ],
      },
      {
        heading: 'Five Readiness Indicators',
        paragraphs: [],
        bullets: [
          {
            title: '1. Financial Statements Take Weeks After Month-End',
            description:
              'If management only learns last month’s profit-and-loss or cash position in the middle of the following month, cross-department consolidation is too slow for agile decisions.',
          },
          {
            title: '2. Approvals Still Happen Over Chat or Verbal Messages',
            description:
              'When purchase requests, special customer discounts, or operational expenses are approved without documented authorization trails, cost leakage and audit confusion become common.',
          },
          {
            title: '3. Revenue Growth Always Forces Extra Admin Hiring',
            description:
              'If every spike in orders requires adding administrative headcount solely to key in and match documents, overhead grows linearly with revenue.',
          },
          {
            title: '4. Frequent Miscommunication Between Sales, Warehouse, and Finance',
            description:
              'For example, shipments still go out to customers with overdue balances, or purchasing reorders stock that is sitting idle in another branch.',
          },
          {
            title: '5. Hard to Measure Product or Branch Profitability Quickly',
            description:
              'Finding out which product delivers the best margin or which branch runs most efficiently requires tedious manual merging of COGS, discounts, and expenses.',
          },
        ],
      },
      {
        heading: 'Starting a Measured Transition',
        paragraphs: [
          'Moving to an integrated ERP does not require an abrupt big-bang rollout across every line at once. The most effective approach is mapping core flows purchasing, inventory, sales, and accounting and connecting each stage seamlessly.',
          'With clean process integrity from the start, companies can open new branches or launch new product lines without losing operational control.',
        ],
      },
    ],
    relatedSolutionPillar: 'Skalabilitas Operasional & Kontrol Lintas Divisi',
    relatedSolutionPillarEn: 'Operational Scalability & Cross-Division Control',
  },
  {
    id: 'art-04',
    slug: 'membangun-sop-pencatatan-harian-rapi',
    title: 'Membangun SOP Pencatatan Harian yang Rapi Tanpa Membebani Tim',
    titleEn: 'Building Clean Daily Recording SOPs Without Burdening Your Team',
    subtitle:
      'Bagaimana merancang standar operasional yang sederhana, realistis dijalankan di lapangan, dan terjaga otomatis oleh alur sistem.',
    subtitleEn:
      'How to design simple, realistic standard operating procedures that are automatically enforced by system workflows.',
    excerpt:
      'SOP yang efektif bukanlah dokumen tebal yang sulit diikuti saat jam sibuk, melainkan aturan alur kerja ringkas yang menjaga akurasi data sejak transaksi pertama dibuat.',
    excerptEn:
      'Effective SOPs are not thick binders ignored during peak hours they are concise workflow rules that protect data accuracy from the first transaction.',
    category: 'Manajemen Operasional',
    categoryEn: 'Operational Management',
    readingTime: '4 mnt baca',
    readingTimeEn: '4 min read',
    publishedAt: '2026-12-09',
    author: TEAM_AUTHOR,
    authorEn: TEAM_AUTHOREN,
    authoren: TEAM_AUTHOREN,
    coverImage: '/images/artikel/sop-harian.jpg',
    coverAlt: 'Karyawan mencatat prosedur kerja harian di kantor',
    coverAltEn: 'Staff recording daily operational procedures in the office',
    featured: false,
    popular: false,
    tags: ['#SOP', '#ApprovalFlow', '#TataKelola'],
    tagsEn: ['#SOP', '#ApprovalFlow', '#Governance'],
    keyTakeaways: [
      'SOP yang terpisah dari alat kerja harian cenderung dilewati ketika volume transaksi sedang padat.',
      'Terapkan aturan cut-off harian agar transaksi hari itu selesai dicatat sebelum jam kerja berakhir.',
      'Validasi berbasis sistem mencegah transaksi melompati tahap persetujuan tanpa perlu pengawasan manual terus-menerus.',
    ],
    keyTakeawaysEn: [
      'SOPs detached from daily work tools tend to be bypassed when transaction volume peaks.',
      'Enforce daily cut-off rules so each day’s transactions are recorded before closing hours.',
      'System-level validation prevents skipped approvals without constant manual supervision.',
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
    sectionsEn: [
      {
        paragraphs: [
          'Many companies write comprehensive Standard Operating Procedure (SOP) manuals, yet field execution remains inconsistent. The root cause is simple: procedures are written as separate rules that add administrative friction during busy hours.',
          'For an SOP to thrive in daily work, it must be concise, assign clear ownership, and live directly inside the system your team uses.',
        ],
      },
      {
        heading: 'Four Practical Operational SOP Principles',
        paragraphs: [
          'When establishing daily cross department recording discipline, focus on these four foundational rules:',
        ],
        bullets: [
          {
            title: 'Establish a Single Point of Entry',
            description:
              'Ensure each transaction is entered once by the team closest to the activity, then carried forward as a linked downstream document.',
          },
          {
            title: 'Enforce a Daily Cut-Off Time',
            description:
              'Make it standard practice to record all goods receipts, delivery notes, and daily cash before shift end. Deferring entry until the weekend is a primary source of omissions.',
          },
          {
            title: 'Clarify Authority & Approval Limits',
            description:
              'Define clearly who can draft transactions, who verifies physical quantities, and what threshold amounts require managerial sign-off.',
          },
          {
            title: 'Separate Exception Procedures',
            description:
              'Provide standard flows for off-plan events such as order cancellations, transit damage, or stock-count variances so teams never improvise.',
          },
        ],
      },
      {
        heading: 'Letting the System Guard SOP Consistency',
        paragraphs: [
          'SOPs become far lighter to follow when the system enforces sequence automatically for instance, blocking delivery notes until orders are approved, or requiring three-way matching between PO, goods receipt, and supplier invoice before payment.',
          'This is the core of MyERP Plus business process integrity: the workflow guides users naturally along the right steps, keeping compliance intact without slowing down execution.',
        ],
        callout: {
          title: 'Key to SOP Success',
          content:
            'The best SOP is one that makes the right way of working the easiest path for your team.',
        },
      },
    ],
    relatedSolutionPillar: 'Kepatuhan Prosedur & Validasi Alur Kerja Otomatis',
    relatedSolutionPillarEn: 'Procedure Compliance & Automated Workflow Validation',
  },
  {
    id: 'art-05',
    slug: 'cara-membaca-kesehatan-arus-kas-dan-piutang',
    title: 'Cara Membaca Kesehatan Arus Kas dan Piutang Tanpa Menunggu Tutup Buku',
    titleEn: 'How to Monitor Cash Flow and Receivables Health Without Waiting for Month-End',
    subtitle:
      'Memahami hubungan antara penjualan, umur piutang, dan perputaran stok agar likuiditas perusahaan tetap terjaga sepanjang bulan.',
    subtitleEn:
      'Understanding the link between sales, accounts receivable aging, and inventory turnover to protect liquidity all month long.',
    excerpt:
      'Angka penjualan yang tinggi di atas kertas belum tentu mencerminkan kas yang sehat. Memantau umur piutang dan perputaran persediaan secara berkala menjaga napas operasional usaha.',
    excerptEn:
      'High sales figures on paper do not always equal healthy cash. Monitoring receivable aging and inventory turnover keeps operations liquid.',
    category: 'Keuangan & Akuntansi',
    categoryEn: 'Finance & Accounting',
    readingTime: '5 mnt baca',
    readingTimeEn: '5 min read',
    publishedAt: '2026-12-11',
    author: TEAM_AUTHOR,
    authorEn: TEAM_AUTHOREN,
    authoren: TEAM_AUTHOREN,
    coverImage: '/images/artikel/arus-kas-piutang.jpg',
    coverAlt: 'Laporan keuangan dan kalkulator di atas meja kerja',
    coverAltEn: 'Financial report and calculator on an office desk',
    featured: false,
    popular: false,
    tags: ['#ArusKas', '#Piutang', '#Akuntansi'],
    tagsEn: ['#CashFlow', '#Receivables', '#Accounting'],
    keyTakeaways: [
      'Pertumbuhan omzet yang didominasi penjualan kredit tanpa kontrol jatuh tempo dapat menekan likuiditas kas.',
      'Laporan umur piutang (Aging Receivable) membantu tim keuangan memprioritaskan penagihan sebelum macet.',
      'Keterhubungan antara modul operasional dan akuntansi membuat posisi kas, piutang, dan utang terbaca setiap saat.',
    ],
    keyTakeawaysEn: [
      'Revenue growth driven by credit sales without due-date controls can squeeze cash liquidity.',
      'Aging Receivable reports help finance teams prioritize collections before accounts turn delinquent.',
      'Connecting operational and accounting modules keeps cash, receivables, and payables visible at all times.',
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
    sectionsEn: [
      {
        paragraphs: [
          'One of the most common surprises for business owners is seeing sales reports trend upward while cash feels tight when paying suppliers or routine operating expenses.',
          'This happens because paper profit only turns into cash once goods are sold and customer receivables are collected on time. Cash flow health therefore cannot be monitored only once a month after closing.',
        ],
      },
      {
        heading: 'Three Core Indicators to Monitor Regularly',
        paragraphs: [
          'To keep liquidity healthy throughout the month, management should track these three operational finance indicators routinely:',
        ],
        bullets: [
          {
            title: '1. Customer Aging Receivable',
            description:
              'Group receivables by overdue brackets (e.g. 1–30 days, 31–60 days, and over 60 days). The longer receivables sit uncollected, the heavier the working capital burden.',
          },
          {
            title: '2. Inventory Turnover',
            description:
              'Stock sitting too long in the warehouse is essentially cash that stopped circulating. Tracking outbound velocity helps balance availability with cash efficiency.',
          },
          {
            title: '3. Accounts Payable Schedule (Aging Payable)',
            description:
              'Mapping supplier due dates enables finance to plan disbursements predictably, maintain vendor trust, and avoid late-payment penalties.',
          },
        ],
      },
      {
        heading: 'When Operations and Bookkeeping Run in One Flow',
        paragraphs: [
          'The biggest obstacle to tracking these indicators is the recording gap between operations and accounting. If invoices are entered days after delivery or customer payments are not immediately updated on receivable cards, management figures lose accuracy.',
          'With integrated transactions in MyERP Plus, every delivery, invoice issuance, and payment receipt immediately updates receivables, cash balances, and the general ledger automatically giving management calm, precise visibility at any time.',
        ],
        callout: {
          title: 'Practical Finance Note',
          content:
            'Revenue shows how fast your business is moving, but cash flow and timely collections determine how resiliently it endures.',
        },
      },
    ],
    relatedSolutionPillar: 'Visibilitas Keuangan & Keterhubungan Jurnal Otomatis',
    relatedSolutionPillarEn: 'Financial Visibility & Automated Ledger Integration',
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

const CATEGORY_EN_MAP: Record<string, string> = {
  Semua: 'All',
  'Inventori & Operasional': 'Inventory & Operations',
  'Integritas Proses Bisnis': 'Business Process Integrity',
  'Strategi & Skalabilitas': 'Strategy & Scalability',
  'Manajemen Operasional': 'Operational Management',
  'Keuangan & Akuntansi': 'Finance & Accounting',
};

export function getCategoryLabel(category: string, locale: Locale): string {
  if (locale === 'en') {
    return CATEGORY_EN_MAP[category] ?? category;
  }
  return category;
}

export function getLocalizedArticle(
  article: ArticleItem,
  locale: Locale
): {
  title: string;
  subtitle: string;
  excerpt: string;
  categoryLabel: string;
  readingTime: string;
  author: string;
  coverAlt: string;
  tags: string[];
  keyTakeaways: string[];
  sections: ArticleSection[];
  relatedSolutionPillar: string;
} {
  const isEn = locale === 'en';
  return {
    title: isEn && article.titleEn ? article.titleEn : article.title,
    subtitle: isEn && article.subtitleEn ? article.subtitleEn : article.subtitle,
    excerpt: isEn && article.excerptEn ? article.excerptEn : article.excerpt,
    categoryLabel:
      isEn && article.categoryEn
        ? article.categoryEn
        : getCategoryLabel(article.category, locale),
    readingTime:
      isEn && article.readingTimeEn ? article.readingTimeEn : article.readingTime,
    author: isEn
      ? article.authorEn || article.authoren || TEAM_AUTHOREN
      : article.author,
    coverAlt: isEn && article.coverAltEn ? article.coverAltEn : article.coverAlt,
    tags:
      isEn && article.tagsEn && article.tagsEn.length > 0
        ? article.tagsEn
        : article.tags,
    keyTakeaways:
      isEn && article.keyTakeawaysEn && article.keyTakeawaysEn.length > 0
        ? article.keyTakeawaysEn
        : article.keyTakeaways,
    sections:
      isEn && article.sectionsEn && article.sectionsEn.length > 0
        ? article.sectionsEn
        : article.sections,
    relatedSolutionPillar:
      isEn && article.relatedSolutionPillarEn
        ? article.relatedSolutionPillarEn
        : article.relatedSolutionPillar,
  };
}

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