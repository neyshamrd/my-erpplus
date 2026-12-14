import type { clientProfiles } from "./client-profiles";

export const clientProfilesEn: typeof clientProfiles = {
  backLabel: "Back to Client List",
  modulesSectionTitle: "MyERP Modules Used",
  profileSectionTitle: "About the Company",
  ctaTitle: "Want to Implement a Similar Workflow in Your Business?",
  ctaText:
    "Discuss your module requirements and business processes with the PT You profit Indonesia team.",
  ctaButton: "Start 30-Day Free Trial",
  items: {
    "pt-kawata-indonesia": {
      id: "kawata",
      slug: "pt-kawata-indonesia",
      caseStudySlugs: ["mesin", "logam"],
      shortLocation: "North Cikarang, Bekasi Regency",
      companyName: "PT Kawata Indonesia",
      shortName: "Kawata",
      industry: "Manufacturing",
      location:
        "Jababeka Techno Park, Block E No.2-C KIJ III, Pasirgombong, North Cikarang District, Bekasi Regency, West Java.",
      logoSrc: "/logos/kawata.png",
      headline:
        "PT Kawata Indonesia Unifies Production, Inventory & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Production, Inventory & Accounting" },
        { value: "Real-Time", label: "Balance & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT Kawata Indonesia operates in manufacturing with structured requirements for material management, production schedules, and operational reporting.",
        "Through MyERP Plus implementation, transaction records from the warehouse and shop floor connect directly to accounting, minimizing duplicate data entry.",
      ],
      usedModules: [
        {
          title: "Manufacturing & Production",
          description:
            "Manages BOMs, Work Orders, production workflows, and production cost calculation.",
          href: "/modul/manufaktur",
        },
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors raw material, work-in-process, and finished goods stock balances in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Financial & Accounting",
          description:
            "Delivers automated journal entries, general ledger, and centralized financial reports.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-topla-abadi-jaya": {
      id: "topla",
      slug: "pt-topla-abadi-jaya",
      caseStudySlugs: ["plastik"],
      shortLocation: "West Cikarang, Bekasi Regency",
      companyName: "PT Topla Abadi Jaya",
      shortName: "Topla",
      industry: "Injection Molding Plastics",
      location:
        "Industrial Estate, Jl. MM 2100 Jl. Sulawesi III No.2-37 Block M 28, Gandamekar, West Cikarang, Bekasi Regency, West Java.",
      logoSrc: "/logos/topla.png",
      headline:
        "PT Topla Abadi Jaya Improves Production & Inventory Discipline with MyERP Plus",
      highlights: [
        { value: "Automated", label: "Stock & Production Cost Journals" },
        { value: "Centralized", label: "Operational & Financial Data" },
      ],
      aboutCompany: [
        "PT Topla Abadi Jaya operates in the injection molding plastics sector, requiring accurate raw material consumption, work order scheduling, and reliable inventory records.",
        "With MyERP Plus, every material movement and production output is recorded consistently in a single database.",
      ],
      usedModules: [
        {
          title: "Manufacturing & Production",
          description:
            "Handles BOM structures, Work Orders, and production output recording.",
          href: "/modul/manufaktur",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Manages purchase requests, purchase orders, goods receipts, and accounts payable.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides general ledger, payables/receivables, and financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-ikuyo-indonesia": {
      id: "ikuyo",
      slug: "pt-ikuyo-indonesia",
      caseStudySlugs: ["mesin", "plastik"],
      shortLocation: "Central Cikarang, Bekasi Regency",
      companyName: "PT Ikuyo Indonesia",
      shortName: "Ikuyo",
      industry: "Component Manufacturing",
      location:
        "Greenland Area, Batavia, Block AB No. 48-49, Kota Deltamas, Sukamahi, Central Cikarang District, Bekasi Regency, West Java.",
      logoSrc: "/logos/ikuyo.png",
      headline:
        "PT Ikuyo Indonesia Aligns Procurement, Warehouse & Production on MyERP Plus",
      highlights: [
        { value: "End-to-End", label: "Procurement to Reporting" },
        { value: "Accurate", label: "Stock & Movement Control" },
      ],
      aboutCompany: [
        "PT Ikuyo Indonesia runs component manufacturing operations requiring tight coordination across procurement, warehouse storage, and production.",
        "MyERP Plus unifies transaction documents so team workflows move faster and remain well documented.",
      ],
      usedModules: [
        {
          title: "Purchasing & Supply Chain",
          description:
            "Structures PR, PO, GRN, and PI workflows connected directly to inventory.",
          href: "/modul/pembelian",
        },
        {
          title: "Inventory & Warehouse",
          description:
            "Manages multi-warehouse stock, stock transfers, and stock opname.",
          href: "/modul/inventaris",
        },
        {
          title: "Manufacturing & Production",
          description:
            "Supports production planning and WIP tracking.",
          href: "/modul/manufaktur",
        },
      ],
    },
    "pt-motasa-indonesia": {
      id: "motasa",
      slug: "pt-motasa-indonesia",
      caseStudySlugs: ["rempah"],
      shortLocation: "Mojosari, Mojokerto Regency",
      companyName: "PT Motasa Indonesia",
      shortName: "Motasa",
      industry: "Manufacturing",
      location:
        "Jl. A. Yani, Wonosari, Sumbertanggul, Mojosari District, Mojokerto Regency, East Java.",
      logoSrc: "/logos/motasa.png",
      headline:
        "PT Motasa Indonesia Strengthens PPIC, Inventory & Finance Coordination with MyERP Plus",
      highlights: [
        { value: "Unified", label: "PPIC, Warehouse & Sales" },
        { value: "Transparent", label: "Document & Stock Status" },
      ],
      aboutCompany: [
        "PT Motasa Indonesia is a manufacturing enterprise relying on synchronization between production plans, material availability, and finished goods delivery.",
        "Adopting MyERP Plus helps reduce reliance on manual cross-department recaps.",
      ],
      usedModules: [
        {
          title: "Manufacturing & Production",
          description:
            "Manages production workflows and material usage.",
          href: "/modul/manufaktur",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages SQ, SO, DO, and SI workflows linked to stock and receivables.",
          href: "/modul/penjualan",
        },
        {
          title: "Financial & Accounting",
          description:
            "Delivers integrated financial statements and accounting journals.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-narumi-indonesia-mfg": {
      id: "narumi",
      slug: "pt-narumi-indonesia-mfg",
      caseStudySlugs: ["logam", "mesin"],
      shortLocation: "South Cikarang, Bekasi Regency",
      companyName: "PT Narumi Indonesia Mfg (NIM)",
      shortName: "Narumi (NIM)",
      industry: "Ceramic Manufacturing",
      location:
        "EJIP Industrial Park Plot 7L-1 (and Plot 7K-2 / Jl. Citanduy 6 No. Plot 7K-2), Sukaresmi Village, South Cikarang, Bekasi Regency, West Java.",
      logoSrc: "/logos/narumi.png",
      headline:
        "PT Narumi Indonesia Mfg Enhances Production & Financial Visibility with MyERP Plus",
      highlights: [
        { value: "Controlled", label: "Process & Cost Evaluation" },
        { value: "Standardized", label: "Audit Trail & Reporting" },
      ],
      aboutCompany: [
        "PT Narumi Indonesia Mfg operates in ceramic manufacturing with structured process stages and quality controls.",
        "Through MyERP Plus, operational and financial data are managed centrally to support plant performance evaluation.",
      ],
      usedModules: [
        {
          title: "Manufacturing & Production",
          description:
            "Supports recording production stages, WIP, and final output.",
          href: "/modul/manufaktur",
        },
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors raw materials, supporting supplies, and finished goods stock.",
          href: "/modul/inventaris",
        },
        {
          title: "Financial & Accounting",
          description:
            "Generates automated journals and financial reporting.",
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
      industry: "Metal Processing",
      location:
        "Jl. Halim Perdana Kusuma No. 88, Batuceper, Tangerang, Banten, Indonesia",
      logoSrc: "/logos/pci.jpg",
      headline:
        "PT Prima Copper Industri Optimizes Inventory, Sales & Accounting on MyERP Plus",
      highlights: [
        { value: "Precision", label: "Stock Balances & Lot/Batch" },
        { value: "Connected", label: "Sales, Stock & Journals" },
      ],
      aboutCompany: [
        "PT Prima Copper Industri operates in metal processing with requirements for accurate stock management, customer order fulfillment, and accounting records.",
        "MyERP Plus connects transaction flows so stock and receivable information stay aligned.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Manages stock balances, lot/batch tracking, and inter-warehouse transfers.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Handles customer orders, delivery notes, invoices, and receivables.",
          href: "/modul/penjualan",
        },
        {
          title: "Financial & Accounting",
          description:
            "Links operational transactions to general ledger and financial reports.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-unggul-jaya-sejahtera": {
      id: "ujs",
      slug: "pt-unggul-jaya-sejahtera",
      caseStudySlugs: ["tekstil"],
      shortLocation: "Tirto, Pekalongan City",
      companyName: "PT Unggul Jaya Sejahtera",
      shortName: "Unggul Jaya",
      industry: "Medical Devices",
      location:
        "Jl. K.H. Ahmad Dahlan No. 205, Samborejo, Tirto District, Pekalongan City, Central Java.",
      logoSrc: "/logos/ujs.jpg",
      headline:
        "PT Unggul Jaya Sejahtera Streamlines Distribution, Inventory & Finance with MyERP Plus",
      highlights: [
        { value: "Measurable", label: "Distribution & Trade Receivables" },
        { value: "Orderly", label: "Documentation & Reporting" },
      ],
      aboutCompany: [
        "PT Unggul Jaya Sejahtera operates in medical devices, requiring item traceability, timely deliveries, and organized administrative reporting.",
        "With MyERP Plus, procurement, warehousing, delivery, and financial accounting run seamlessly together.",
      ],
      usedModules: [
        {
          title: "Purchasing & Supply Chain",
          description:
            "Manages goods procurement through receiving and accounts payable recording.",
          href: "/modul/pembelian",
        },
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors stock availability and item movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages orders, deliveries, billing, and receivable aging.",
          href: "/modul/penjualan",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-nanda-persada-transport": {
      id: "npt",
      slug: "pt-nanda-persada-transport",
      caseStudySlugs: ["ekspedisi"],
      shortLocation: "Pulogadung, East Jakarta",
      companyName: "PT Nanda Persada Transport",
      shortName: "Nanda Persada",
      industry: "Freight & Logistics",
      location:
        "Jl. Raya Bekasi KM. 18, No. 08, Jatinegara Kaum, Pulogadung, East Jakarta, DKI Jakarta.",
      logoSrc: "/logos/npt.png",
      headline:
        "PT Nanda Persada Transport Simplifies Operations & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Billing & General Ledger" },
        { value: "Monitored", label: "Assets & Operating Expenses" },
      ],
      aboutCompany: [
        "PT Nanda Persada Transport operates in freight and logistics, requiring structured billing records, operating cost tracking, and asset management.",
        "Through MyERP Plus, transaction recording and financial reports are monitored concisely in one system.",
      ],
      usedModules: [
        {
          title: "Sales & Distribution",
          description:
            "Supports service billing records, invoicing, and receivable tracking.",
          href: "/modul/penjualan",
        },
        {
          title: "Fixed Asset Management",
          description:
            "Assists with asset recording and depreciation schedules.",
          href: "/modul/aset",
        },
        {
          title: "Financial & Accounting",
          description:
            "Delivers general ledger, cash/bank, and financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "klinik-beauty-medika": {
      slug: "klinik-beauty-medika",
      caseStudySlugs: ["alkes"],
      shortLocation: "Lowokwaru, East Java",
      companyName: "Klinik Beauty Medika",
      shortName: "Beauty Medika",
      industry: "Health & Beauty Clinic",
      location:
        "Ruko Grand Soekarno Hatta No. 9, Mojolangu, Lowokwaru District, Malang City, East Java.",
      logoSrc: "/logos/beauty_medika.jpg",
      headline:
        "Klinik Beauty Medika Unifies Clinic Supplies, Services & Finance with MyERP Plus",
      highlights: [
        { value: "Centralized", label: "Product Stock & Multi-Branch" },
        { value: "Real-Time", label: "Service Transactions & Journals" },
      ],
      aboutCompany: [
        "Klinik Beauty Medika is a skin health and aesthetic care clinic operating since 2009, providing facial treatments and BPOM-registered skincare products across multiple branches.",
        "Through MyERP Plus, clinic product and consumable inventory, service transaction recording, and multi-branch financial reporting are managed in one integrated system.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors skincare products, clinic consumables, and inter-branch stock transfers in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Supports service transactions, skincare product sales, and billing.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Manages product procurement, goods receiving, and supplier payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial reports.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-berliando-mitra-abadi": {
      slug: "pt-berliando-mitra-abadi",
      caseStudySlugs: ["alkes"],
      shortLocation: "Denpasar City, Bali",
      companyName: "PT Berliando Mitra Abadi",
      shortName: "Berliando Mitra Abadi",
      industry: "Medical Devices",
      location: "Denpasar, Bali.",
      logoSrc: "/logos/berliando_mitra.png",
      headline:
        "PT Berliando Mitra Abadi Unifies Operations & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Operations & Finance" },
        { value: "Real-Time", label: "Transaction & Stock Monitoring" },
      ],
      aboutCompany: [
        "PT Berliando Mitra Abadi operates in Denpasar, Bali, with structured requirements for operational transaction recording as well as administrative and financial management.",
        "Through MyERP Plus, transaction recording and financial reporting are centralized for cleaner oversight.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors stock balances and item movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages sales transactions, delivery, billing, and receivables.",
          href: "/modul/penjualan",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-bumi-perkasa-lancar": {
      slug: "pt-bumi-perkasa-lancar",
      caseStudySlugs: ["mesin"],
      shortLocation: "Semarang City, Central Java",
      companyName: "PT Bumi Perkasa Lancar",
      shortName: "Bumi Perkasa Lancar",
      industry: "Bicycle Manufacturing",
      location:
        "Jl. Terboyo Industri III No. 2, Terboyo Megah Industrial Estate, Terboyo Wetan, Genuk District, Semarang City, Central Java.",
      logoSrc: "/logos/bumi_perkasa_lancar.png",
      headline:
        "PT Bumi Perkasa Lancar Unifies Assembly, Inventory & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Production, Inventory & Accounting" },
        { value: "Real-Time", label: "Component & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT Bumi Perkasa Lancar is a manufacturing company in the Terboyo industrial area of Semarang specializing in bicycle assembly with orderly component, assembly schedule, and bookkeeping needs.",
        "Through MyERP Plus, material movement records, assembly processes, and financial reporting are centralized to support operational accuracy and reporting.",
      ],
      usedModules: [
        {
          title: "Manufacturing & Production",
          description:
            "Supports BOM management, assembly schedules, component usage, and production output recording.",
          href: "/modul/manufaktur",
        },
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors component, spare part, and finished bicycle stock balances in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Manages component procurement, goods receiving, and accounts payable recording.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Delivers automated journals, general ledger, tax/bookkeeping, and centralized financial reports.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-cahaya-mitra-perkasa": {
      slug: "pt-cahaya-mitra-perkasa",
      caseStudySlugs: ["general-dist", "jasa"],
      shortLocation: "Tanah Bumbu Regency, South Kalimantan",
      companyName: "PT Cahaya Mitra Perkasa",
      shortName: "Cahaya Mitra Perkasa",
      industry: "Spare Parts Distributor & Automotive Workshop",
      location:
        "Jl. Kodeco, RT 003, Gunung Antasari Village, Tanah Bumbu Regency (Batulicin), South Kalimantan.",
      logoSrc: "/logos/cahaya_mitra_perkasa.jpg",
      headline:
        "PT Cahaya Mitra Perkasa Unifies Projects, Material Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Materials, Projects & Finance" },
        { value: "Real-Time", label: "Stock & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT Cahaya Mitra Perkasa operates in construction and contracting based in Tanah Bumbu Regency (Batulicin area), South Kalimantan, handling building and civil infrastructure works.",
        "Through MyERP Plus, material procurement, project stock consumption, and administrative and financial reporting are managed centrally and structurally.",
      ],
      usedModules: [
        {
          title: "Purchasing & Supply Chain",
          description:
            "Manages requests, purchase orders for materials/equipment, goods receiving, and supplier payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors material and spare part stock balances as well as transfers across warehouses and project sites in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-enshu-indonesia": {
      slug: "pt-enshu-indonesia",
      caseStudySlugs: ["mesin"],
      shortLocation: "Bekasi Regency, West Java",
      companyName: "PT. Enshu Indonesia",
      shortName: "Enshu Indonesia",
      industry: "Production Machinery Manufacturing",
      location:
        "Ruko Festive Garden Grand Wisata Block AA16 No.1, Lambangsari, South Tambun, Bekasi, West Java 17510.",
      logoSrc: "/logos/enshu_indonesia.png",
      headline:
        "PT. Enshu Indonesia Unifies Spare Parts Stock, Sales & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Stock, Sales & Finance" },
        { value: "Real-Time", label: "Spare Parts & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT. Enshu Indonesia has operated since 2009 in machinery and spare parts sales and service—including machine tool equipment and supporting components—with an office in Grand Wisata, South Tambun, Bekasi.",
        "Through MyERP Plus, spare parts inventory, sales and service transactions, and financial accounting are managed centrally for orderly operations.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors machinery, spare parts stock balances, and item movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages quotations, sales orders, deliveries, invoicing, and receivables.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles unit and spare parts procurement, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Delivers automated journals, general ledger, cash/bank, and centralized financial reports.",
          href: "/modul/finansial",
        },
      ],
    },
    "kap-hari-purnomo-jaswadi": {
      slug: "kap-hari-purnomo-jaswadi",
      caseStudySlugs: ["jasa"],
      shortLocation: "Perum Griya Shanta H-416, Malang City",
      companyName: "KAP Hari Purnomo & Jaswadi",
      shortName: "KAP HJA Malang",
      industry: "Audit, Assurance & Accounting Consulting Services",
      location:
        "Perum Griya Shanta H-416, Malang City 65142, East Java, Indonesia.",
      logoSrc: "/logos/kap_hja.jpg",
      headline:
        "KAP Hari Purnomo & Jaswadi Aligns Accounting Records & Financial Reporting with MyERP Plus",
      highlights: [
        { value: "Structured", label: "Accounting Records & Reporting" },
        { value: "Real-Time", label: "Data Access & Financial Recaps" },
      ],
      aboutCompany: [
        "KAP Hari Purnomo & Jaswadi (known as KAP HJA Malang) is a public accounting partnership in Malang City, East Java, providing audit and review assurance, related services, and consulting in accounting, taxation, accounting information systems, and training.",
        "With MyERP Plus, financial data and operational administration are monitored centrally to support orderly documentation and accurate reporting.",
      ],
      usedModules: [
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors stock balances and inventory movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Manages goods/service procurement, receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages sales transactions, billing, and receivable monitoring.",
          href: "/modul/penjualan",
        },
      ],
    },
    "pt-gloper-prima-mandiri": {
      slug: "pt-gloper-prima-mandiri",
      caseStudySlugs: ["general-dist", "alkes"],
      shortLocation: "Parit Tokaya, West Kalimantan",
      companyName: "PT. Gloper Prima Mandiri",
      shortName: "Gloper Prima Mandiri",
      industry: "Medical & Laboratory Equipment Distributor",
      location:
        "Jl. Purnama Agung VII No. A32, Parit Tokaya, South Pontianak, West Kalimantan (operational network in Pontianak, Banjarmasin, Samarinda, and Makassar).",
      logoSrc: "/logos/gloper_prima_mandiri.jpg",
      headline:
        "PT. Gloper Prima Mandiri Unifies Medical Stock, Distribution & Finance with MyERP Plus",
      highlights: [
        {
          value: "Multi-City",
          label: "Pontianak, Banjarmasin, Samarinda & Makassar",
        },
        {
          value: "Integrated",
          label: "Medical Stock, Distribution & Finance",
        },
      ],
      aboutCompany: [
        "PT. Gloper Prima Mandiri distributes medical equipment, laboratory instruments, and medical supplies for personal and hospital use across cities in Indonesia, including Pontianak, Banjarmasin, Samarinda, and Makassar.",
        "Through MyERP Plus, medical and laboratory inventory, inter-branch distribution, and financial accounting are managed centrally for organized operations.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors medical equipment, laboratory instruments, medical supplies, and inter-branch transfers in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages sales orders, deliveries to customers and hospitals, billing, and receivables.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Manages medical and laboratory supply procurement, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial reports.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-high-ace-industries": {
      slug: "pt-high-ace-industries",
      caseStudySlugs: ["logam", "mesin"],
      shortLocation: "Serang, West Java",
      companyName: "PT. High Ace Industries",
      shortName: "High Ace Industries",
      industry: "Kitchen & Household Appliance Manufacturing",
      location:
        "Newton Techno Park Industrial Estate, Jl. Jati 5 Block J4 No. 1A, Serang, West Cikarang, Bekasi Regency, West Java 17550.",
      logoSrc: "/logos/high_ace.png",
      headline:
        "PT. High Ace Industries Integrates Production, Inventory & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Production, Stock & Finance" },
        { value: "Real-Time", label: "Raw Material & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT. High Ace Industries has operated since 2015 in kitchen and household appliance manufacturing—including low- and high-pressure LPG cylinder regulators—at Newton Techno Park Industrial Estate, West Cikarang, Bekasi Regency.",
        "Through MyERP Plus, material procurement, component and finished goods stock, sales distribution, and accounting are centralized for orderly plant operations.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors raw materials, production components, finished goods, and warehouse movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages quotations, sales orders, product deliveries, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles factory material and component procurement, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial reports.",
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
      industry: "Heavy Equipment Components & Spare Parts Manufacturing",
      location:
        "Jl. Industri Raya II Block E2, Pasir Jaya, Jatiuwung District, Tangerang City, Banten 15135.",
      logoSrc: "/logos/nusantara_andalan_indo.jpg",
      headline:
        "PT. Nusantara Andalan Indo Kencana Integrates Heavy Equipment Parts Production, Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Production, Stock & Finance" },
        { value: "Real-Time", label: "Steel Material & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT. Nusantara Andalan Indo Kencana manufactures iron and steel products specializing in heavy equipment components and spare parts—including excavator, bulldozer, and wheel loader buckets from steel shafts and iron plates—in Jatiuwung, Tangerang City.",
        "Through MyERP Plus, steel raw material procurement, component and finished goods inventory, sales and distribution, and accounting are centralized for orderly factory operations.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors steel shaft, iron plate, spare parts, finished goods stock balances, and warehouse movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages quotations, sales orders, customer deliveries, invoicing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Manages steel and production component procurement, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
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
      industry: "Industrial Gas Distribution & Gas System Equipment",
      location:
        "Jl. Raya Narogong KM. 12.5 Pangkalan IV, Cikiwul, Bantargebang, Bekasi City, West Java 17152.",
      logoSrc: "/logos/ono_kreasi_gasindo.jpg",
      headline:
        "PT. Ono Kreasi Gasindo Unifies Gas Cylinder & Equipment Stock, Sales & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Stock, Distribution & Finance" },
        { value: "Real-Time", label: "Gas Cylinder & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT. Ono Kreasi Gasindo supplies industrial gases and supporting gas installation equipment and components—including regulators, valves, welding gear, and gas cylinders—in Bantargebang, Bekasi City.",
        "Through MyERP Plus, cylinder and equipment stock, procurement, industrial customer sales and deliveries, and accounting are centralized for clear oversight.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors gas cylinders, installation equipment, spare parts, and inbound/outbound warehouse movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages quotations, sales orders, industrial delivery schedules, invoicing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles gas, cylinder, and equipment component procurement, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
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
      industry: "IT Solutions, Digital Devices & Multimedia Services",
      location:
        "Jl. Sei Kecil RT 10 RW 03, Simpang Empat, Batulicin, Tanah Bumbu, South Kalimantan.",
      logoSrc: "/logos/ono-tech.jpg",
      headline:
        "PT. Ono Teknologi Indonesia Unifies IT Device Stock, Service Workflows & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Stock, Sales & Finance" },
        { value: "Real-Time", label: "IT Device & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT. Ono Teknologi Indonesia has operated since 2021 providing IT solutions, digital supplies, and advertising and multimedia services—covering computer sales and service, network and CCTV installation, software development, and digital printing—in Batulicin, Tanah Bumbu, South Kalimantan.",
        "Through MyERP Plus, device and accessory stock, product and service sales, procurement, and accounting are managed centrally.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors computers, printers, ink, digital accessories, and item movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages quotations, sales orders for products or IT service projects, deliveries, billing, and receivables.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Manages IT device, spare part, and multimedia supply procurement, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-o-well-indonesia": {
      slug: "pt-o-well-indonesia",
      caseStudySlugs: ["general-dist", "bangunan"],
      shortLocation: "Central Cikarang, Bekasi",
      companyName: "PT. O Well Indonesia",
      shortName: "O Well Indonesia",
      industry: "Paint, Chemicals, Painting Equipment & LED Trading",
      location:
        "Japanese SME'S Center, Jl. Kenari Raya Block G6-01 Kav. 17A, Delta Silicon VI, Jayamukti Village, Central Cikarang District, Bekasi Regency, West Java 17530.",
      logoSrc: "/logos/owell.png",
      headline:
        "PT. O Well Indonesia Unifies Paint, Chemical Stock, Sales & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Stock, Sales & Finance" },
        { value: "Real-Time", label: "Inventory & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT. O Well Indonesia has operated since October 8, 2012 trading paint products, chemicals, painting equipment, and LED lamps from Delta Silicon VI, Central Cikarang, Bekasi Regency.",
        "Through MyERP Plus, paint, chemical, and supporting equipment inventory, sales and distribution, procurement, and accounting are managed centrally.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors paint products, chemicals, painting equipment, LED lamps, and warehouse movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages quotations, sales orders, customer deliveries, invoicing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles paint, chemical, and industrial supply procurement, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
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
      industry: "Spice & Food Ingredient Manufacturer and Supplier",
      location:
        "Sinar Gedangan Warehousing Block C8–C9, Gedangan District, Sidoarjo Regency, East Java 61254.",
      logoSrc: "/logos/supa_surya.jpg",
      headline:
        "PT. Supa Surya Niaga Integrates Spice Processing, Inventory & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Production, Stock & Finance" },
        { value: "Real-Time", label: "Spice & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT. Supa Surya Niaga has operated since 1999 as an FSSC 22000-certified B2B food ingredient manufacturer and supplier focused on cleaning, drying, milling, and packaging spices and cashews—such as cinnamon, nutmeg, ginger, cloves, and pepper—in Gedangan, Sidoarjo, East Java.",
        "Through MyERP Plus, raw and finished goods inventory, B2B order fulfillment for food industries and exports, raw material procurement, and accounting are managed centrally.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors spice and cashew raw materials, semi-finished and finished products, and warehouse movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages B2B quotations, bulk and export sales orders, deliveries, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles procurement of spices, cashews, and packaging, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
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
      industry: "Tobacco Product Manufacturing (Cigarettes)",
      location:
        "Jl. Raya Krebet Senggrong, Bululawang District, Malang Regency, East Java 65171.",
      logoSrc: "/logos/putra_bintang_timur.png",
      headline:
        "PR. UD. Putra Bintang Timur Integrates Cigarette Production, Tobacco Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Production, Stock & Finance" },
        { value: "Real-Time", label: "Raw Material & Journal Monitoring" },
      ],
      aboutCompany: [
        "PR. UD. Putra Bintang Timur is a tobacco product manufacturer producing kretek cigarettes in Bululawang, Malang Regency, East Java.",
        "Through MyERP Plus, procurement of tobacco, cloves, and packaging, finished goods inventory, sales distribution, and accounting are managed centrally for orderly plant operations.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors tobacco, cloves, casing/sauce, packaging, finished goods stock balances, and warehouse movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages sales orders, product deliveries to distributors and agents, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles procurement of tobacco, cloves, and other production materials, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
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
      industry: "Industrial Plastic Products Manufacturer & Distributor",
      location: "Jakarta & Tangerang Industrial Areas, Banten.",
      logoSrc: "/logos/putra_cananda_mandiri.jpg",
      headline:
        "PT. Putra Cananda Mandiri Integrates Plastic Product Manufacturing & Distribution, Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Production, Stock & Finance" },
        { value: "Real-Time", label: "Plastic Product & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT. Putra Cananda Mandiri has operated since 2018 as a manufacturer and distributor of plastic products (also known under the Indopesona brand), producing and wholesaling plastic tarpaulins, sacks, netting, raffia rope, and industrial plastic supplies across Jakarta and Tangerang, Banten.",
        "Through MyERP Plus, plastic raw material procurement, warehouse finished goods stock, wholesale sales and distribution, and accounting are centralized for smooth operations.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors plastic raw materials, tarpaulins, sacks, netting, raffia rope, and warehouse movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages quotations, wholesale sales orders, deliveries to partners and customers, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles procurement of plastic raw materials and supporting supplies, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-satwa-medika-utama": {
      slug: "pt-satwa-medika-utama",
      caseStudySlugs: ["farmasi", "general-dist"],
      shortLocation: "Bogor, West Java",
      companyName: "PT Satwa Medika Utama",
      shortName: "Satwa Medika Utama",
      industry: "Veterinary Pharmaceuticals Manufacturer & Distributor",
      location: "Bogor & West Java.",
      logoSrc: "/logos/satwa_medika_utama.jpg",
      headline:
        "PT Satwa Medika Utama Integrates Veterinary Medicine Production & Distribution, Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Production, Stock & Finance" },
        { value: "Real-Time", label: "Veterinary Product & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT Satwa Medika Utama (also known under the SADITA brand) operates in animal health and veterinary pharmaceuticals, manufacturing and distributing veterinary products—such as premixes, multivitamins, probiotics, and livestock medicines—for poultry, ruminants, and aquaculture.",
        "Through MyERP Plus, raw material and packaging management, finished goods warehouse stock control, distribution and sales to partners and farmers, and accounting are managed centrally.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors raw materials, veterinary medicines, vitamins, and warehouse movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages sales orders, veterinary product deliveries to customers and distribution partners, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles procurement of raw materials and quality-compliant production needs, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-sehati-bangunan-abadi": {
      slug: "pt-sehati-bangunan-abadi",
      caseStudySlugs: ["general-dist"],
      shortLocation: "South Tangerang, Banten",
      companyName: "PT Sehati Bangunan Abadi",
      shortName: "Sehati Bangunan Abadi",
      industry: "Modern Building Materials Retail & Supermarket",
      location: "Pondok Aren, South Tangerang, Banten.",
      logoSrc: "/logos/sehati_bangun_abadi.jpg",
      headline:
        "PT Sehati Bangunan Abadi Integrates Building Materials Retail, Warehouse Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Retail, Warehouse Stock & Finance" },
        { value: "Real-Time", label: "Building Material & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT Sehati Bangunan Abadi (operating as Supermarket Bangunan Abadi) is a one-stop modern building materials retailer in Pondok Aren, South Tangerang, Banten. Originating as a traditional building store (Toko Bangunan Abadi) in West Jakarta in 1989, it transitioned into a modern building materials retail store in January 2018.",
        "Through MyERP Plus, multi-supplier procurement, store and warehouse stock management, retail and project sales, and accounting are managed centrally for faster control.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors thousands of building material SKUs, stock transfers between warehouse and outlet areas, and real-time availability.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages retail and project sales transactions, material deliveries to customers, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles building material procurement from multiple suppliers, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-semeru-teknik": {
      slug: "pt-semeru-teknik",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Surabaya, East Java",
      companyName: "PT. Semeru Teknik",
      shortName: "Semeru Teknik",
      industry: "Diesel Engines, Pumps & Industrial Spare Parts Distributor",
      location: "Surabaya, East Java & Branches Across Indonesia.",
      logoSrc: "/logos/semeru_teknik.png",
      headline:
        "PT. Semeru Teknik Integrates Machinery & Industrial Spare Parts Distribution, Warehouse Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Distribution, Stock & Finance" },
        {
          value: "Real-Time",
          label: "Machinery, Spare Parts & Journal Monitoring",
        },
      ],
      aboutCompany: [
        "PT. Semeru Teknik has operated since 1979 in Surabaya, East Java, distributing diesel engines, pumps, and technical spare parts and equipment for maritime, agriculture, industrial, mining, and forestry sectors, including as authorized distributor/sole agent for brands such as JIANGDONG, SHANHAI, SPECTEK, YMD, and YUCHAI.",
        "Through MyERP Plus, machinery and spare parts procurement, warehouse and branch stock control, order processing and customer delivery, and accounting are centralized for accuracy.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors diesel engines, pumps, industrial spare parts, and warehouse and branch stock transfers in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages quotations, machinery and spare parts sales orders, deliveries across sectors, invoicing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles machinery and spare parts procurement from principals or suppliers, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-truewear-asa-link": {
      slug: "pt-truewear-asa-link",
      caseStudySlugs: ["fashion", "retail-pos"],
      shortLocation: "South Jakarta & Tangerang, Banten",
      companyName: "PT Truewear Asa Link",
      shortName: "Truewear Asa Link",
      industry: "Modest Fashion & Muslim Apparel Manufacturing and Retail",
      location: "South Jakarta & Tangerang, Banten.",
      logoSrc: "/logos/truewear_asa.jpg",
      headline:
        "PT Truewear Asa Link Integrates Modest Fashion Production & Retail, Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Production, Stock & Finance" },
        { value: "Real-Time", label: "Apparel Collection & Journal Monitoring" },
      ],
      aboutCompany: [
        "PT Truewear Asa Link operates in modest fashion and Muslim apparel, overseeing brands such as L.tru—established in 2016 as ready-to-wear Muslimah fashion and expanding into prayer wear and daily apparel—across online and offline channels in South Jakarta and Tangerang, Banten.",
        "Through MyERP Plus, raw material procurement and collection production, multi-variant stock and store/warehouse transfers, sales transactions, and accounting are managed centrally.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors textile raw materials, finished products by model/size/color, and warehouse and store stock transfers in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages online and retail/partner sales orders, product deliveries, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles procurement of raw materials, production components, and supporting supplies, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-yonasindo-intra-pratama": {
      slug: "pt-yonasindo-intra-pratama",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Tangerang City, Banten",
      companyName: "PT Yonasindo Intra Pratama",
      shortName: "Yonasindo Intra Pratama",
      industry: "Vocational Training Institution (LPK) & Workforce Placement",
      location: "Tangerang City, Banten.",
      logoSrc: "/logos/yonasindo_intra_pratama.png",
      headline:
        "PT Yonasindo Intra Pratama Integrates Training & Workforce Placement Operations, Administration & Finance with MyERP Plus",
      highlights: [
        {
          value: "Integrated",
          label: "Operations, Administration & Finance",
        },
        {
          value: "Real-Time",
          label: "Program, Billing & Journal Monitoring",
        },
      ],
      aboutCompany: [
        "PT Yonasindo Intra Pratama (also known as LPK Yonasindo Intra Pratama) operates in vocational training, workforce placement, and overseas internship programs—primarily to Japan under schemes such as Ginou Jisshu and Tokutei Ginou—centered in Tangerang City, Banten.",
        "Through MyERP Plus, trainee and training program administration, supply and operational procurement, payment and receivable tracking, and financial reporting are centralized for orderly governance.",
      ],
      usedModules: [
        {
          title: "Sales & Billing",
          description:
            "Manages program administration records, service/training fee invoicing, payment receipts, and receivable control in a structured manner.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles procurement of learning modules, uniforms, training supplies, and office and dormitory operational needs along with accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors availability of training supplies, uniforms, and operational assets in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank movements, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-sembilan-mitra-abadi": {
      slug: "pt-sembilan-mitra-abadi",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Surabaya, East Java",
      companyName: "PT Sembilan Mitra Abadi",
      shortName: "Sembilan Mitra Abadi",
      industry: "Medical Devices Distributor (Alkes)",
      location: "Surabaya, East Java.",
      logoSrc: "/logos/mitra_sembilan_abadi.jpeg",
      headline:
        "PT Sembilan Mitra Abadi Integrates Medical Devices Distribution, Warehouse Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Distribution, Stock & Finance" },
        {
          value: "Real-Time",
          label: "Medical Devices, Receivables & Journal Monitoring",
        },
      ],
      aboutCompany: [
        "PT Sembilan Mitra Abadi is a distributor based in Surabaya, East Java, focused on supplying and selling medical devices and medical equipment to customers and related facilities.",
        "Through MyERP Plus, product procurement, warehouse stock management, field sales and distribution order fulfillment, and accounting are centralized for clear oversight.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors medical devices, medical equipment stock balances, and Surabaya warehouse stock movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages field sales orders, medical device deliveries to customers, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles procurement of medical devices and merchandise from suppliers, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-mega-bintang-santoso": {
      slug: "pt-mega-bintang-santoso",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Banjar Regency, South Kalimantan",
      companyName: "PT Mega Bintang Santoso",
      shortName: "Mega Bintang Santoso",
      industry:
        "General Distributor of Spare Parts, Technical Tools & Installation Services",
      location: "Banjar Regency / Banjarmasin Area, South Kalimantan.",
      logoSrc: "/logos/MBS.jpeg",
      headline:
        "PT Mega Bintang Santoso Integrates Spare Parts Distribution & System Installation, Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Distribution, Installation & Finance" },
        {
          value: "Real-Time",
          label: "Technical Stock & Journal Monitoring",
        },
      ],
      aboutCompany: [
        "PT Mega Bintang Santoso, established in 2023, operates as a general supplier in Banjar Regency / Banjarmasin, South Kalimantan, distributing spare parts and technical tools—such as bearings and multi-brand tools—alongside Autolube System and Fire Suppression System installations.",
        "Through MyERP Plus, technical goods and installation component procurement, warehouse stock management, order fulfillment, delivery and billing, and accounting are centralized for orderly operations.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors bearings, technical tools, installation materials, and warehouse movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages quotations, sales orders for spare parts, tools, or installation packages, deliveries, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles procurement of technical goods and system components from suppliers or principals, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-sinar-bintang-mulia": {
      slug: "pt-sinar-bintang-mulia",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Tanah Bumbu Regency, South Kalimantan",
      companyName: "PT Sinar Bintang Mulia",
      shortName: "Sinar Bintang Mulia",
      industry:
        "General Distributor of Spare Parts, Equipment & Irrigation Pumps",
      location: "Batulicin, Tanah Bumbu Regency, South Kalimantan.",
      logoSrc: "/logos/SBM.png",
      headline:
        "PT Sinar Bintang Mulia Integrates Spare Parts & Equipment Distribution, Warehouse Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Distribution, Stock & Finance" },
        {
          value: "Real-Time",
          label: "Spare Parts & Journal Monitoring",
        },
      ],
      aboutCompany: [
        "PT Sinar Bintang Mulia, founded in 2008 and headquartered in Batulicin, Tanah Bumbu Regency, South Kalimantan, focuses on supplying spare parts and equipment—including for mining and motor vehicles—as well as TKDN-certified irrigation pumps under the SIBI brand and related construction support.",
        "Through MyERP Plus, spare parts and equipment procurement, warehouse stock management, customer order fulfillment and delivery, and accounting are centralized for accurate oversight.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors spare parts, mining and vehicle equipment, irrigation pumps, and warehouse movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages quotations, spare parts and equipment sales orders, customer deliveries, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles procurement of spare parts, equipment units, and supporting materials from suppliers or principals, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-pamitra-jaya-konstruksi": {
      slug: "pt-pamitra-jaya-konstruksi",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Jakarta & Sidoarjo, East Java",
      companyName: "PT Pamitra Jaya Konstruksi",
      shortName: "Pamitra Jaya Konstruksi",
      industry: "Energy, Oil & Gas EPCC Contractor",
      location: "Jakarta & Sidoarjo / Surabaya Operations, East Java.",
      logoSrc: "/logos/Pamitra.jpg",
      headline:
        "PT Pamitra Jaya Konstruksi Integrates Oil & Gas EPCC Projects, Material Procurement, Stock & Finance with MyERP Plus",
      highlights: [
        {
          value: "Integrated",
          label: "EPCC Projects, Procurement & Finance",
        },
        {
          value: "Real-Time",
          label: "Project Material & Journal Monitoring",
        },
      ],
      aboutCompany: [
        "PT Pamitra Jaya Konstruksi (operating as PAMITRA EPC Oil and Gas) is an engineering, procurement, construction, and commissioning (EPCC) contractor focused on energy, oil, and gas. Founded in 2011 in Sidoarjo/Surabaya, East Java, and now headquartered in Jakarta, it executes jetty, storage tank, piping, mechanical, electrical, instrumentation, civil, and industrial equipment fabrication projects.",
        "Through MyERP Plus, project material and equipment procurement, warehouse and project-site stock management, contract progress billing, and financial reporting are centralized for accurate project cost control.",
      ],
      usedModules: [
        {
          title: "Purchasing & Supply Chain",
          description:
            "Manages procurement of construction materials, pipes, mechanical-electrical components, and project subcontractor services along with accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors project materials, working equipment, and stock transfers across warehouses and project sites in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Project Billing",
          description:
            "Manages EPCC work contracts, milestone/progress-based billing, payment receipts, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, project cash flow, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "cv-gunung-satria-abadi": {
      slug: "cv-gunung-satria-abadi",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Banjarmasin City, South Kalimantan",
      companyName: "CV. Gunung Satria Abadi",
      shortName: "Gunung Satria Abadi",
      industry: "Tea Product Manufacturing & Packaging",
      location: "Central Banjarmasin, Banjarmasin City, South Kalimantan.",
      logoSrc: "/logos/gunung_satria.jpg",
      headline:
        "CV. Gunung Satria Abadi Integrates Gunung Satria Tea Production & Distribution, Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Production, Stock & Finance" },
        { value: "Real-Time", label: "Tea Product & Journal Monitoring" },
      ],
      aboutCompany: [
        "CV. Gunung Satria Abadi is a tea producer and packager from Banjarmasin City, South Kalimantan, under the Teh Gunung Satria brand, producing variants such as tea bags, BOP tea, and jasmine-scented black tea powder for South Kalimantan and marketplace channels.",
        "Through MyERP Plus, procurement of tea leaves, jasmine flavor, and packaging, finished goods warehouse stock, order fulfillment and distribution to partners or customers, and accounting are centralized.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors tea raw materials, packaging materials, finished Teh Gunung Satria products, and warehouse movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages sales orders for agents, partners, or marketplace channels, tea product deliveries, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles procurement of tea leaves, packaging, and production needs from suppliers, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-multi-karya-cipta-manunggal": {
      slug: "pt-multi-karya-cipta-manunggal",
      caseStudySlugs: ["fashion", "general-dist"],
      shortLocation: "Pekalongan City, Central Java",
      companyName: "PT Multi Karya Cipta Manunggal",
      shortName: "Multi Karya Cipta Manunggal",
      industry: "Textile Manufacturing",
      location: "East Pekalongan, Pekalongan City, Central Java.",
      logoSrc: "/logos/MKCM1.png",
      headline:
        "PT Multi Karya Cipta Manunggal Integrates Textile Manufacturing, Stock & Finance with MyERP Plus",
      highlights: [
        {
          value: "Integrated",
          label: "Textile Production, Stock & Finance",
        },
        {
          value: "Real-Time",
          label: "Materials, Fabric & Journal Monitoring",
        },
      ],
      aboutCompany: [
        "PT Multi Karya Cipta Manunggal (PT MKCM) is a textile manufacturing company operating in East Pekalongan, Pekalongan City, Central Java, supported by plant operations alongside administration, marketing, and quality control (QC).",
        "Through MyERP Plus, textile raw material and production procurement, stock and movement control across warehouse and production areas, order processing and delivery, and accounting are managed centrally.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors textile raw materials, supporting materials, finished products, and warehouse and production movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages textile sales orders, deliveries to customers or partners, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles procurement of textile raw materials, production supplies, and factory needs from suppliers, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
    "pt-prima-harmoni-industri": {
      slug: "pt-prima-harmoni-industri",
      caseStudySlugs: ["general-dist"],
      shortLocation: "Tangerang City, Banten",
      companyName: "PT Prima Harmoni Industri",
      shortName: "Prima Harmoni Industri",
      industry: "Copper & Industrial Products Manufacturing",
      location: "Batuceper, Tangerang City, Banten.",
      logoSrc: "/logos/PHI.png",
      headline:
        "PT Prima Harmoni Industri Integrates Copper Manufacturing, Stock & Finance with MyERP Plus",
      highlights: [
        { value: "Integrated", label: "Production, Stock & Finance" },
        {
          value: "Real-Time",
          label: "Copper Material & Journal Monitoring",
        },
      ],
      aboutCompany: [
        "PT Prima Harmoni Industri operates in Batuceper, Tangerang City, Banten, focusing on copper manufacturing as well as related supply chain and industrial operations.",
        "Through MyERP Plus, raw material and component procurement, stock and movement control across warehouse and production areas, order processing and customer delivery, and accounting are centralized for orderly operations.",
      ],
      usedModules: [
        {
          title: "Inventory & Warehouse",
          description:
            "Monitors copper raw materials, supporting materials, finished products, and warehouse stock movements in real time.",
          href: "/modul/inventaris",
        },
        {
          title: "Purchasing & Supply Chain",
          description:
            "Handles procurement of copper raw materials, production supplies, and factory needs from suppliers, goods receiving, and accounts payable control.",
          href: "/modul/pembelian",
        },
        {
          title: "Sales & Distribution",
          description:
            "Manages copper product sales orders, deliveries to industrial customers, billing, and receivable control.",
          href: "/modul/penjualan",
        },
        {
          title: "Financial & Accounting",
          description:
            "Provides automated journals, general ledger, cash/bank, and centralized financial statements.",
          href: "/modul/finansial",
        },
      ],
    },
  },
};