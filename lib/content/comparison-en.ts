import type {
  ComparisonConfig,
  ComparisonRow,
  IndustrySolutionKey,
  ModuleSolutionKey,
} from "./comparison";

type ModuleVariantEn = Partial<Pick<ComparisonRow, "label" | "before" | "after">>;

type ModuleComparisonSpecEn = {
  baseRow: ComparisonRow;
  industryVariants?: Partial<Record<IndustrySolutionKey, ModuleVariantEn>>;
};

export const DEFAULT_COMPARISON_META_EN: Omit<ComparisonConfig, "rows"> = {
  sectionTitle: "Before vs After Using MyERP Plus",
  sectionSubtitle:
    "Direct comparison of operational efficiency impact before and after integrating MyERP Plus into business workflows.",
  beforeBadge: "Before MyERP Plus",
  afterBadge: "After MyERP Plus",
  hint: "Drag the center divider to compare",
};

export const SIX_MODULE_COMPARISONS_EN: Record<
  ModuleSolutionKey,
  ModuleComparisonSpecEn
> = {
  finansial: {
    baseRow: {
      icon: "finance",
      label: "General Ledger, Tax & Financial Reports",
      before:
        "Journals, tax recaps, and financial statements are compiled manually and prone to discrepancies",
      after:
        "General Ledger, tax, and financial reports are centralized & available in real time",
    },
    industryVariants: {
      jasa: {
        label: "Accounting Records, Tax & Reporting",
        before:
          "Journal recaps, tax requirements, and financial reports are compiled manually per period",
        after:
          "Real-time journals, tax, and financial reports are more orderly & easier to review",
      },
      distribusi: {
        label: "Financial Journals, Tax & AP/AR Control",
        before:
          "Transaction journal reconciliation, tax, and payable/receivable positions require manual recaps",
        after:
          "Automated journals, AP/AR control, tax, and real-time reports are centralized",
      },
      manufaktur: {
        label: "Automated Journals, Tax & Financial Reports",
        before:
          "Preparing transaction journals, tax, and financial statements requires manual recaps",
        after:
          "Automated journals, tax, and real-time financial reports are connected centrally",
      },
    },
  },
  manufaktur: {
    baseRow: {
      icon: "clock",
      label: "Routing, Multi-Level BOM & Automated COGS",
      before:
        "Setting up routing flows, multi-level BOMs, and COGS calculations is still manual",
      after:
        "Routing, multi-level BOMs, and automated COGS are calculated in a more structured way",
    },
    industryVariants: {
      manufaktur: {
        label: "Routing, Multi-Level BOM & Automated COGS",
        before:
          "Calculating multi-level BOMs, routing flows, and production COGS takes time and is prone to variances",
        after:
          "Routing, multi-level BOMs, and automated COGS are tracked more accurately & orderly",
      },
    },
  },
  pembelian: {
    baseRow: {
      icon: "document",
      label: "PR, PO, GRN & PI Flows (Stock & Payables)",
      before:
        "PR, PO, GRN, and PI documents are recorded separately, making stock and payable checks slow",
      after:
        "PR, PO, GRN, and PI flows connect directly to inventory & accounts payable control",
    },
    industryVariants: {
      distribusi: {
        label: "Goods Procurement (PR/PO/GRN/PI) & Payables",
        before:
          "Supplier order status, goods receipts, and accounts payable are checked separately",
        after:
          "PR, PO, GRN, and PI flows link directly to inventory and accounts payable",
      },
      manufaktur: {
        label: "Material Procurement (PR/PO/GRN/PI) & Payables",
        before:
          "Material requests, POs, GRNs, and supplier invoices require manual matching",
        after:
          "PR, PO, GRN, and PI flows connect to material stock and accounts payable",
      },
    },
  },
  penjualan: {
    baseRow: {
      icon: "team",
      label: "SQ, SO, DO, SI Flows (Stock & Receivables)",
      before:
        "SQ, SO, DO, and SI flows must be checked manually and are not unified with stock/receivables",
      after:
        "SQ, SO, DO, and SI flows connect with inventory and receivable monitoring",
    },
    industryVariants: {
      distribusi: {
        label: "Orders, Deliveries (DO/SI) & Receivables",
        before:
          "Coordinating SQ, SO, DO, and SI across deliveries and receivables requires manual recaps",
        after:
          "SQ, SO, DO, and SI flows connect automatically with inventory and receivables",
      },
    },
  },
  inventaris: {
    baseRow: {
      icon: "stock",
      label: "Multi-Warehouse, Lot/Batch & Stock Opname",
      before:
        "Multi-warehouse tracking, lot/batch, and stock opname are prone to discrepancies & delays",
      after:
        "Multi-warehouse stock, lot/batch, and stock opname are more accurate & real time",
    },
    industryVariants: {
      distribusi: {
        label: "Multi-Warehouse Stock, Lot/Batch & Branches",
        before:
          "Balances across warehouses/branches and lot/batch tracking are not optimally synced",
        after:
          "Multi-warehouse, lot/batch, and inter-branch stock movements are monitored in real time",
      },
      manufaktur: {
        label: "Raw Material Stock, Lot/Batch & Stock Opname",
        before:
          "Material lot/batch control, multi-warehouse, and stock opname are often recapped late",
        after:
          "Multi-warehouse, lot/batch, and stock opname are more orderly & accurate",
      },
    },
  },
  aset: {
    baseRow: {
      icon: "report",
      label: "Asset Register, Depreciation Schedules & Valuation",
      before:
        "Asset register data, depreciation schedules, and valuations are recorded separately & easy to miss",
      after:
        "Asset registers, depreciation schedules, and asset valuations are tracked systematically",
    },
  },
};

export const FALLBACK_COMPARISON_ROWS_EN: ComparisonRow[] = [
  {
    icon: "document",
    label: "Transaction Recording",
    before: "Repetitive manual entry across multiple Excel files",
    after: "Single system, centralized recording & more orderly",
  },
  {
    icon: "clock",
    label: "Monthly Closing Time",
    before: "5 - 7 working days at every month-end",
    after: "1 - 2 days, reports ready",
  },
  {
    icon: "team",
    label: "Cross-Department Coordination",
    before: "Manual recaps, data often out of sync",
    after: "Centralized data & accessible across divisions",
  },
  {
    icon: "report",
    label: "Management Reporting",
    before: "Reports compiled manually & often delayed",
    after: "Dashboards & reports available in real time",
  },
];

export const INDUSTRY_SOLUTION_ROWS_EN: Record<
  IndustrySolutionKey,
  ComparisonRow
> = {
  manufaktur: {
    icon: "report",
    label: "Production, Stock & Cost Synchronization",
    before:
      "Tracking raw materials, production processes, and costs requires manual recaps across units",
    after:
      "Production flows, inventory, and costs are better aligned & monitored centrally",
  },
  distribusi: {
    icon: "stock",
    label: "Stock Availability, Delivery & Receivables",
    before:
      "Dispatch stock readiness, deliveries, and customer billing status are checked separately",
    after:
      "Stock availability, deliveries, and receivables are better coordinated & real time",
  },
  jasa: {
    icon: "clock",
    label: "Recap Accuracy, Administration & Reporting",
    before:
      "Compiling transaction recaps, administration, and periodic reports takes considerable time",
    after:
      "Transaction recaps, administration, and reporting are neater & faster to access",
  },
};