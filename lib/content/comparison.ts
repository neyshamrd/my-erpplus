import {
  DEFAULT_COMPARISON_META_EN,
  FALLBACK_COMPARISON_ROWS_EN,
  INDUSTRY_SOLUTION_ROWS_EN,
  SIX_MODULE_COMPARISONS_EN,
} from "./comparison-en";

export type ComparisonRow = {
  icon?: string;
  label: string;
  before: string;
  after: string;
};

export type ComparisonConfig = {
  sectionTitle: string;
  sectionSubtitle: string;
  beforeBadge: string;
  afterBadge: string;
  hint: string;
  rows: ComparisonRow[];
};

export type ComparisonLocale = "id" | "en";

export type IndustrySolutionKey = "manufaktur" | "distribusi" | "jasa";

export type ModuleSolutionKey =
  | "finansial"
  | "manufaktur"
  | "pembelian"
  | "penjualan"
  | "inventaris"
  | "aset";

type ModuleVariant = Partial<Pick<ComparisonRow, "label" | "before" | "after">>;

type ModuleComparisonSpec = {
  aliases: string[];
  baseRow: ComparisonRow;
  industryVariants?: Partial<Record<IndustrySolutionKey, ModuleVariant>>;
};

export type ClientComparisonProfileInput = {
  slug?: string;
  industry?: string;
  usedModules?: Array<
    | string
    | {
        title?: string;
        description?: string;
        href?: string;
      }
  >;
  beforeAfterRows?: ComparisonRow[];
};

export const DEFAULT_COMPARISON_META: Omit<ComparisonConfig, "rows"> = {
  sectionTitle: "Sebelum vs Sesudah Menggunakan MyERP Plus",
  sectionSubtitle:
    "Perbandingan langsung dampak efisiensi operasional sebelum dan sesudah perusahaan mengintegrasikan MyERP Plus ke alur kerja.",
  beforeBadge: "Sebelum MyERP Plus",
  afterBadge: "Sesudah MyERP Plus",
  hint: "Geser garis tengah untuk membandingkan",
};

export const SIX_MODULE_COMPARISONS: Record<
  ModuleSolutionKey,
  ModuleComparisonSpec
