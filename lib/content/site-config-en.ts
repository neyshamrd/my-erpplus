import { clientProfiles, trustClients } from "./client-profiles";
import { ARTIKEL_DATA, ARTIKEL_CATEGORIES } from "./artikel";
import { clientProfilesEn } from "./client-profiles-en";
void clientProfiles;
void trustClients;
void ARTIKEL_DATA;
void ARTIKEL_CATEGORIES;

export const siteConfigEn = {
  nav: {
    logo: {
      text: "MYERP",
      tag: "+",
    },
    mainNav: [
      {
        title: "ERP Modules",
        href: "/#modul",
        items: [
          {
            title: "1. Finance & Accounting",
            description:
              "Automated General Ledger, Real-Time Financial Reports & Tax.",
            href: "/modul/finansial",
            iconName: "Calculator",
            color: "emerald",
          },
          {
            title: "2. Manufacturing & Production",
            description: "Routing, Multi-level BOM & Automated Actual COGS.",
            href: "/modul/manufaktur",
            iconName: "Factory",
            color: "indigo",
          },
          {
            title: "3. Purchasing & Supply Chain",
            description: "PR, PO, GRN, PI flows linked to inventory & payables.",
            href: "/modul/pembelian",
            iconName: "ShoppingCart",
            color: "amber",
          },
          {
            title: "4. Sales & Distribution",
            description: "SQ, SO, DO, SI flows linked to stock & receivables.",
            href: "/modul/penjualan",
            iconName: "Truck",
            color: "cyan",
          },
          {
            title: "5. Inventory & Warehouse",
            description: "Multi-warehouse, Lot/Batch tracking & Stock Opname.",
            href: "/modul/inventaris",
            iconName: "Package",
            color: "purple",
          },
          {
            title: "6. Fixed Asset Management",
            description: "Asset Register, depreciation schedules & valuation.",
            href: "/modul/aset",
            iconName: "Building2",
            color: "purple",
          },
        ],
      },
      {
        title: "Industry Solutions",
        href: "/#industri",
        items: [
          {
            title: "1. Manufacturing",
            description: "Shop-floor control, Multi-Level BOM & Actual COGS.",
            href: "/solusi/manufaktur",
            iconName: "Factory",
            color: "purple",
          },
          {
            title: "2. Distribution & Trading",
            description:
              "Multi-warehouse transfers, Delivery Orders & Receivables.",
            href: "/solusi/distribusi",
            iconName: "Truck",
            color: "emerald",
          },
          {
            title: "3. Professional Services",
            description: "AP/AR Aging, Profit & Loss & Segregated General Ledger.",
            href: "/solusi/jasa",
            iconName: "Briefcase",
            color: "cyan",
          },
        ],
      },
      {
        title: "Resources",
        href: "/dokumen",
        items: [
          {
            title: "Documentation",
            href: "/dokumen",
            iconName: "Download",
            color: "emerald",
            description: "Video tutorials & ERP flowcharts.",
          },
          {
            title: "Guides & Articles",
            href: "/panduan",
            iconName: "BookOpen",
            color: "amber",
            description: "Operational tips & ERP insights.",
          },
          {
            title: "FAQ & Help Center",
            href: "/faq",
            iconName: "HelpCircle",
            color: "cyan",
            description: "Common system usage Q&A.",
          },
          {
            title: "Customer Directory",
            href: "/pelanggan/",
            iconName: "Users",
            color: "blue",
            description: "Meet companies already running on MyERP Plus.",
          },
          {
            title: "Case Studies",
            href: "/studi-kasus/logam",
            activePrefix: "/studi-kasus/",
            iconName: "FileText",
            color: "orange",
            description:
              "Implementations across 11 industries.",
          },
          {
            title: "About MyERP Plus",
            href: "/tentang-myerpplus",
            iconName: "Building2",
            color: "teal",
            description: "Profile, vision & team support.",
          },
          {
            title: "Why MyERP Plus",
            href: "/mengapa-myerpplus",
            iconName: "Lightbulb",
              color: "amber",
              description: "Benefits for business operations.",
          },
          {
            title: "Contact Us",
            href: "/hubungi-kami",
            iconName: "Phone",
            color: "blue",
            description: "Team contact & office location.",
          },
        ],
      },
      {
        title: "Pricing",
        href: "/harga",
      },
    ],
    ctaButton: {
      text: "Free Trial",
      href: "/demo",
    },
  },
  hero: {
    badge: "Single Source of Truth for Enterprise Operations",
    titleLine1: "Complete Control Over",
    tittleLine2: "",
    titleHighlight: "Your Entire Business Chain",
    titleLine3: "in One ERP Screen",
    description:
      "Unify manufacturing, multi location inventory, procurement cycles, and real time general ledger accounting in one integrated architecture without manual reconciliation.",
    form: {
      title: "Get a Free Workflow Assessment & Live System Demo",
      placeholder: "Enter your corporate email...",
      buttonText: "Schedule",
      checks: ["Secure & Validated Data Migration", "On-Site Consultants"],
    },
  },
  trust: {
    title: "Trusted by 35+ Enterprises Across Indonesia",
    clients: trustClients,
  },
  clientProfiles: {
    ...clientProfilesEn,
    backLabel: "Back to Customer Directory",
    modulesSectionTitle: "MyERP Modules Used",
    profileSectionTitle: "About Company",
    ctaTitle: "Want to Implement a Similar Workflow in Your Company?",
    ctaText:
      "Discuss your module requirements and business processes with the PT You profit Indonesia team.",
    ctaButton: "Schedule Live Demo",
  },
  pelangganList: {
    metaTitle: "Customer Directory",
    metaDescription:
      "Directory of companies across industries running MyERP Plus for production, warehouse, sales, and finance.",
    title: "MyERP Plus Customer Directory",
    description:
      "Meet companies across diverse industries that trust MyERP Plus to power their production, warehouse, sales, and financial operations.",
    detailBasePath: "/pelanggan",
    searchPlaceholder:
      "Search customer or industry (e.g., Manufacturing, Clinic)...",
    searchAriaLabel: "Search customers",
    clearSearchLabel: "Clear search",
    countText: "Showing {shown} of {total} companies",
    filterAriaLabel: "Filter by industry",
    allIndustriesLabel: "All",
    detailButton: "View Details",
    emptyTitle: "No customers found",
    emptyText: "Try a different keyword or select another industry sector.",
    resetButton: "Reset search",
  },
  industry: {
    badge: "Industry Operational Specialization",
    title: "Purpose Built for Real Sector Business Process Complexity",
    introBefore: "Every industry has unique workflows.",
    introBrand: "MyERP Plus",
    introAfter:
      "provides proven process parameters streamlined into 3 core business process pillars.",
    capabilityLabel: "System Capabilities:",
    items: [
      {
        id: "manufaktur",
        accent: "indigo",
        tag: "Fabrication & Production Processes",
        title: "Manufacturing",
        description:
          "Multi-level BOM hierarchies, precise work order routing, raw material control, and automated actual COGS calculation per unit.",
        capabilities: ["Multi-Level BOM", "Routing & Work Center", "Actual COGS Calculation"],
        ctaText: "Explore Manufacturing Flow",
        href: "/solusi/manufaktur",
        image: "/industri/manufaktur.jpg",
      },
      {
        id: "distribusi",
        accent: "cyan",
        tag: "Supply Chain & Wholesale",
        title: "Distribution & Trading",
        description:
          "Inter-branch multi-warehouse management, fast delivery order issuance, and integrated accounts receivable collection tracking.",
        capabilities: ["Multi-Warehouse Transfer", "Automated Delivery Order", "AR Aging Control"],
        ctaText: "Explore Distribution & Trading",
        href: "/solusi/distribusi",
        image: "/industri/distribusi.jpg",
      },
      {
        id: "jasa",
        accent: "emerald",
        tag: "Professional Services",
        title: "Professional Services",
        description:
          "Service billing, AP/AR aging control, and real-time profit & loss and general ledger reporting per service line in one system.",
        capabilities: ["AP/AR Aging", "P&L per Service", "Ledger per Service Line"],
        ctaText: "Explore Services Solution",
        href: "/solusi/jasa",
        image: "/industri/jasa.jpg",
      },
    ],
  },
  modul: {
    badge: "Unified Modular Ecosystem",
    title: "6 Core Foundation Pillars of MyERP Plus",
    subtitle:
      "Every module connects directly to the accounting general ledger and inventory in a single unified database without double entry.",
    ctaText: "Explore Module Details",
    items: [
      {
        id: "finansial",
        accent: "emerald",
        title: "Finance & Accounting",
        description:
          "Automated General Ledger without double entry. Centralized financial statements (P&L, Balance Sheet, Cash Flow) in real time & Indonesian tax compliance.",
        chips: ["Automated General Ledger", "Real-Time Financials", "e-Faktur & e-Bupot"],
        integration: "Connected to Purchasing, Warehouse & Sales",
        href: "/modul/finansial",
      },
      {
        id: "manufaktur",
        accent: "indigo",
        title: "Manufacturing & Production",
        description:
          "Manage production flows from BOM and Work in Progress (WIP) to Finished Goods (FG) with accurate actual COGS calculation.",
        chips: ["Multi-Level BOM", "Work Order & Routing", "Actual Batch COGS"],
        integration: "Connected to Raw Material Stock & Cost Journals",
        href: "/modul/manufaktur",
      },
      {
        id: "pembelian",
        accent: "amber",
        title: "Purchasing & Supply Chain",
        description:
          "Covers Purchase Request (PR), Purchase Order (PO), Goods Receipt Note (GRN), and Purchase Invoice (PI) linked directly to stock and payables.",
        chips: ["PR → PO → GRN → PI", "3-Way Matching", "Tiered Approvals"],
        integration: "Connected to Accounts Payable (AP) & Warehouse GRN",
        href: "/modul/pembelian",
      },
      {
        id: "penjualan",
        accent: "cyan",
        title: "Sales & Distribution",
        description:
          "Sales Quotation (SQ), Sales Order (SO), Delivery Order (DO), and Sales Invoice (SI) flows connected directly to inventory and receivables (AR).",
        chips: ["SQ → SO → DO → SI", "Stock Reservation", "AR Aging"],
        integration: "Connected to Accounts Receivable (AR) & Stock Reservation",
        href: "/modul/penjualan",
      },
      {
        id: "inventaris",
        accent: "blue",
        title: "Inventory & Warehouse",
        description:
          "Multi-warehouse stock tracking, lot/batch management, inter-branch stock transfers, and physical stock opname for physical-to-system sync.",
        chips: ["Multi-Warehouse", "Lot/Batch", "Inter-Warehouse Transfer", "Stock Opname"],
        integration: "Connected to Manufacturing & Procurement (Real-Time Stock)",
        href: "/modul/inventaris",
      },
      {
        id: "aset",
        accent: "purple",
        title: "Fixed Asset Management",
        description:
          "Manage machinery, vehicle, and building registers with automated depreciation schedules and preventive maintenance to preserve asset valuation.",
        chips: ["Asset Register", "Depreciation Schedule", "Scheduled Maintenance"],
        integration: "Connected to Depreciation Journals & Asset Module",
        href: "/modul/aset",
      },
    ],
  },
  workflow: {
    badge: "System Architecture & Governance",
    title: "4 Pillars of Business Process Integrity",
    subtitle:
      "Internal control foundations that safeguard transaction validity from the operational floor to audit-ready financial statements.",
    items: [
      {
        id: "validasi",
        accent: "blue",
        title: "Transaction Validation & Monitoring",
        description:
          "The system automatically validates business processes across linked documents to ensure operational, inventory, and financial data match with zero variance.",
      },
      {
        id: "role",
        accent: "indigo",
        title: "Role Based Access Control",
        description:
          "Granular user permissions by role and responsibility, covering menu access, report visibility, and approval authority matrices.",
      },
      {
        id: "laporan",
        accent: "emerald",
        title: "Audit Ready Financial Statements",
        description:
          "Financial statements are generated automatically from every operational activity with a complete audit trail and local tax compliance.",
      },
      {
        id: "custom",
        accent: "amber",
        title: "Customizable Business Processes",
        description:
          "Workflows, module parameters, and document formats can be flexibly configured to mirror your organization’s unique SOPs and policies.",
      },
    ],
  },
  impact: {
    badge: "Measurable Implementation Impact",
    title: "Tangible Operational Performance Gains",
    items: [
      {
        id: "stok",
        accent: "emerald",
        value: "99.8%",
        label: "Multi Warehouse Stock Accuracy",
      },
      {
        id: "pengadaan",
        accent: "blue",
        value: "-40%",
        label: "Procurement Cycle Reduction",
      },
      {
        id: "tutup-buku",
        accent: "cyan",
        value: "1 Day",
        label: "Month End Financial Closing",
      },
      {
        id: "scrap",
        accent: "amber",
        value: "-35%",
        label: "Production Scrap & Shrinkage Reduction",
      },
      {
        id: "depresiasi",
        accent: "purple",
        value: "100%",
        label: "Automated Fixed Asset Depreciation",
      },
    ],
  },
  cta: {
    badge: "Free Consultation & Assessment",
    title: "Ready to Integrate Your Company’s Operations?",
    description:
      "Unify production, warehouse, and finance in one system eliminate double entry and accelerate business decisions with MyERP Plus.",
    demoText: "30 Day Free Trial",
    flowchartText: "Download ERP Flowchart",
  },
  flowchart: {
    badge: "ERP",
    title: "Enterprise Flowchart   MyERP Plus (5 Integrated Modules)",
    subtitle:
      "Purchasing • Production • Sales & Distribution • Inventory & Warehouse • Finance & Accounting",
    downloadLabel: "Download Full Document",
    downloadHref: "/flowchart-enterprise-myerp-plus.pdf",
    moduleBadge: "MYERP Enterprise Version",
    tablistLabel: "Select flowchart module",
    closeLabel: "Close flowchart modal",
    modules: [
      {
        id: "purchasing",
        tab: "1. Purchasing",
        title: "1. Purchasing (Enterprise Version)",
        subtitle:
          "Procurement Flow, Quotation Comparison, Receiving QC to Vendor Payment",
        image: "/flowcharts/purchasing.png",
        width: 960,
        height: 520,
        alt: "MyERP Plus Enterprise Purchasing Flowchart",
        steps: [
          {
            tag: "START → PR",
            title: "Purchase Request (PR)",
            description: "Purchase requisition submitted by operational departments.",
          },
          {
            tag: "DECISION",
            title: "Quotation from supplier?",
            description:
              "If Yes (Y) → Request for Quotation (RQ) → Compare quotations → Bidding Sheets (BS). If No (N) → proceed directly to PO.",
          },
          {
            tag: "PO → DP",
            title: "Purchase Order (PO) & Down Payment",
            description:
              "Issue Purchase Order. If Down Payment applies (Y) → Advance Purchase (AP).",
          },
          {
            tag: "GRN → RI",
            title: "Good Receipt Note (GRN) → Receive Invoice (RI)",
            description:
              "Receive goods at the warehouse, then record the supplier Purchase Invoice.",
          },
          {
            tag: "QC → RETURN",
            title: "Quality Control & Reject Handling",
            description:
              "If items are rejected (Y) → Delivery Note Return (DNR) → Purchase Return (PRT).",
          },
          {
            tag: "VPP → VP",
            title: "Vendor Payment Plan (VPP) → Vendor Payment (VP) → FINISH",
            description:
              "Payments reference AP, RI & PRT. If payment planning applies (Y) → VPP → Vendor Payment (VP).",
          },
        ],
      },
      {
        id: "production",
        tab: "2. Production",
        title: "2. Production (Enterprise Version)",
        subtitle:
          "BOM Formula, Production Request, Work Order (WO), Material Release & Final QC",
        image: "/flowcharts/production.png",
        width: 960,
        height: 440,
        alt: "MyERP Plus Enterprise Production Flowchart",
        steps: [
          {
            tag: "START → BOM",
            title: "Bill of Material (BOM)",
            description: "Define standard production formulas and material ratios.",
          },
          {
            tag: "PDR → WO",
            title: "Production Request (PDR) → Work Order (WO)",
            description: "Production requests are converted into Work Orders (WO).",
          },
          {
            tag: "MRS → QC",
            title: "Material Release (MRS) → Material Quality Control",
            description:
              "Release raw materials from warehouse followed by incoming material QC.",
          },
          {
            tag: "REJECT → MRN",
            title: "Rejected materials? → Material Return (MRN)",
            description:
              "If Yes (Y) → Material Return (MRN) back to warehouse. If No (N) → proceed to Production.",
          },
          {
            tag: "PD → FINAL QC",
            title: "Production (PD) → Final Quality Control → FINISH",
            description:
              "Complete Production, Assembly & Disassembly followed by Final QC of finished goods.",
          },
        ],
      },
      {
        id: "sales-distribution",
        tab: "3. Sales & Distribution",
        title: "3. Sales & Distribution (Enterprise Version)",
        subtitle:
          "Quotation, Sales Order, Down Payment, Packing List, Delivery Order, Returns & AR Collection",
        image: "/flowcharts/sales-distribution.png",
        width: 960,
        height: 470,
        alt: "MyERP Plus Enterprise Sales & Distribution Flowchart",
        steps: [
          {
            tag: "SQ → SO",
            title: "Sales Quotation (SQ) → Approved? → Sales Order (SO)",
            description: "Approved Sales Quotations convert into Sales Orders (SO).",
          },
          {
            tag: "DP → PI",
            title: "Down Payment (AS) & Proforma Invoice (PI)",
            description:
              "If Down Payment applies (Y) → Advance Sales (AS). If Proforma Invoice applies (Y) → Proforma Invoice (PI).",
          },
          {
            tag: "PL → DO → DR",
            title: "Packing List (PL) → Delivery Order (DO) → Delivery Report (DR)",
            description:
              "Pack goods (if Packing = Y), issue Delivery Order (DO), and log Delivery Report (DR).",
          },
          {
            tag: "SI → RETURN",
            title: "Sales Invoice (SI) → Receipt Note Return (RNR) → Sales Return (SR)",
            description:
              "Issue Sales Invoice. If items are returned (Y) → Receipt Note Return (RNR) & Sales Return (SR).",
          },
          {
            tag: "IC → PV",
            title: "Invoice Collector (IC) → Payment Receipt (PV) → FINISH",
            description:
              "Collections reference AS, SI & SR. If collecting invoices (Y) → Invoice Collector (IC) → Payment Receipt (PV).",
          },
        ],
      },
      {
        id: "inventory-warehouse",
        tab: "4. Inventory & Warehouse",
        title: "4. Inventory & Warehouse (Enterprise Version)",
        subtitle:
          "Inter Warehouse Transfer, Stock Opname, Stock Adjustment & Price List Control",
        image: "/flowcharts/inventory-warehouse.png",
        width: 960,
        height: 430,
        alt: "MyERP Plus Enterprise Inventory & Warehouse Flowchart",
        steps: [
          {
            tag: "TR → TS → RS",
            title: "Transfer Request (TR) → Transfer Stock (TS) → Receive Stock (RS)",
            description: "Inter warehouse stock request, transfer, and receipt confirmation.",
          },
          {
            tag: "INVENTORY",
            title: "Inventory control? & Checking stock?",
            description:
              "If Inventory control (Y) → Checking stock. If No (N) → Price List Adjustment (PA).",
          },
          {
            tag: "SP → SA",
            title: "Stock Opname (SP) → Stock Adjustment (SA) → FINISH",
            description:
              "If Stock Opname (Y) → Stock Opname (SP) then Stock Adjustment (SA). If (N) → direct Stock Adjustment (SA).",
          },
        ],
      },
      {
        id: "finance-accounting",
        tab: "5. Finance & Accounting",
        title: "5. Finance & Accounting (Enterprise Version)",
        subtitle:
          "Cash, Bank, Incoming/Outgoing Giro, Adjustment & General Journal Flows",
        image: "/flowcharts/finance-accounting.png",
        width: 960,
        height: 470,
        alt: "MyERP Plus Enterprise Finance & Accounting Flowchart",
        steps: [
          {
            tag: "CASH",
            title: "Cash Receipt (CR) & Cash Disbursements (CD)",
            description: "Record Cash Receipts (Incoming Y) and Cash Disbursements (Incoming N).",
          },
          {
            tag: "BANK",
            title: "Receive Money (RM) & Spend Money (SM)",
            description: "Record incoming bank transfers (Incoming Y) and outgoing payments (Incoming N).",
          },
          {
            tag: "GIRO",
            title: "Receive Giro (RG) & Spend Giro (SG)",
            description: "Manage incoming giro (Incoming Y) and outgoing giro (Incoming N).",
          },
          {
            tag: "JOURNAL",
            title: "Adjustment Journal (AJ) & General Journal (GJ) → FINISH",
            description:
              "Post Adjustment Journals (AJ) and General Journals (GJ) integrated into the General Ledger.",
          },
        ],
      },
    ],
  },
  footer: {
    descBefore: "Integrated Enterprise Resource Planning software by",
    descBrand: "PT You profit Indonesia",
    descAfter: "for manufacturing, distribution, and professional services companies.",
    address: "Ruko Modern Kav A16-A17, Lowokwaru, Malang City 65143",
    customersLink: {
      label: "View 35+ customer profiles",
      href: "/pelanggan",
    },
    socialTitle: "Follow Us",
    social: [
      { title: "Instagram", href: "/sosial/instagram", iconName: "Instagram" },
      { title: "YouTube", href: "/sosial/youtube", iconName: "Youtube" },
      { title: "Facebook", href: "/sosial/facebook", iconName: "Facebook" },
      { title: "WhatsApp", href: "/sosial/whatsapp", iconName: "MessageCircle" },
    ],
    columns: [
      {
        title: "ERP Modules",
        links: [
          { title: "1. Finance & Accounting", href: "/modul/finansial" },
          { title: "2. Manufacturing & Production", href: "/modul/manufaktur" },
          { title: "3. Purchasing & Supply Chain", href: "/modul/pembelian" },
          { title: "4. Sales & Distribution", href: "/modul/penjualan" },
          { title: "5. Inventory & Warehouse", href: "/modul/inventaris" },
          { title: "6. Fixed Asset Management", href: "/modul/aset" },
        ],
      },
      {
        title: "Industry Solutions",
        links: [
          { title: "Manufacturing & Fabrication", href: "/solusi/manufaktur" },
          { title: "Distribution & Trading", href: "/solusi/distribusi" },
          { title: "Professional Services", href: "/solusi/jasa" },
          { title: "11 Sector Case Studies", href: "/studi-kasus/logam" },
        ],
      },
      {
        title: "Resources",
        links: [
          { title: "Docs", href: "/dokumen" },
          { title: "Download Assets & Flowcharts", href: "/dokumen#download-aset" },
          { title: "Video Tutorials", href: "/dokumen#video-tutorial" },
          { title: "FAQ & Help Center", href: "/faq" },
          { title: "Guides & Articles", href: "/panduan" },
          { title: "About MyERP Plus", href: "/tentang-myerpplus" },
        ],
      },
    ],
    companyTitle: "Company & Licensing",
    companyLinks: [
      { title: "Home", href: "/" },
      { title: "About MyERP Plus", href: "/tentang-myerpplus" },
      { title: "Customer Directory", href: "/pelanggan" },
      { title: "Licensing & Pricing", href: "/harga" },
      { title: "Contact", href: "/kontak" },
    ],
    demoText: "Schedule Live Demo",
    copyright: "© 2026 PT You profit Indonesia. All Rights Reserved.",
    security: "Encrypted Database Security",
  },
  demo: {
    badge: "45-Minute Demo Session",
    title: "Schedule a Live Demo of MyERP Plus",
    subtitle:
      "Fill in your details below to connect directly with our Solution Architect.",
    nameLabel: "Full Name",
    namePlaceholder: "e.g., Hendra Wijaya",
    companyLabel: "Company Name",
    companyPlaceholder: "e.g., PT Maju Jaya Manufacturing",
    phoneLabel: "WhatsApp / Phone Number",
    phonePlaceholder: "+62 812-xxxx-xxxx",
    focusLabel: "Primary Business Process",
    focusOptions: [
      "Manufacturing & Production",
      "Distribution & Trading",
      "Professional Services",
    ],
    submitText: "Send Demo Request",
    whatsapp: "6281192838899",
    messageIntro: "Hello MyERP Plus, I would like to schedule a live demo.",
    successTitle: "One more step",
    successText:
      "WhatsApp has opened with a pre filled message. Press send in WhatsApp to complete your demo request.",
    closeText: "Close",
  },
  modulDetail: {
    subNavLabel: "ERP Modules:",
    featuresTitle: "Scope & Core Capabilities",
    featuresSubtitle: "Standard functionality available inside the module",
    workflowTitle: "Workflow & Document Lifecycle",
    ctaTitle: "Discuss Module Requirements",
    ctaText:
      "Schedule a live demonstration with the PT You Profit Indonesia consulting team.",
    demoButton: "30-Day Free Trial",
    backButton: "Back to Home",
    items: {
      finansial: {
        number: 1,
        eyebrow: "01 • Accounting & Finance",
        title: "Finance & Accounting",
        description:
          "Automated General Ledger without double entry. Centralized financial statements (P&L, Balance Sheet, Cash Flow) in real time with Indonesian tax compliance.",
        image: "/modul/finansial-mockup.jpg",
        imageCaption:
          "General ledger reconciliation, profit & loss statements, and corporate tax compliance in one system.",
        integrationLabel: "Cross-Module Integration:",
        integration: [
          { text: "Automatically connected to " },
          { text: "Purchasing", highlight: true },
          { text: ", " },
          { text: "Warehouse", highlight: true },
          { text: ", & " },
          { text: "Sales", highlight: true },
          { text: " (Automated Journals from DO & GRN)" },
        ],
        features: [
          {
            title: "General Ledger & Automated Journals",
            description:
              "Every operational transaction from warehouse, purchasing, and sales posts accounting journals instantaneously.",
          },
          {
            title: "Real-Time Financial Statements",
            description:
              "Balance Sheet, Profit & Loss, Cash Flow, and General Ledger can be generated anytime without waiting for month-end posting.",
          },
          {
            title: "Indonesian Tax Compliance",
            description:
              "Supports output/input VAT exports for e-Faktur and income tax withholding records (e-Bupot).",
          },
          {
            title: "AP & AR Management",
            description:
              "Monitor aging schedules, multi-invoice settlements, and automated due-date payment reminders.",
          },
          {
            title: "Multi-Currency & FX Gain/Loss",
            description:
              "Foreign currency transaction tracking with automatic realized and unrealized exchange rate difference calculation.",
          },
          {
            title: "Complete Audit Trail",
            description:
              "Logs timestamps, user IDs, and before/after values for every modification to financial documents.",
          },
        ],
        workflow: [
          "Operational Transaction (GRN / DO / Invoice)",
          "Automated Account Mapping Validation",
          "Real-Time General Ledger Posting",
          "Audit-Ready Financial & Tax Reports",
        ],
        previews: [
          {
            src: "/modul/preview/finance1.png",
            alt: "Finance and accounting module dashboard",
            caption: "",
          },
          {
            src: "/modul/preview/finance2.png",
            alt: "Profit and loss report",
            caption: "",
          },
          { src: "/modul/preview/finance3.png" },
        ],
        video: {
          youtubeId: "fD_Q1zazW_E",
          comingSoon: false,
        },
      },
      manufaktur: {
        number: 2,
        eyebrow: "02 • Production & Manufacturing",
        title: "Manufacturing & Production",
        description:
          "Manage production from Multi-Level BOM and Work in Progress (WIP) to Finished Goods (FG) with accurate actual COGS calculation.",
        image: "/modul/production1-mockup.png",
        imageCaption:
          "From raw material planning to finished goods output with measurable actual production costs.",
        integrationLabel: "Cross-Module Integration:",
        integration: [
          { text: "Automatically connected to " },
          { text: "Raw Material Inventory", highlight: true },
          { text: " & " },
          { text: "Production Cost Accounting Journals", highlight: true },
        ],
        features: [
          {
            title: "Multi-Level BOM",
            description:
              "Hierarchical bill of materials from finished goods and sub-assemblies down to base components in one unified structure.",
          },
          {
            title: "Work Order & Routing",
            description:
              "Production work orders with clear process sequences, work centers, and stage-by-stage completion status.",
          },
          {
            title: "Work in Progress (WIP) Monitoring",
            description:
              "Track value and location of goods in production in real time without manual spreadsheets.",
          },
          {
            title: "Actual COGS per Batch",
            description:
              "Cost of Goods Manufactured is calculated automatically from actual material usage, labor, and overhead.",
          },
          {
            title: "Scrap & Yield Variance Control",
            description:
              "Record production scrap and shrinkage to compare actual material consumption against BOM standards.",
          },
          {
            title: "Finished Goods Receipt",
            description:
              "Completed production outputs flow directly into finished goods inventory ready for sale or distribution.",
          },
        ],
        workflow: [
          "Bill of Materials & Routing",
          "Work Order & Raw Material Issue",
          "WIP Tracking & Finished Goods (FG) Output",
          "Actual COGS & Automated Cost Journals",
        ],
        previews: [
          {
            src: "/modul/preview/prouction1.png",
            alt: "Production dashboard",
            caption: "",
          },
          {
            src: "/modul/preview/production2.png",
            alt: "Multi-level BOM structure",
            caption: "",
          },
          { src: "/modul/preview/production3.png" },
        ],
        video: {
          youtubeId: "mcRrpAWcxv0",
          comingSoon: false,
        },
      },
      pembelian: {
        number: 3,
        eyebrow: "03 • Procurement & Supply Chain",
        title: "Purchasing & Supply Chain",
        description:
          "Purchase Request (PR), Purchase Order (PO), Goods Receipt Note (GRN), and Purchase Invoice (PI) flows linked directly to stock and payables (AP).",
        image: "/modul/purchasing-mockup.png",
        imageCaption:
          "Documented procurement from internal requisition through supplier invoice settlement.",
        integrationLabel: "Cross-Module Integration:",
        integration: [
          { text: "Automatically connected to " },
          { text: "Accounts Payable (AP)", highlight: true },
          { text: " & " },
          { text: "Warehouse Goods Receipt (GRN)", highlight: true },
        ],
        features: [
          {
            title: "Purchase Request (PR)",
            description:
              "Departmental purchase requests are logged cleanly and tracked from submission through approval.",
          },
          {
            title: "Purchase Order (PO)",
            description:
              "Issue supplier POs with documented pricing, quantities, and payment terms.",
          },
          {
            title: "Goods Receipt Note (GRN)",
            description:
              "Received items immediately increase warehouse stock and reconcile against the corresponding PO.",
          },
          {
            title: "Purchase Invoice & Payables (AP)",
            description:
              "Supplier invoices automatically generate accounts payable entries with due-date schedules.",
          },
          {
            title: "3-Way Matching",
            description:
              "Automated validation matching PO, GRN, and supplier invoice before payables are recognized.",
          },
          {
            title: "Tiered Approvals",
            description:
              "Multi-level procurement approvals aligned with your company’s authorization matrix.",
          },
        ],
        workflow: [
          "Purchase Request (PR)",
          "Purchase Order (PO)",
          "Goods Receipt Note (GRN)",
          "Purchase Invoice (PI) & Payables",
        ],
        previews: [
          { src: "/modul/preview/purchasing1.png", alt: "", caption: "" },
          { src: "/modul/preview/purchasing2.png", alt: "", caption: "" },
          { src: "/modul/preview/purchasing3.png" },
          { src: "/modul/preview/purchasing4.png" },
        ],
        video: {
          youtubeId: "YNyfInLWsnc",
          comingSoon: true,
        },
      },
      penjualan: {
        number: 4,
        eyebrow: "04 • Sales & Distribution",
        title: "Sales & Distribution",
        description:
          "Sales Quotation (SQ), Sales Order (SO), Delivery Order (DO), and Sales Invoice (SI) flows linked directly to inventory and receivables (AR).",
        image: "/modul/sales-mockup.png",
        imageCaption:
          "From quotation to collection, everything stays synced with stock and receivables in real time.",
        integrationLabel: "Cross-Module Integration:",
        integration: [
          { text: "Automatically connected to " },
          { text: "Accounts Receivable (AR)", highlight: true },
          { text: " & " },
          { text: "Warehouse Stock Reservation", highlight: true },
        ],
        features: [
          {
            title: "Sales Quotation (SQ)",
            description:
              "Customer price quotes that convert directly into confirmed sales orders with one click.",
          },
          {
            title: "Sales Order (SO) & Stock Reservation",
            description:
              "Sales orders automatically reserve warehouse stock to prevent double selling.",
          },
          {
            title: "Delivery Order (DO)",
            description:
              "Fast delivery note issuance that deducts stock and triggers automated COGS journals.",
          },
          {
            title: "Sales Invoice (SI)",
            description:
              "Invoices generated directly from Delivery Orders to record receivables without re-keying.",
          },
          {
            title: "Receivables & Aging (AR)",
            description:
              "Track customer aging brackets with timely collection reminders as due dates approach.",
          },
          {
            title: "Pricing, Discounts & Credit Limits",
            description:
              "Tiered price lists, discounts, and customer credit limits validated at order entry.",
          },
        ],
        workflow: [
          "Sales Quotation (SQ)",
          "Sales Order (SO) & Stock Reservation",
          "Delivery Order (DO)",
          "Sales Invoice (SI) & Receivables",
        ],
        previews: [
          {
            src: "/modul/preview/sales1.png",
            alt: "Sales order list",
            caption: "",
          },
          {
            src: "/modul/preview/sales2.png",
            alt: "Customer AR aging",
            caption: "",
          },
          { src: "/modul/preview/sales3.png" },
          { src: "/modul/preview/sales4.png" },
        ],
        video: {
          youtubeId: "YNyfInLWsnc",
          comingSoon: true,
        },
      },
      inventaris: {
        number: 5,
        eyebrow: "05 • Inventory & Warehouse",
        title: "Inventory & Warehouse",
        description:
          "Multi-warehouse stock tracking, production lot/batch management, inter-branch transfers, and physical stock opname for full accuracy.",
        image: "/modul/inventory-mockup.jpg",
        imageCaption:
          "Accurate stock balances across every warehouse and branch, updated on every transaction.",
        integrationLabel: "Cross-Module Integration:",
        integration: [
          { text: "Automatically connected to " },
          { text: "Manufacturing", highlight: true },
          { text: " & " },
          { text: "Procurement", highlight: true },
          { text: " (Real-Time Stock Balance Updates)" },
        ],
        features: [
          {
            title: "Multi-Warehouse Stock",
            description:
              "Track separate stock balances per warehouse and branch, viewable centrally or per location.",
          },
          {
            title: "Lot / Batch Tracking",
            description:
              "Full lot and production batch traceability from goods receipt through customer delivery.",
          },
          {
            title: "Inter-Warehouse Transfer",
            description:
              "Inter-branch and inter-warehouse stock movements tracked with in-transit status.",
          },
          {
            title: "Stock Opname",
            description:
              "Reconcile physical counts against system balances with variances automatically posted to journals.",
          },
          {
            title: "Inventory Valuation Methods",
            description:
              "Value inventory using FIFO or Average costing aligned with your accounting policy.",
          },
          {
            title: "Real-Time Stock Cards",
            description:
              "Inbound/outbound history and live balances available anytime without manual spreadsheets.",
          },
        ],
        workflow: [
          "Goods Receipt (GRN) & Production Output",
          "Lot/Batch Recording per Warehouse",
          "Inter-Warehouse Transfer & Delivery (DO)",
          "Stock Opname & Balance Reconciliation",
        ],
        previews: [
          {
            src: "/modul/preview/inventory1.png",
            alt: "Stock balance per warehouse",
            caption: "",
          },
          {
            src: "/modul/preview/inventory2.png",
            alt: "Stock card",
            caption: "",
          },
          { src: "/modul/preview/inventory3.png" },
          { src: "/modul/preview/inventory4.png" },
        ],
        video: {
          youtubeId: "YNyfInLWsnc",
          comingSoon: false,
        },
      },
      aset: {
        number: 6,
        eyebrow: "06 • Fixed Assets & Depreciation",
        title: "Fixed Asset Management",
        description:
          "Manage machinery, vehicle, and building registers with automated depreciation schedules and preventive maintenance tracking.",
        image: "/modul/aset-mockup.jpg",
        imageCaption:
          "Every company asset registered, automatically depreciated, and continuously valued.",
        integrationLabel: "Cross-Module Integration:",
        integration: [
          { text: "Automatically connected to " },
          { text: "Depreciation Accounting Journals", highlight: true },
          { text: " & " },
          { text: "Asset Depreciation Module", highlight: true },
        ],
        features: [
          {
            title: "Asset Register",
            description:
              "Master register of machinery, vehicles, and buildings with acquisition cost, location, and custodian.",
          },
          {
            title: "Automated Depreciation Schedule",
            description:
              "Depreciation calculated automatically each period based on configured method and useful life.",
          },
          {
            title: "Automated Depreciation Journals",
            description:
              "Depreciation expenses post to the general ledger every period without manual journal entries.",
          },
          {
            title: "Scheduled Maintenance",
            description:
              "Track maintenance schedules and service history to extend asset uptime and lifespan.",
          },
          {
            title: "Valuation & Book Value",
            description:
              "Current net book values available anytime for management reporting and audits.",
          },
          {
            title: "Asset Transfer & Disposal",
            description:
              "Location transfers, sales, or write-offs recorded complete with accounting journal impact.",
          },
        ],
        workflow: [
          "Asset Registration (Machinery, Vehicles, Buildings)",
          "Depreciation Method & Schedule Setup",
          "Monthly Automated Depreciation Journals",
          "Maintenance & Asset Valuation",
        ],
        previews: [
          {
            src: "/modul/preview/aset1.png",
            alt: "Asset register list",
            caption: "",
          },
          {
            src: "/modul/preview/aset2.png",
            alt: "Depreciation schedule",
            caption: "",
          },
        ],
        video: {
          youtubeId: "YNyfInLWsnc",
          comingSoon: true,
        },
      },
    },
  },
  solusiDetail: {
    subNavLabel: "Industry Groups:",
    challengesTitle: "Common Operational Challenges",
    workflowTitle: "Integrated Business Process Flow",
    capabilitiesTitle: "Core MyERP Plus Capabilities for",
    capabilitiesSubtitle:
      "Operational features purpose built to control business processes in",
    ctaTitle: "Consult Your",
    ctaTitleSuffix: "Operations",
    ctaText:
      "Get a tailored workflow mapping session with PT You profit Indonesia’s Solution Architects.",
    demoButton: "30 Day Free Trial",
    items: {
      manufaktur: {
        eyebrow: "01 • Integrated Fabrication & Production",
        title: "Manufacturing",
        sectorName: "Manufacturing",
        description:
          "Multi Level BOM hierarchies, precise work order routing, raw material control, and automated actual COGS calculation per unit.",
        configText: "Ready to deploy operational configuration for the",
        image: "/industri/manufaktur.jpg",
        imageCaption:
          "Shop floor control, Multi Level BOM hierarchies, and actual COGS calculation per production unit.",
        challenges: [
          "COGS calculations frequently miss the mark when overhead and material shrinkage are not tracked per batch.",
          "Order fulfillment delays caused by raw material purchasing schedules falling out of sync with production capacity.",
          "Difficulty tracking Work in Progress (WIP) positions across the shop floor.",
        ],
        workflow: [
          "Production Formula & Material Order",
          "Work Order (WO) Issuance",
          "Material Slip & Production Execution",
          "Material Return & Production Slip",
        ],
        features: [
          {
            title: "Production Formula",
            description:
              "Build multi level Bills of Materials (BOM) with standard material requirements and yield ratios per product.",
          },
          {
            title: "Material Order",
            description:
              "Submit structured material requirement requests (MRP) driven by production schedules for timely stock availability.",
          },
          {
            title: "Work Order",
            description:
              "Issue production work orders per line or machine to control schedules, output targets, and shop floor progress.",
          },
          {
            title: "Material Slip",
            description:
              "Record raw material issues from warehouse to production accurately for real time consumption tracking.",
          },
          {
            title: "Material Return",
            description:
              "Manage unused raw material returns from the shop floor back to warehouse stock to keep batch COGS exact.",
          },
          {
            title: "Production Slip",
            description:
              "Report finished and semi finished output directly into warehouse stock and actual COGS accounting journals.",
          },
        ],
      },
      distribusi: {
        eyebrow: "02 • Supply Chain & Wholesale",
        title: "Distribution & Trading",
        sectorName: "Distribution & Trading",
        description:
          "Inter branch multi warehouse management, fast delivery order issuance, and integrated accounts receivable collection monitoring.",
        configText: "Ready to deploy operational configuration for",
        image: "/industri/distribusi.jpg",
        imageCaption:
          "Inter branch multi warehouse management, fast delivery orders, and integrated AR collection tracking.",
        challenges: [
          "Stock discrepancies across central warehouses, branch depots, and goods in transit.",
          "Bad debt leakage when orders keep shipping to customers past their credit limits.",
          "Billing delays when Delivery Orders are disconnected from Sales Invoices.",
        ],
        workflow: [
          "Sales Quotation & SO",
          "Multi Warehouse Transfer",
          "Delivery Order & Stock Deduction",
          "Sales Invoice & AR Aging",
        ],
        features: [
          {
            title: "Multi Warehouse Transfer",
            description:
              "Manage inter branch stock transfers complete with in transit inventory control.",
          },
          {
            title: "Automated Delivery Order (DO)",
            description:
              "Issue delivery documents directly from Sales Orders, deducting stock balances instantaneously.",
          },
          {
            title: "AR Aging & Credit Limit Control",
            description:
              "Automatically block Sales Orders when customers exceed credit limits or overdue thresholds.",
          },
          {
            title: "Multi Unit Conversion",
            description:
              "Transact seamlessly in cartons, boxes, or retail units without conversion discrepancies.",
          },
          {
            title: "SQ → SO → DO → SI Cycle",
            description:
              "Chained sales workflow ensuring every shipment is accurately billed.",
          },
          {
            title: "Customer & Territory Profitability",
            description:
              "Sales margin reports broken down by branch, product category, and sales representative.",
          },
        ],
      },
      jasa: {
        eyebrow: "03 • Business & Professional Services",
        title: "Professional Services",
        sectorName: "Professional Services",
        description:
          "Built flexibly for service industries with aging based AP/AR control, profit & loss analysis per service or client, and segregated general ledgers.",
        configText: "Ready to deploy operational configuration for",
        image: "/industri/jasa.jpg",
        imageCaption:
          "Aging based AP/AR control, P&L analysis per service line, and unified general ledger bookkeeping.",
        challenges: [
          "Hard to see net profitability separately for each service type or client contract.",
          "Milestone billing and AP/AR aging tracking scattered across multiple manual spreadsheets.",
          "Operating expenses per client mixed together in a single undifferentiated ledger.",
        ],
        workflow: [
          "Service Quotation & Contract",
          "AP & AR Aging Control",
          "Milestone & Recurring Billing",
          "P&L & Ledger per Service",
        ],
        features: [
          {
            title: "Aging Based AP/AR Management",
            description:
              "Monitor customer receivables and supplier payables due dates across aging brackets.",
          },
          {
            title: "P&L per Service or Customer",
            description:
              "Detailed revenue, direct cost, and net margin reporting per service line or client.",
          },
          {
            title: "Segregated General Ledger",
            description:
              "Segregated ledger entries that simplify tracing transactions by service segment or customer.",
          },
          {
            title: "Milestone & Recurring Billing",
            description:
              "Issue service invoices based on delivery milestones or recurring contract schedules.",
          },
          {
            title: "Operating Expense & Procurement Control",
            description:
              "Purchase approval workflows and direct cost allocation to individual service engagements.",
          },
          {
            title: "Audit Ready Financial Statements",
            description:
              "Automatic consolidation across all service segments into audit ready corporate financials.",
          },
        ],
      },
    },
  },
  studiKasusDetail: {
    sectorBarLabel: "Select Sector:",
    challengesTitle: "Operational Bottlenecks",
    solutionsTitle: "MyERP Plus Integrated Solution",
    modulesLabel: "Core Modules Implemented",
    ctaButton: "Discuss This Case Study",
    items: {
      logam: {
        sectorName: "Metal Processing Manufacturing",
        badge: "Smelting, Casting, Extrusion & Wire Drawing",
        title: "Metal Processing Manufacturing",
        description:
          "Smelting, Casting, Extrusion & Wire Drawing (Ingot, Billet, Cathode & Scrap -> Wire, Bars, Plates & Profiles), managing LME price volatility and integrated smelting yields.",
        capacityText:
          "120+ tons daily metal output capacity with 24 hour continuous furnace smelting cycles.",
        stats: [
          { value: "99.1%", label: "Metal Balance & Furnace Loss Accuracy" },
          { value: "Daily", label: "Batch Level Metal COGS Precision" },
          { value: "-18%", label: "Dies & Refractory Cost Efficiency" },
        ],
        challenges: [
          "Daily metal commodity price swings (LME & local exchanges) complicate pricing and inventory valuation.",
          "Scrap smelting yield and melting loss are not tracked in real time per batch.",
          "Furnace energy consumption and die tooling costs are not accurately allocated to COGS.",
        ],
        solutions: [
          "Dynamic smelting BOM supporting blends of ingot, cathode, and recycled scrap.",
          "Direct allocation of furnace electricity and die depreciation into batch COGS.",
          "Actual weighbridge recording across casting, rolling, and wire drawing stages.",
        ],
        modules: [
          "Manufacturing & Production",
          "Inventory & Warehouse",
          "Finance & Accounting",
          "Purchasing & Supply Chain",
          "Fixed Asset Management",
        ],
      },
      plastik: {
        sectorName: "Plastic Injection Manufacturing",
        badge: "Injection Moulding & Rigid Packaging",
        title: "Plastic Injection Manufacturing",
        description:
          "Precision Injection Moulding & Tooling for automotive and electronics components.",
        capacityText: "32 injection machines ranging from 50T to 650T clamping force.",
        stats: [
          { value: "-30%", label: "Resin & Material Waste" },
          { value: "100%", label: "Mould Depreciation Visibility per Unit" },
          { value: "+22%", label: "Injection Machine OEE" },
          { value: "Per Cavity", label: "COGS Calculation Precision" },
        ],
        challenges: [
          "Unexpected mould breakdowns halt production lines.",
          "Uncontrolled mixing of virgin resin vs. regrind/crusher material.",
          "Product defects (flash, short shot) distort unit COGS.",
        ],
        solutions: [
          "BOM ratios for virgin resin + masterbatch + regrind.",
          "Automated mould shot count tracking & per shot depreciation.",
          "Machine work order tracking & runner/sprue scrap tolerance.",
        ],
        modules: [
          "Manufacturing & Production",
          "Inventory & Warehouse",
          "Fixed Asset Management",
          "Finance & Accounting",
        ],
      },
      tembakau: {
        sectorName: "Tobacco Processing Manufacturing",
        badge: "SKT & SKM • Excise Stamps & Proprietary Blends",
        title: "Tobacco Processing Manufacturing",
        description:
          "SKT & SKM manufacturing with national excise stamp serialization and protected flavor blend management.",
        capacityText: "Production capacity of 35 million sticks per month.",
        stats: [
          { value: "100%", label: "Excise Stamp Reconciliation Accuracy" },
          { value: "Consistent", label: "Protected Flavor Formula Consistency" },
          { value: "Per Pack", label: "Pack Level COGS Precision" },
          { value: "+24%", label: "Maker Line Efficiency" },
        ],
        challenges: [
          "Strict audit risk and variance on physical excise stamps.",
          "Proprietary sauce/flavor formulas vulnerable to leakage or inconsistency.",
          "Shrinkage from raw leaf to cut tobacco.",
          "Cutter blade & maker sparepart wear.",
        ],
        solutions: [
          "Encrypted blend recipes & automated weighing dispenser control.",
          "Serialized excise stamp tracking (received, applied, remaining, damaged).",
          "Multi stage yield loss tracking from leaf to cut filler.",
          "Blade runtime & maker sparepart maintenance alerts.",
        ],
        modules: [
          "Manufacturing & Production",
          "Inventory & Warehouse",
          "Finance & Accounting",
          "Fixed Asset Management",
          "Sales & Distribution",
        ],
      },
      tekstil: {
        sectorName: "Integrated Textile Manufacturing",
        badge: "Weaving, Dyeing, Printing & Finishing",
        title: "Integrated Textile Manufacturing",
        description:
          "Weaving, Dyeing, Printing & Finishing unified in a single end to end production chain.",
        capacityText: "850,000 meters monthly weaving capacity with 48 dyeing vats.",
        stats: [
          { value: "-40%", label: "Shade Defects (Redyeing Rate)" },
          { value: "100%", label: "Kg to Meter Conversion Accuracy" },
          { value: "Per Meter", label: "Exact Unit COGS Precision" },
          { value: "-22%", label: "Machine Downtime" },
        ],
        challenges: [
          "Shade variations from off spec dyeing recipes.",
          "Stock variances in Kg to Meter/Yard conversions.",
          "Boiler steam & utility costs excluded from COGS.",
          "Sudden yarn breaks on weaving looms.",
        ],
        solutions: [
          "Locked dye formulas & automated liquor ratio control.",
          "Kg to Meter conversion with knitting/weaving shrinkage tolerances.",
          "Boiler steam & electricity allocation directly to fabric batches.",
          "Preventive maintenance for loom reeds and needles.",
        ],
        modules: [
          "Manufacturing & Production",
          "Inventory & Warehouse",
          "Finance & Accounting",
          "Fixed Asset Management",
          "Sales & Distribution",
        ],
      },
      bangunan: {
        sectorName: "Building Materials Distributor",
        badge: "Wholesale Cement, Steel, Ceramics & Pipes",
        title: "Building Materials Distributor",
        description:
          "Wholesale distribution of cement, rebar, ceramics, and pipes for retail stores and construction projects.",
        capacityText: "Serving 1,200+ retail stores & projects with 45 daily delivery trucks.",
        stats: [
          { value: "-32%", label: "Bad Debt Reduction" },
          { value: "99.4%", label: "Multi Unit Warehouse Stock Accuracy" },
          { value: "+20%", label: "Fleet Load & Route Efficiency" },
          { value: "Zero", label: "Overdue Fleet Inspection/Registration" },
        ],
        challenges: [
          "Breached store credit limits & overdue receivables.",
          "Complex multi unit conversions (Tons/Sacks, Boxes/m², Bundles/Bars).",
          "Hardened cement & breakage losses in warehouses.",
          "Missed truck maintenance and inspection schedules.",
        ],
        solutions: [
          "Automated Credit Limit Control locking SOs on overlimit/overdue accounts.",
          "Automatic multi unit conversions across SOs and stock ledgers.",
          "Damaged goods quarantine & manufacturer claim tracking.",
          "Fleet service reminders & route tonnage optimization.",
        ],
        modules: [
          "Sales & Distribution",
          "Inventory & Warehouse",
          "Purchasing & Supply Chain",
          "Finance & Accounting",
          "Fixed Asset Management",
        ],
      },
      "general-dist": {
        sectorName: "General Distributor",
        badge: "Multi Branch Distribution",
        title: "General Distributor",
        description:
          "Multi branch distribution for retail partners across a network of regional hubs.",
        capacityText: "Serving 1,800+ retail partners across 6 regional hubs.",
        stats: [
          { value: "-35%", label: "Billing & Collection Cycle Time" },
          { value: "Zero", label: "Inter Branch & Van Stock Variance" },
          { value: "99.6%", label: "On Time DO Fulfillment Rate" },
          { value: "Real Time", label: "AR Aging Synced to Balance Sheet" },
        ],
        challenges: [
          "Untracked in transit stock between branches and canvassing vans.",
          "Receivables leakage without automated credit limit checks.",
          "Slow consolidation from field sales orders to warehouse dispatch.",
        ],
        solutions: [
          "Automated SQ -> SO -> DO -> SI flow synced to stock and AR.",
          "Multi Warehouse Transfer with barcode & in transit tracking.",
          "Dynamic credit limit matrix & real time AR aging reports.",
        ],
        modules: [
          "Sales & Distribution",
          "Inventory & Warehouse",
          "Finance & Accounting",
          "Purchasing & Supply Chain",
        ],
      },
      alkes: {
        sectorName: "Medical Device Distributor",
        badge: "Medical Supplies • CDAKB Compliance",
        title: "Medical Device Distributor",
        description:
          "Medical consumables, reagents, and electromedical equipment distribution with full CDAKB regulatory compliance.",
        capacityText: "Serving 85 healthcare facilities and hospitals.",
        stats: [
          { value: "< 1 Min", label: "Batch Traceability for Recalls" },
          { value: "-85%", label: "Expired Goods Write Offs" },
          { value: "-25 Days", label: "Faster Hospital Billing Cycle" },
          { value: "100%", label: "Hospital Consignment Stock Visibility" },
        ],
        challenges: [
          "Slow batch recall audits across hospital deliveries.",
          "Expired reagents due to bypassed FEFO picking.",
          "Untracked consignment stock placed at hospitals.",
          "Delayed hospital billing from misplaced handover documents.",
        ],
        solutions: [
          "Strict Lot, Serial Number & automated FEFO picking rules.",
          "Location tracking for hospital consignment stock & demo units.",
          "Automated regulatory permit & handover attachments on invoices.",
          "Scheduled calibration reminders for electromedical units.",
        ],
        modules: [
          "Inventory & Warehouse",
          "Sales & Distribution",
          "Purchasing & Supply Chain",
          "Finance & Accounting",
          "Fixed Asset Management",
        ],
      },
      rempah: {
        sectorName: "Spice & Seasoning Manufacturing",
        badge: "Spice & Seasoning Processing",
        title: "Spice & Seasoning Manufacturing",
        description:
          "Processing ginger, pepper, cinnamon, and cloves into powders, flakes, and seasoning extracts.",
        capacityText: "250 tons monthly processing capacity.",
        stats: [
          { value: "99%", label: "COGS Precision Down to Mesh Size" },
          { value: "Minutes", label: "Export Grade Lot Traceability" },
          { value: "-30%", label: "Rework from Off Spec Fineness" },
          { value: "Preserved", label: "Essential Oils in Climate Controlled Storage" },
        ],
        challenges: [
          "Opaque multi-stage drying and milling yield losses.",
          "Distorted COGS from fluctuating raw wet crop prices.",
          "Difficult manual lot traceability back to farm origin.",
          "Undetected pin mill mesh screen tears.",
        ],
        solutions: [
          "Multi step BOM (Washing, Drying, Grinding, Sieving).",
          "Direct absorption of drying loss & oven energy into COGS.",
          "Farm lot, sterilization date & QC status tracking.",
          "Runtime alerts for pin mill mesh screen replacement.",
        ],
        modules: [
          "Manufacturing & Production",
          "Inventory & Warehouse",
          "Finance & Accounting",
          "Purchasing & Supply Chain",
          "Fixed Asset Management",
        ],
      },
      ekspedisi: {
        sectorName: "Freight & Logistics",
        badge: "FTL/LTL Land Cargo",
        title: "Freight & Logistics Services",
        description:
          "Java-Bali-Sumatra FTL/LTL land cargo operating heavy B2B tronton and wingbox fleets.",
        capacityText: "Operating 120 tronton/wingbox trucks across Java-Bali-Sumatra routes.",
        stats: [
          { value: "-45%", label: "Billing Turnaround Time" },
          { value: "98%", label: "Trip Allowance Cost Accuracy" },
          { value: "-35%", label: "On Road Fleet Breakdowns" },
          { value: "Per Plate", label: "Net Profit Visibility per Truck" },
        ],
        challenges: [
          "Leakage in driver trip allowances, fuel, and toll expenses.",
          "Delayed invoicing waiting on physical Proof of Delivery (POD).",
          "Roadside breakdowns from missed periodic servicing.",
          "Untracked tire and sparepart consumption in workshop pools.",
        ],
        solutions: [
          "Standardized trip allowance caps & actual receipt verification.",
          "POD return tracking & instant invoice generation.",
          "Odometer/KM based servicing and tire rotation schedules.",
          "Workshop parts & tire allocation per vehicle registration plate.",
        ],
        modules: [
          "Sales & Distribution",
          "Finance & Accounting",
          "Fixed Asset Management",
          "Inventory & Warehouse",
          "Purchasing & Supply Chain",
        ],
      },
      mesin: {
        sectorName: "Industrial Machinery Manufacturing",
        badge: "ETO & MTO Machinery Fabrication",
        title: "Industrial Machinery Manufacturing",
        description:
          "Engineer-to-Order (ETO) and Make-to-Order (MTO) machinery fabrication with mechanical, electrical, and subcontracted parts.",
        capacityText: "Managing 2,500+ mechanical, electrical, and subcontracted components.",
        stats: [
          { value: "100%", label: "Real Time Project Cost & Margin Visibility" },
          { value: "-38%", label: "Assembly Rework" },
          { value: "+30%", label: "On Time Machine Delivery (OTD)" },
          { value: "Exact", label: "Compliance with Engineering Drawings" },
        ],
        challenges: [
          "Project cost overruns discovered too late.",
          "Engineering Change Orders (ECO) causing shop floor confusion.",
          "Long lead imported electrical parts arriving out of sync with assembly.",
          "CNC accuracy drift from missed calibration schedules.",
        ],
        solutions: [
          "Multi level ETO BOMs & revision control.",
          "Import PO lead time alignment with assembly milestones.",
          "Material stock reservation per project/work order.",
          "Real time WIP cost accumulation (materials, subcon, labor).",
        ],
        modules: [
          "Manufacturing & Production",
          "Purchasing & Supply Chain",
          "Inventory & Warehouse",
          "Finance & Accounting",
          "Fixed Asset Management",
        ],
      },
      jasa: {
        sectorName: "Services & Consulting",
        badge: "Business, IT & Technical Services",
        title: "Professional Services",
        description:
          "Business consulting, IT/technical services, and SLA based maintenance contracts with milestone billing.",
        capacityText: "Contract based milestone & SLA service management.",
        stats: [
          { value: "Zero", label: "Missed or Late Milestone Invoices" },
          { value: "100%", label: "Profitability Visibility per Contract/Client" },
          { value: "-28%", label: "Days Sales Outstanding (DSO)" },
          { value: "Audit Ready", label: "Financials Without Manual Recaps" },
        ],
        challenges: [
          "Missed milestone billing and growing overdue receivables.",
          "Unclear net profit margins per service line or client.",
          "Operating expenses mixed without segregated ledgers.",
        ],
        solutions: [
          "Dynamic AP/AR aging management (30/60/90+ days).",
          "Centralized P&L reporting per service line or customer.",
          "Automated General Ledger segregation per contract/client.",
        ],
        modules: [
          "Finance & Accounting",
          "Sales & Distribution",
          "Purchasing & Supply Chain",
        ],
      },
    },
  },
  harga: {
    badge: "License & Pricing Calculator",
    title: "Configure Your MyERP+ Plan",
    subtitle:
      "Select a base edition, then add workflows and user capacity to match your operational needs.",
    whatsapp: "6281192838899",
    defaultPlan: "starter",
    defaultCycle: "monthly",
    discountAddOns: true,
    cycleNote: "Billing cycle applies only to paid editions.",
    cycles: [
      {
        id: "monthly",
        label: "Monthly",
        badge: "",
        discount: 0,
        summary: "Monthly",
        short: "Monthly Billing Cycle",
      },
      {
        id: "annual",
        label: "Annual",
        badge: "Save 20%",
        discount: 0.2,
        summary: "Annual, save 20%",
        short: "Annual Billing Cycle",
      },
    ],
    step1Badge: "Step 1",
    step1Title: "Base edition",
    step2Badge: "Step 2",
    step2Title: "Add on menus, capacity & services",
    step2Subtitle:
      "Workflows from higher tiers can be added individually without upgrading your entire plan.",
    addOns: {
      menuTitle: "1. Add on menus",
      menuHint: "Menus already included in your plan are marked green.",
      menuIncluded: "Included in plan",
      menus: [
        {
          id: "siklus",
          name: "Purchasing & sales cycle",
          price: 350000,
          items: [
            { code: "PO", name: "Purchase Order" },
            { code: "GRN", name: "Good Receipt Note" },
            { code: "SO", name: "Sales Order" },
            { code: "DO", name: "Delivery Order" },
          ],
        },
        {
          id: "procurement",
          name: "Full procurement",
          price: 650000,
          items: [
            { code: "PR", name: "Purchase Request" },
            { code: "RQ", name: "Request for Quotation" },
            { code: "AP", name: "Advance Purchase" },
            { code: "VPP", name: "Vendor Payment Plan" },
          ],
        },
        {
          id: "produksi",
          name: "Controlled production",
          price: 650000,
          items: [
            { code: "PDR", name: "Production Request" },
            { code: "WO", name: "Work Order" },
            { code: "MRS", name: "Material Release" },
            { code: "MRN", name: "Material Return" },
          ],
        },
        {
          id: "penjualan",
          name: "Full sales suite",
          price: 650000,
          items: [
            { code: "SQ", name: "Sales Quotation" },
            { code: "PI", name: "Proforma Invoice" },
            { code: "AS", name: "Advance Sales" },
            { code: "IC", name: "Invoice Collector" },
          ],
        },
        {
          id: "inventori",
          name: "Inventory control",
          price: 400000,
          items: [{ code: "SP", name: "Stock Opname" }],
        },
      ],
      user: {
        title: "2. Capacity",
        hint: "Add extra user seats when the base allowance is not enough.",
        label: "Add active users",
        perUser: "per user / month",
        price: 175000,
        max: 50,
        baseLabel: "Included in plan",
        baseUser: "Active users",
        baseUnlimited: "Unlimited User Seats",
      },
      serviceTitle: "3. Services",
      serviceHint: "One time fee, unaffected by billing cycle.",
      serviceIncluded: "Included in plan",
      services: [
        {
          id: "implementasi",
          name: "Implementation & onboarding",
          description:
            "Initial setup assistance (Enterprise Edition includes a dedicated specialist)",
          price: 4000000,
        },
        {
          id: "migrasi",
          name: "Data migration",
          description: "Item master, customers, suppliers, and opening balances",
          price: 2500000,
        },
        {
          id: "training",
          name: "User training",
          description: "Per session, up to 10 participants",
          price: 750000,
        },
      ],
    },
    summary: {
      label: "Summary",
      reset: "Reset",
      usersLabel: "Total Active Users",
      menuCountLabel: "Add on Menus",
      packageLabel: "Plan",
      menuLabel: "Add on menus",
      userLabel: "Extra users",
      serviceLabel: "One time services",
      unavailable: "Not available",
      estimateLabel: "Estimated recurring monthly cost",
      waButton: "Request quote",
      demoButton: "Schedule Presentation & Demo",
    },
    perMonth: "per month",
    compareTitle: "Complete ERP License Plan Comparison",
    compareSubtitle:
      "Each plan aligns with the Simple, Medium, and Enterprise flowchart editions.",
    chooseLabel: "Select",
    chosenLabel: "Selected",
    plans: [
      {
        id: "starter",
        tag: "",
        name: "Starter Edition",
        description: "2 active users included",
        priceType: "paid",
        monthlyPrice: 1750000,
        headline: "",
        priceNote: "",
        stepPrice: "",
        seatLabel: "2 active users",
        userBase: 2,
        userPrice: 175000,
        includedMenus: [],
        includedServices: [],
        servicePrices: {
          implementasi: 4000000,
          migrasi: 2500000,
          training: 750000,
        },
        inherits: null,
        inheritLabel: "",
        menuGroups: [
          {
            title: "Purchasing",
            items: [
              { code: "RI", name: "Receive Invoice" },
              { code: "PRT", name: "Purchase Return" },
              { code: "VP", name: "Vendor Payment" },
            ],
          },
          {
            title: "Sales",
            items: [
              { code: "SI", name: "Sales Invoice" },
              { code: "SR", name: "Sales Return" },
              { code: "PV", name: "Payment Receipt" },
            ],
          },
          {
            title: "Finance",
            items: [
              { code: "Cash/Bank", name: "Cash & Bank" },
              { code: "GJ", name: "General Journal" },
            ],
          },
        ],
        features: [],
        addOnsEnabled: true,
        addOnNote: "",
        pill: "",
        estimateNote: "Excludes one time services",
        estimateValue: "",
        popular: false,
      },
      {
        id: "growth",
        tag: "",
        name: "Growth Edition",
        description: "5 active users included",
        priceType: "paid",
        monthlyPrice: 2900000,
        headline: "",
        priceNote: "",
        stepPrice: "",
        seatLabel: "5 active users",
        userBase: 5,
        userPrice: 150000,
        includedMenus: ["siklus"],
        includedServices: [],
        servicePrices: {
          implementasi: 6000000,
          migrasi: 3500000,
          training: 750000,
        },
        inherits: "starter",
        inheritLabel: "All Starter Edition menus",
        menuGroups: [
          {
            title: "Purchasing & Sales",
            items: [
              { code: "PO", name: "Purchase Order" },
              { code: "GRN", name: "Good Receipt Note" },
              { code: "SO", name: "Sales Order" },
              { code: "DO", name: "Delivery Order" },
            ],
          },
          {
            title: "Production",
            items: [
              { code: "BOM", name: "Bill of Material" },
              { code: "PD", name: "Production Slip" },
            ],
          },
          {
            title: "Cash & Bank",
            items: [
              { code: "CR", name: "Cash Receipt" },
              { code: "CD", name: "Cash Disbursement" },
              { code: "RM", name: "Receive Money" },
              { code: "SM", name: "Spend Money" },
            ],
          },
        ],
        features: [],
        addOnsEnabled: true,
        addOnNote: "",
        pill: "",
        estimateNote: "Excludes one-time services",
        estimateValue: "",
        popular: false,
      },
      {
        id: "enterprise",
        tag: "Most Popular",
        name: "Enterprise Edition",
        description: "10 active users included",
        priceType: "paid",
        monthlyPrice: 5750000,
        headline: "",
        priceNote: "",
        stepPrice: "",
        seatLabel: "10 active users",
        userBase: 10,
        userPrice: 125000,
        includedMenus: [
          "siklus",
          "procurement",
          "produksi",
          "penjualan",
          "inventori",
        ],
        includedServices: ["implementasi"],
        servicePrices: {
          migrasi: 5000000,
          training: 750000,
        },
        inherits: "growth",
        inheritLabel: "All Growth Edition menus",
        menuGroups: [
          {
            title: "Purchasing",
            items: [
              { code: "PR", name: "Purchase Request" },
              { code: "RQ", name: "Request for Quotation" },
              { code: "AP", name: "Advance Purchase" },
            ],
          },
          {
            title: "Production",
            items: [{ code: "WO", name: "Work Order" }],
          },
          {
            title: "Sales",
            items: [
              { code: "SQ", name: "Sales Quotation" },
              { code: "AS", name: "Advance Sales" },
              { code: "IC", name: "Invoice Collector" },
            ],
          },
          {
            title: "Inventory & Finance",
            items: [
              { code: "SP", name: "Stock Opname" },
              { code: "RG", name: "Receive Giro" },
              { code: "SG", name: "Spend Giro" },
              { code: "AJ", name: "Adjustment Journal" },
            ],
          },
        ],
        features: [],
        addOnsEnabled: true,
        addOnNote: "",
        pill: "",
        estimateNote: "Excludes one time services",
        estimateValue: "",
        popular: true,
      },
      {
        id: "custom",
        tag: "Multi Holding & Factory",
        name: "Corporate Custom",
        description:
          "Tailored architecture for corporate groups with complex approval flows and On-Premise deployment options.",
        priceType: "custom",
        monthlyPrice: 0,
        headline: "Contact Us",
        priceNote: "Based on implementation scope",
        stepPrice: "Contact Us",
        seatLabel: "Unlimited User Seats",
        userBase: null,
        userPrice: null,
        includedMenus: [],
        includedServices: [],
        servicePrices: {},
        inherits: null,
        inheritLabel: "",
        menuGroups: [],
        features: [
          "Unlimited User Seats",
          "Multi Company & Consolidation",
          "Customizable Business Process",
          "Private Cloud / On Premise Option",
        ],
        addOnsEnabled: false,
        addOnNote:
          "Menus, capacity, and services for Corporate Custom are tailored during consultation.",
        pill: "Multi Holding & Factory",
        estimateNote: "Based on implementation scope",
        estimateValue: "Contact Us",
        popular: false,
      },
    ],
    faq: {
      badge: "Frequently Asked Questions",
      title: "Licensing & Implementation Questions",
      items: [
        {
          question: "1. How does the 30 Day Free Trial work?",
          answer:
            "You can test a full MyERP Plus sandbox environment for 14 days with 3 user accounts to evaluate PR-PO-GRN-PI, SQ-SO-DO-SI, and automated financial reports guided by our consultants with zero commitment.",
        },
        {
          question: "2. Are all 6 core ERP modules included in the Enterprise plan?",
          answer:
            "Yes. The Enterprise Foundation covers all 6 module pillars: Finance & Accounting, Manufacturing & Production, Purchasing & Supply Chain, Sales & Distribution, Inventory & Warehouse, and Fixed Asset Management.",
        },
        {
          question: "3. What if we add more users or warehouse branches mid term?",
          answer:
            "You can add user seats (+1 User Seat) or new warehouse locations anytime via Add Ons on a pro rata basis without interrupting operations or switching plans.",
        },
        {
          question: "4. Are On Premise hosting or custom workflow options available?",
          answer:
            "Yes, under the Corporate Custom edition. PT You profit Indonesia’s Solution Architects can tailor approval matrices, print templates, and deploy on your local On-Premise servers or Private Cloud.",
        },
      ],
    },
  },
  kontak: {
    badge: "CONTACT OUR CONSULTANTS",
    titleLine1: "Visit Our Office or Consult Online",
    titleLine2:"",
    subtitle:
      "Our ERP solution specialists are ready to help analyze your workflows and plan your system implementation.",
    company: {
      badge: "Operational Headquarters",
      name: "PT You profit Indonesia",
      tagline: "Enterprise Solution Center & Technical Hub",
      addressTitle: "Office Address:",
      address:
        "Ruko Modern Kav A16 - A17, Tasikmadu, Kec. Lowokwaru, Malang City, East Java 65143",
      hoursTitle: "Operating Hours:",
      hoursWeekdays: "Monday - Friday: 07:30 - 16:30 WIB",
      hoursWeekend: "Saturday & Sunday: Enterprise On-Call Emergency Support",
      serviceTitle: "Quick Contact & Email:",
      whatsapp: "WhatsApp: +62 811-9283-8899",
      whatsappNumber: "+62 811-9283-8899",
      whatsappRaw: "6281192838899",
      whatsappLink:
        "https://wa.me/6281192838899?text=Hello%20PT%20You%20profit%20Indonesia%2C%20I%20would%20like%20to%20consult%20about%20ERP%20implementation",
      email: "Email: info@youprofit.co.id",
      emailRaw: "info@youprofit.co.id",
      mapsUrl: "https://maps.app.goo.gl/9R7JGkvZmHn8ae8D9",
      mapsButtonText: "Open in Google Maps",
      chatButtonText: "Chat on WhatsApp",
    },
    map: {
      title: "PT You profit Indonesia Office Location Map",
      routeText: "Direct Route",
      mapsUrl: "https://maps.app.goo.gl/9R7JGkvZmHn8ae8D9",
      pinLabel: "Ruko Modern Kav A16-A17, Malang City",
    },
    form: {
      title: "Send a Message or Technical ERP Inquiry",
      responseTime: "Replied within < 2 business hours",
      namePlaceholder: "Full Name...",
      companyPlaceholder: "Company Name...",
      buttonText: "Send Inquiry",
      successMessage:
        "Your message has been forwarded to the PT You profit Indonesia consulting team. We will contact you shortly.",
    },
    clients: {
      badge: "Our Clients",
      title: "Trusted by {count}+ companies across diverse industry sectors",
      description:
        "From manufacturing and distribution to services and clinics, they unify operations and finance with MyERP Plus.",
      companiesChip: "Active Companies",
      sectorsChip: "Industry Sectors",
      showAllText: "View All {count} Clients",
      showLessText: "Show Less",
      pageLinkText: "Open Customer Directory",
    },
  },
  video: {
    url: "https://youtu.be/YNyfInLWsnc?si=Fd2mTjsNWbTH40zB",
    title: "MyERP Plus Tour",
    closeLabel: "Close video",
    invalidText:
      "Video is not available yet. Please check the YouTube link in video settings.",
  },
  heroVisual: {
    videoLabel: "Play Video",
    videoSub: "ERP Tour",
    videoAria: "Play ERP Tour Video",
    images: [
      {
        id: "penjualan",
        src: "/hero/interface-penjualan.jpg",
        alt: "MyERP Plus Interface: Sales Invoice list, Top 10 Best-Selling Items chart, and Payment Receipt form",
      },
      {
        id: "pembelian",
        src: "/hero/interface-pembelian.jpg",
        alt: "MyERP Plus Interface: Purchase Order form, PO list, PO print view, and Order vs Purchase chart",
      },
    ],
  },
  trial: {
    formUrl: "https://id.nobox.ai/form/814643571307269-17",
  },
  dokumen: {
    metaTitle: "Learn MyERP Plus Easily",
    metaDescription:
      "Download enterprise MyERP Plus flowcharts, explore module workflow stages, and watch step by step video tutorials.",
    title: "Learn MyERP Plus Easily",
    description:
      "Download complete flowchart documents, explore every MyERP Plus module workflow, and watch concise video guides.",
    categoryTablistLabel: "Filter document category",
    allResourcesLabel: "All Resources",
    flowchartTabLabel: "Flowcharts & Docs",
    videoTabLabel: "Video Tutorials",
    documentCaption: "Full Document",
    flowchartTitle: "Flowchart per Module",
    flowchartDescription:
      "Select a module to inspect its workflow diagram and step by step explanation.",
    zoomLabel: "Zoom",
    zoomAriaLabel: "Zoom diagram",
    diagramDownloadLabel: "Download Diagram",
    stepsTitle: "Workflow Stages",
    stepsDescription: "Summary of every stage shown in the diagram above.",
  },
  videoTutorial: {
    title: "MyERP Video Tutorials",
    description:
      "Learn how to operate every MyERP module through concise, easy to follow video guides.",
    allModulesLabel: "All Modules",
    filterAriaLabel: "Filter videos by module",
    countText: "{shown} of {total} videos",
    playLabel: "Play video",
    emptyTitle: "No videos available yet",
    emptyText: "Tutorial videos are being prepared. Please check back soon.",
    ctaTitle: "Need guidance using an ERP module?",
    ctaText:
      "Our team is ready to walk through the modules that match your business workflow.",
    ctaButton: "Schedule Demo",
    items: [
      {
        id: "tutorial-penjualan-dasar",
        url: "https://youtu.be/fD_Q1zazW_E",
        title: "Creating Sales Orders and Invoices",
        description:
          "Step-by-step flow from creating a sales order to issuing an invoice.",
        module: "Sales",
        comingSoon: true,
      },
      {
        id: "tutorial-penjualan-laporan",
        url: "https://youtu.be/fD_Q1zazW_E",
        title: "Reading Sales Reports",
        description:
          "How to review sales summaries and detailed breakdowns per period.",
        module: "Sales",
        comingSoon: true,
      },
      {
        id: "tutorial-pembelian-dasar",
        url: "https://youtu.be/fD_Q1zazW_E",
        title: "Procurement Workflow",
        description:
          "From purchase request through warehouse goods receipt.",
        module: "Purchasing",
        comingSoon: true,
      },
      {
        id: "tutorial-inventori-dasar",
        url: "https://youtu.be/fD_Q1zazW_E",
        title: "Managing Multi-Location Inventory",
        description:
          "Monitor and transfer stock across warehouses in real time.",
        module: "Inventory",
        comingSoon: true,
      },
      {
        id: "tutorial-distribusi-dasar",
        url: "https://youtu.be/fD_Q1zazW_E",
        title: "Managing Shipments and Distribution",
        description:
          "Coordinate delivery schedules, delivery notes, and goods receipt status.",
        module: "Distribution",
        comingSoon: true,
      },
      {
        id: "tutorial-aset-dasar",
        url: "https://youtu.be/fD_Q1zazW_E",
        title: "Managing Fixed Assets and Depreciation",
        description:
          "Record company assets, track location transfers, and calculate depreciation.",
        module: "Assets",
        comingSoon: true,
      },
    ],
  },
  tentangPerusahaan: {
    badge: "ABOUT MYERP PLUS",
    title: "Cloud Based ERP Built to Drive Business Excellence",
    subtitle:
      "Making company operations simpler, faster, and more accurate so your team can focus on growth.",
    metaItems: [
      { label: "PLATFORM", value: "Cloud & Web Based" },
      {
        label: "CORE FOCUS",
        value: "Finance, Inventory, Purchasing, Sales, Production & Assets",
      },
      { label: "APPROACH", value: "Industry Standards & Customization" },
    ],
    navTitle: "Contents",
    navHint: "Click a section to jump or scroll the page",
    sections: [
      {
        id: "tentang-kami",
        number: "01",
        navLabel: "About MyERP Plus",
        heading: "About MyERP Plus",
        lead: "MyERP Plus is a cloud based ERP system designed to help businesses manage operational processes with speed, accuracy, and full integration.",
        paragraphs: [
          "Focused on finance & accounting, warehouse & inventory, purchase management, sales & distribution, production management, and fixed assets, MyERP Plus brings a more structured way of working.",
          "Every transaction is designed to connect seamlessly so business owners and management can monitor operational and financial health without repetitive manual recaps.",
        ],
        highlights: [
          {
            title: "End-to-End Integration",
            description:
              "Connects procurement, warehouse stock, sales, production, fixed assets, and financial bookkeeping.",
          },
          {
            title: "Built for Growth",
            description:
              "Eliminates repetitive administrative work so teams can prioritize strategy and business expansion.",
          },
        ],
      },
      {
        id: "visi-misi",
        number: "02",
        navLabel: "Vision & Mission",
        heading: "Vision & Mission",
        lead: "Accelerating operational transformation through reliable, intuitive management information systems aligned with real business needs.",
        vision: {
          title: "Vision",
          description:
            "To be a trusted cloud ERP partner creating competitive advantage and supporting sustainable growth across industries.",
        },
        missions: [
          {
            title: "Streamline Business Processes",
            description:
              "Deliver a centralized system that makes finance, inventory, purchasing, sales, and production faster and more accurate.",
          },
          {
            title: "Deliver Real Time Information Access",
            description:
              "Ensure operational data is available on time without manual consolidation to support confident decisions.",
          },
          {
            title: "Adapt to Unique Company Needs",
            description:
              "Support custom modules and reports so the system stays relevant to each organization’s specific workflows.",
          },
        ],
      },
      {
        id: "cakupan-modul",
        number: "03",
        navLabel: "Module Coverage",
        heading: "Module & Service Coverage",
        lead: "A complete suite of core and sector-specific modules supporting diverse business models.",
        modules: [
          "Finance & Accounting",
          "Inventory & Warehouse",
          "Purchase Management",
          "Sales & Distribution Management",
          "Production Management",
          "Fixed Asset",
          "Point of Sales (POS)",
          "Clinics & Hospitals",
          "Schools & Universities",
        ],
        customizationNote:
          "Beyond standard modules, our team works closely with you to tailor transaction flows, document formats, and custom reports.",
      },
      {
        id: "tim-kami",
        number: "04",
        navLabel: "Our Team",
        heading: "Our Team",
        lead: "Meet the team behind the development and implementation support of MyERP Plus.",
        members: [
          {
            name: "Fatkul Amri",
            role: "Founder & CEO",
            bio: "Leads product vision and cloud ERP development to help enterprises achieve operational efficiency.",
            avatar: "/images/amri-small-1-min.jpg",
          },
          {
            name: "Kundini Suparno",
            role: "Chief Finance Officer",
            bio: "Experienced in managing finance, accounting, and tax operations across multiple companies.",
            avatar: "/images/dini-small-1-min.jpg",
          },
          {
            name: "Adi Prasetiyo",
            role: "Chief Marketing Officer",
            bio: "Supporting solution development, aligning client needs, and driving smooth system implementation.",
            avatar: "/images/team-dummy.png",
          },
        ],
      },
    ],
    cta: {
      title: "Consult With the MyERP Plus Team",
      description:
        "Discuss your business workflows, module needs, or customization plans with our team.",
      primaryButton: "Schedule Demo / Trial",
      secondaryLabel: "Contact Us",
      secondaryHref: "/kontak",
    },
  },
  mengapaMyerpPlus: {
    badge: "WHY MYERP PLUS",
    title: "Smooth Growth Powered by an Integrated & Reliable System",
    subtitle:
      "Scale your business with confidence using cloud based ERP, an intuitive interface, and tailored customization for your operational workflows.",
    primaryCtaLabel: "Schedule Demo / Trial",
    reasons: [
      {
        id: "real-time-cloud",
        tag: "REAL-TIME CLOUD",
        title: "Always On Time with Cloud-Based Access",
        description:
          "In a fast-moving business landscape, delayed data slows decisions. With cloud technology, data is available in real time without manual syncing or consolidation.",
        imageSrc: "/images/mengapa-cloud.png",
        imageAlt: "Illustration of real-time cloud access in MyERP Plus",
      },
      {
        id: "user-friendly",
        tag: "INTUITIVE",
        title: "User-Friendly for Every Team Member",
        description:
          "Designed clearly so every team member can understand and operate the system comfortably, even without deep accounting or IT backgrounds.",
        imageSrc: "/images/mengapa-intuitif1.png",
        imageAlt: "Illustration of the intuitive MyERP Plus user interface",
      },
      {
        id: "kustomisasi-fleksibel",
        tag: "FLEXIBLE",
        title: "Customization Tailored to Your Needs",
        description:
          "Every enterprise has distinct workflows. MyERP Plus provides customization services including bespoke modules and reports aligned with your business vision.",
        imageSrc: "/images/mengapa-kustomisasi.png",
        imageAlt: "Illustration of custom modules and reports tailored to workflows",
      },
    ],
    cta: {
      title: "Ready to Optimize Your Business Operations?",
      description:
        "Discuss your workflows, module needs, or customization roadmap with the MyERP Plus team.",
      primaryButton: "Schedule Demo / Trial",
      secondaryLabel: "Contact Us",
      secondaryHref: "/kontak",
    },
  },
  faq: {
    metaTitle: "FAQ & Help Center",
    metaDescription:
      "Answers to frequently asked questions about MyERP Plus: benefits, modules, capabilities, customization, and cost efficiency.",
    title: "FAQ & Help Center",
    description:
      "Find answers to common questions about MyERP Plus, or explore additional help resources below.",
    searchPlaceholder: "Search questions (e.g., modules, pricing, customization)...",
    searchAriaLabel: "Search questions",
    clearSearchLabel: "Clear search",
    countText: "Showing {shown} of {total} questions",
    filterAriaLabel: "Filter question category",
    allCategoriesLabel: "All",
    expandAllLabel: "Expand all",
    collapseAllLabel: "Collapse all",
    emptyTitle: "No matching questions found",
    emptyText:
      "Try a different keyword, or contact our team for questions not listed here.",
    resetButton: "Reset search",
    categories: [
      { id: "umum", label: "General" },
      { id: "fitur", label: "Features & Modules" },
      { id: "layanan", label: "Services & Pricing" },
    ],
    items: [
      {
        id: "apa-itu-myerp-plus",
        category: "umum",
        question: "What is MyERP Plus?",
        answer:
          "MyERP Plus is a web based Enterprise Resource Planning (ERP) solution for managing core business operations including finance & accounting, inventory & warehouse, purchasing, sales & distribution, fixed assets, production, and more built for speed, clarity, and accuracy.",
      },
      {
        id: "manfaat-utama",
        category: "umum",
        question: "What are the main benefits of using MyERP Plus?",
        answer:
          "MyERP Plus streamlines transaction recording and calculations, enables anywhere access, and improves financial visibility while reducing manual labor and operational costs through workflow automation.",
      },
      {
        id: "pengetahuan-akuntansi",
        category: "umum",
        question: "Do users need deep accounting knowledge to use MyERP Plus?",
        answer:
          "No. MyERP Plus is designed for broad usability with an intuitive interface and automated journal posting, allowing teams and business owners to operate confidently without memorizing accounting formulas.",
      },
      {
        id: "analisis-data",
        category: "fitur",
        question: "How does MyERP Plus simplify data analysis and reporting?",
        answer:
          "MyERP Plus provides accessible built in analytics and operational statistics so management can gain actionable visibility into business performance anytime.",
      },
      {
        id: "fasilitas-lengkap",
        category: "fitur",
        question: "What enterprise capabilities are included in MyERP Plus?",
        answer:
          "Included capabilities span data analytics, multi-currency transactions, multi-location warehouse management, role-based multi-user access, multi-project/cost-center tracking, and product bundling/unbundling.",
      },
      {
        id: "multi-pengguna",
        category: "fitur",
        question: "How does multi-user access support team collaboration?",
        answer:
          "Multi-user role-based access lets every team member collaborate in real time while restricting menus, reports, and approvals to their assigned responsibilities.",
      },
      {
        id: "modul-tersedia",
        category: "fitur",
        question: "Which modules are available in MyERP Plus?",
        answer:
          "MyERP Plus includes Finance & Accounting, Inventory & Warehouse, Purchase Management, Sales & Distribution, Fixed Asset, Production, Clinic & Hospital, School & University, and Point of Sales (POS).",
      },
      {
        id: "kustomisasi",
        category: "layanan",
        question: "Does MyERP Plus offer customization for unique workflows?",
        answer:
          "Yes. We provide customization services including bespoke modules, approval flows, and custom reports tailored to your organization’s operational requirements.",
      },
      {
        id: "hemat-biaya",
        category: "layanan",
        question: "How does MyERP help reduce accounting system costs?",
        answer:
          "MyERP lowers total operational cost compared to fragmented manual processes by reducing repetitive data entry, reconciliation hours, and administrative overhead.",
      },
    ],
    helpTitle: "Help Center",
    helpDescription: "Need more assistance? Choose one of the resources below.",
    helpCards: [
      {
        id: "docs",
        icon: "docs",
        title: "Documentation",
        description: "Download flowcharts and module documentation assets.",
        href: "/dokumen",
      },
      {
        id: "video",
        icon: "video",
        title: "Video Tutorials",
        description: "Watch product demos and module walkthrough tutorials.",
        href: "/dokumen#video-tutorial",
      },
      {
        id: "contact",
        icon: "contact",
        title: "Contact Us",
        description: "Consult directly with the MyERP Plus team.",
        href: "/kontak",
      },
    ],
    ctaTitle: "Still Have Questions?",
    ctaText:
      "Our team is ready to answer your questions. Reach out to us or try MyERP Plus directly.",
    ctaPrimaryLabel: "30-Day Free Trial",
    ctaSecondaryLabel: "Contact Us",
    ctaSecondaryHref: "/kontak",
  },
  articles: {
    metaTitle: "Guides & Articles - MyERP Plus",
    metaDescription:
      "Business operational insights, process integrity, inventory control, and integrated financial management with MyERP Plus.",
    heading: "All Guides & Articles",
    searchPlaceholder: "Search guides, articles, or operational topics...",
    categories: ARTIKEL_CATEGORIES,
    items: ARTIKEL_DATA,
  },
};