> = {
  finansial: {
    aliases: [
      "finansial",
      "akuntansi",
      "keuangan",
      "finance",
      "accounting",
      "/modul/finansial",
      "general ledger",
      "pajak",
      "tax",
    ],
    baseRow: {
      icon: "finance",
      label: "General Ledger, Pajak & Laporan Keuangan",
      before:
        "Jurnal, rekap pajak, dan laporan keuangan disusun manual serta rawan selisih",
      after:
        "General Ledger, pajak, dan laporan keuangan terpusat & tersedia real-time",
    },
    industryVariants: {
      jasa: {
        label: "Pencatatan Akuntansi, Pajak & Laporan",
        before:
          "Rekap jurnal, kebutuhan pajak, dan pelaporan keuangan disusun manual per periode",
        after:
          "Jurnal, pajak, dan laporan keuangan real-time lebih tertib & mudah ditinjau",
      },
      distribusi: {
        label: "Jurnal Keuangan, Pajak & Kontrol Hutang-Piutang",
        before:
          "Rekonsiliasi jurnal transaksi, pajak, serta posisi hutang-piutang butuh rekap manual",
        after:
          "Jurnal otomatis, kontrol hutang-piutang, pajak, dan laporan real-time terpusat",
      },
      manufaktur: {
        label: "Jurnal Otomatis, Pajak & Laporan Keuangan",
        before:
          "Penyusunan jurnal transaksi, pajak, dan laporan keuangan harus direkap manual",
        after:
          "Jurnal otomatis, pajak, dan laporan keuangan real-time terhubung terpusat",
      },
    },
  },
  manufaktur: {
    aliases: [
      "manufaktur",
      "produksi",
      "manufacturing",
      "production",
      "/modul/manufaktur",
      "routing",
      "bom",
      "hpp",
      "cogs",
      "work order",
    ],
    baseRow: {
      icon: "clock",
      label: "Routing, Multi-Level BOM & HPP Otomatis",
      before:
        "Penyusunan alur routing, multi-level BOM, dan kalkulasi HPP masih manual",
      after:
        "Routing, multi-level BOM, dan HPP otomatis terhitung lebih terstruktur",
    },
    industryVariants: {
      manufaktur: {
        label: "Routing, Multi-Level BOM & HPP Otomatis",
        before:
          "Perhitungan multi-level BOM, alur routing, dan HPP produksi memakan waktu serta rawan selisih",
        after:
          "Routing, multi-level BOM, dan HPP otomatis terpantau lebih akurat & tertib",
      },
    },
  },
  pembelian: {
    aliases: [
      "pembelian",
      "rantai pasok",
      "pengadaan",
      "purchasing",
      "procurement",
      "supply chain",
      "/modul/pembelian",
      "pr",
      "po",
      "grn",
      "pi",
      "payables",
    ],
    baseRow: {
      icon: "document",
      label: "Alur PR, PO, GRN & PI (Stok & Hutang)",
      before:
        "Dokumen PR, PO, GRN, dan PI dicatat terpisah sehingga cek stok dan hutang lambat",
      after:
        "Alur PR, PO, GRN, dan PI terhubung langsung dengan stok & kontrol hutang usaha",
    },
    industryVariants: {
      distribusi: {
        label: "Pengadaan Barang (PR/PO/GRN/PI) & Hutang",
        before:
          "Status pemesanan pemasok, penerimaan barang, dan hutang usaha dicek terpisah",
        after:
          "Alur PR, PO, GRN, dan PI terhubung langsung ke stok serta hutang usaha",
      },
      manufaktur: {
        label: "Pengadaan Material (PR/PO/GRN/PI) & Hutang",
        before:
          "Permintaan material, PO, GRN, dan tagihan pemasok butuh pencocokan manual",
        after:
          "Alur PR, PO, GRN, dan PI terhubung ke stok material serta hutang usaha",
      },
    },
  },
  penjualan: {
    aliases: [
      "penjualan",
      "distribusi",
      "sales",
      "billing",
      "/modul/penjualan",
      "sq",
      "so",
      "do",
      "si",
      "receivables",
    ],
    baseRow: {
      icon: "team",
      label: "Alur SQ, SO, DO, SI (Stok & Piutang)",
      before:
        "Alur SQ, SO, DO, dan SI harus dicek manual dan belum menyatu dengan stok/piutang",
      after:
        "Alur SQ, SO, DO, dan SI terhubung dengan stok serta pemantauan piutang",
    },
    industryVariants: {
      distribusi: {
        label: "Pesanan, Pengiriman (DO/SI) & Piutang",
        before:
          "Koordinasi SQ, SO, DO, dan SI antar pengiriman serta piutang butuh rekap manual",
        after:
          "Alur SQ, SO, DO, dan SI terhubung otomatis dengan stok dan piutang",
      },
    },
  },
  inventaris: {
    aliases: [
      "inventaris",
      "gudang",
      "persediaan",
      "inventory",
      "warehouse",
      "/modul/inventaris",
      "multi-warehouse",
      "lot",
      "batch",
      "stock opname",
      "opname",
    ],
    baseRow: {
      icon: "stock",
      label: "Multi-Warehouse, Lot/Batch & Stock Opname",
      before:
        "Pantauan multi-warehouse, lot/batch, dan stock opname rawan selisih & lambat",
      after:
        "Stok multi-warehouse, lot/batch, dan stock opname lebih akurat & real-time",
    },
    industryVariants: {
      distribusi: {
        label: "Stok Multi-Warehouse, Lot/Batch & Cabang",
        before:
          "Saldo antar gudang/cabang serta pelacakan lot/batch belum tersinkron optimal",
        after:
          "Multi-warehouse, lot/batch, dan mutasi stok antar cabang terpantau real-time",
      },
      manufaktur: {
        label: "Stok Bahan Baku, Lot/Batch & Opname",
        before:
          "Kontrol lot/batch material, multi-warehouse, dan stock opname sering terlambat direkap",
        after:
          "Multi-warehouse, lot/batch, dan stock opname lebih tertib & akurat",
      },
    },
  },
  aset: {
    aliases: [
      "aset",
      "aset tetap",
      "manajemen aset tetap",
      "fixed asset",
      "/modul/aset",
      "asset register",
      "depresiasi",
      "depreciation",
      "valuasi",
      "valuation",
    ],
    baseRow: {
      icon: "report",
      label: "Asset Register, Jadwal Depresiasi & Valuasi",
      before:
        "Data asset register, jadwal depresiasi, dan valuasi dicatat terpisah & rawan terlewat",
      after:
        "Asset register, jadwal depresiasi, dan valuasi aset tercatat teratur",
    },
  },
};

export const FALLBACK_COMPARISON_ROWS: ComparisonRow[] = [
  {
    icon: "document",
    label: "Pencatatan Transaksi",
    before: "Input manual berulang di banyak file Excel",
    after: "Satu sistem, pencatatan terpusat & lebih tertib",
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
];

export const INDUSTRY_SOLUTION_ROWS: Record<IndustrySolutionKey, ComparisonRow> = {
  manufaktur: {
    icon: "report",
    label: "Sinkronisasi Produksi, Stok & Biaya",
    before:
      "Pemantauan bahan baku, proses produksi, dan biaya butuh rekap manual antar bagian",
    after:
      "Alur produksi, persediaan, dan biaya lebih selaras serta terpantau terpusat",
  },
  distribusi: {
    icon: "stock",
    label: "Ketersediaan Stok, Pengiriman & Piutang",
    before:
      "Kesiapan stok kirim, pengiriman, dan status tagihan pelanggan dicek terpisah",
    after:
      "Ketersediaan stok, pengiriman, dan piutang lebih terkoordinasi & real-time",
  },
  jasa: {
    icon: "clock",
    label: "Ketepatan Rekap, Administrasi & Laporan",
    before:
      "Penyusunan rekap transaksi, administrasi, dan laporan berkala memakan waktu",
    after:
      "Rekap transaksi, administrasi, dan pelaporan lebih rapi serta cepat diakses",
  },
};

export function resolveIndustrySolution(
  industry?: string
): IndustrySolutionKey | undefined {
  const value = (industry ?? "").toLowerCase().trim();
  if (!value) return undefined;

  if (
    value.includes("jasa") ||
    value.includes("audit") ||
    value.includes("akuntansi") ||
    value.includes("accounting") ||
    value.includes("konsultan") ||
    value.includes("consulting") ||
    value.includes("kap ") ||
    value.includes("training") ||
    value.includes("clinic")
  ) {
    return "jasa";
  }

  if (
    value.includes("distribusi") ||
    value.includes("distributor") ||
    value.includes("dagang") ||
    value.includes("perdagangan") ||
    value.includes("trading") ||
    value.includes("retail") ||
    value.includes("alat kesehatan") ||
    value.includes("medical") ||
    value.includes("laboratorium") ||
    value.includes("laboratory") ||
    value.includes("spare part") ||
    value.includes("sparepart") ||
    value.includes("ekspedisi") ||
    value.includes("logistik") ||
    value.includes("logistics") ||
    value.includes("freight")
  ) {
    return "distribusi";
  }

  if (
    value.includes("manufaktur") ||
    value.includes("manufacturing") ||
    value.includes("produksi") ||
    value.includes("production") ||
    value.includes("pabrik") ||
    value.includes("mesin") ||
    value.includes("machinery") ||
    value.includes("plastik") ||
    value.includes("plastic") ||
    value.includes("keramik") ||
    value.includes("ceramic") ||
    value.includes("logam") ||
    value.includes("metal") ||
    value.includes("copper") ||
    value.includes("textile") ||
    value.includes("tekstil") ||
    value.includes("sepeda") ||
    value.includes("industri") ||
    value.includes("industrial")
  ) {
    return "manufaktur";
  }

  return undefined;
}

export function resolveModuleSolution(
  mod: string | { title?: string; description?: string; href?: string }
): ModuleSolutionKey | undefined {
  const rawText =
    typeof mod === "string"
      ? mod
      : `${mod.href ?? ""} ${mod.title ?? ""} ${mod.description ?? ""}`;
  const normalized = rawText
    .toLowerCase()
    .replace(/^\d+\.\s*/, "")
    .trim();

  if (!normalized) return undefined;

  for (const [key, spec] of Object.entries(SIX_MODULE_COMPARISONS) as [
    ModuleSolutionKey,
    ModuleComparisonSpec,
  ][]) {
    if (
      normalized === key ||
      spec.aliases.some(
        (alias) => normalized === alias || normalized.includes(alias)
      )
    ) {
      return key;
    }
  }

  return undefined;
}

export function getClientComparisonConfig(
  profile?: ClientComparisonProfileInput,
  locale: ComparisonLocale = "id"
): ComparisonConfig {
  const isEn = locale === "en";
  const meta = isEn ? DEFAULT_COMPARISON_META_EN : DEFAULT_COMPARISON_META;
  const activeModules = isEn
    ? SIX_MODULE_COMPARISONS_EN
    : SIX_MODULE_COMPARISONS;
  const activeIndustryRows = isEn
    ? INDUSTRY_SOLUTION_ROWS_EN
    : INDUSTRY_SOLUTION_ROWS;
  const activeFallbackRows = isEn
    ? FALLBACK_COMPARISON_ROWS_EN
    : FALLBACK_COMPARISON_ROWS;

  if (profile?.beforeAfterRows && profile.beforeAfterRows.length > 0) {
    return {
      ...meta,
      rows: profile.beforeAfterRows,
    };
  }

  const industryKey = resolveIndustrySolution(profile?.industry);
  const usedModules = profile?.usedModules ?? [];

  const matchedKeys: ModuleSolutionKey[] = [];
  for (const mod of usedModules) {
    const key = resolveModuleSolution(mod);
    if (key && !matchedKeys.includes(key)) {
      matchedKeys.push(key);
    }
  }

  const rows: ComparisonRow[] = matchedKeys.map((key) => {
    const baseSpec = SIX_MODULE_COMPARISONS[key];
    const localizedSpec = activeModules[key];
    const variant = industryKey
      ? localizedSpec.industryVariants?.[industryKey]
      : undefined;

    return {
      icon: baseSpec.baseRow.icon,
      label: variant?.label ?? localizedSpec.baseRow.label,
      before: variant?.before ?? localizedSpec.baseRow.before,
      after: variant?.after ?? localizedSpec.baseRow.after,
    };
  });

  if (industryKey && rows.length < 5) {
    const industryRow = activeIndustryRows[industryKey];
    if (!rows.some((r) => r.label === industryRow.label)) {
      rows.push(industryRow);
    }
  }

  for (const row of activeFallbackRows) {
    if (rows.length >= 5) break;
    if (!rows.some((r) => r.label === row.label)) {
      rows.push(row);
    }
  }

  return {
    ...meta,
    rows: rows.slice(0, 6),
  };
}