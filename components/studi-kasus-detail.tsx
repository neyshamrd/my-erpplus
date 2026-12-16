"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Factory,
} from "lucide-react";
import { getSiteConfig } from "@/lib/content-data";
import { clientProfilesEn } from "@/lib/content/client-profiles-en";
import { localizePath, type Locale } from "@/lib/i18n";

type StudiKasusData = {
  sectorName: string;
  badge: string;
  title: string;
  description: string;
  capacityText: string;
  stats: { value: string; label: string }[];
  challenges: string[];
  solutions: string[];
  modules: string[];
};

type TrustClientItem = {
  id: string;
  slug: string;
  name: string;
  companyName?: string;
  industry: string;
  logoSrc?: string;
  caseStudySlugs?: string[];
};

type StudiKasusConfig = {
  sectorBarLabel: string;
  challengesTitle: string;
  solutionsTitle: string;
  modulesLabel: string;
  ctaButton: string;
  items: Record<string, StudiKasusData | undefined>;
};

type StudiKasusDetailProps = {
  slug: string;
  locale?: Locale;
};

/* -------------------------------------------------------------------------- */
/*  Teks UI yang tidak berasal dari siteConfig (per bahasa)                   */
/* -------------------------------------------------------------------------- */

type UiText = {
  usersTitle: (sectorName: string) => string;
  usersCount: (count: number) => string;
};

const UI_TEXT: Record<Locale, UiText> = {
  id: {
    usersTitle: (sectorName) => `Pengguna ${sectorName}`,
    usersCount: () => "Pengguna",
  },
  en: {
    usersTitle: (sectorName) => `${sectorName} Users`,
    usersCount: (count) => (count === 1 ? "User" : "Users"),
  },
};

// Font monospace untuk angka (sama dengan testimoni.tsx)
const monoFont =
  "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

// Lebar konten utama
const containerClass = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

// Marquee hanya dipakai jika jumlah klien di sektor >= nilai ini.
// Di bawah itu, kartu tampil statis agar perusahaan yang sama tidak terlihat berulang.
// Ubah ke 1 jika ingin selalu memakai marquee.
const MARQUEE_MIN_CLIENTS = 4;
// Jumlah kartu minimal dalam satu set agar marquee tidak punya celah di layar lebar
const MIN_CARDS_PER_SET = 8;
// Durasi animasi per kartu (detik), supaya kecepatan jalan tetap konstan
const SECONDS_PER_CARD = 5;

// Menyimpan studi kasus yang terakhir aktif, supaya indikator menu bisa
// meluncur dari posisi lama ke posisi baru saat berpindah halaman
let lastActiveSlug: string | null = null;

// Pemetaan kata kunci nama modul (ID & EN) ke slug rute modul (/modul/<slug>)
const MODULE_ROUTE_MAP: { slug: string; keywords: string[] }[] = [
  {
    slug: "manufaktur",
    keywords: ["manufaktur", "produksi", "manufacturing", "production", "bom"],
  },
  {
    slug: "inventaris",
    keywords: [
      "inventaris",
      "inventori",
      "persediaan",
      "gudang",
      "inventory",
      "warehouse",
      "stock",
      "stok",
    ],
  },
  {
    slug: "pembelian",
    keywords: ["pembelian", "pengadaan", "purchasing", "purchase", "procurement"],
  },
  {
    slug: "penjualan",
    keywords: ["penjualan", "distribusi", "sales", "distribution"],
  },
  {
    slug: "finansial",
    keywords: ["finansial", "keuangan", "akuntansi", "finance", "accounting"],
  },
  {
    slug: "aset",
    keywords: ["aset", "asset", "fixed asset"],
  },
];

function resolveModuleHref(moduleName: string, locale: Locale): string {
  const normalized = moduleName.toLowerCase();

  for (const entry of MODULE_ROUTE_MAP) {
    const matched = entry.keywords.some((kw) => normalized.includes(kw));
    if (matched) {
      return localizePath(`/modul/${entry.slug}`, locale);
    }
  }

  return localizePath("/#modul", locale);
}

/**
- Menyesuaikan data klien dengan `locale` aktif (mengambil `industry` & `name`
- dari `clientProfilesEn.items` bila `locale === "en"`).
 */
function resolveLocalizedClients(
  clients: TrustClientItem[],
  locale: Locale
): TrustClientItem[] {
  if (locale !== "en") return clients;

  const enItems =
    (clientProfilesEn.items as unknown as Record<
      string,
      Partial<TrustClientItem> | undefined
    >) ?? {};

  return clients.map((client) => {
    const enMatch = enItems[client.slug];
    if (!enMatch) return client;

    return {
      ...client,
      name: enMatch.companyName ?? enMatch.name ?? client.name,
      industry: enMatch.industry ?? client.industry,
      logoSrc: enMatch.logoSrc ?? client.logoSrc,
      caseStudySlugs: enMatch.caseStudySlugs ?? client.caseStudySlugs,
    };
  });
}

// Hanya mengambil klien yang eksplisit terdaftar pada caseStudySlugs studi kasus ini
function getMatchingClients(
  slug: string,
  trustClients: TrustClientItem[]
): TrustClientItem[] {
  return trustClients.filter((client) =>
    client.caseStudySlugs?.includes(slug)
  );
}

/** Mengulang daftar sampai minimal MIN_CARDS_PER_SET kartu */
function buildSet(list: TrustClientItem[]): TrustClientItem[] {
  if (list.length === 0) return [];
  const result: TrustClientItem[] = [];
  while (result.length < MIN_CARDS_PER_SET) {
    result.push(...list);
  }
  return result;
}

/* -------------------------------------------------------------------------- */
/*  Navigasi antar studi kasus (indikator meluncur + auto-center)             */
/* -------------------------------------------------------------------------- */

type SubNavSector = { id: string; title: string; href: string };

type IndicatorBox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function StudiKasusSubNav({
  items,
  activeId,
  label,
}: {
  items: SubNavSector[];
  activeId: string;
  label: string;
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<IndicatorBox | null>(null);
  const [animate, setAnimate] = useState<boolean>(false);

  const measure = useCallback((id: string): IndicatorBox | null => {
    const el = tabRefs.current[id];
    if (!el) return null;
    return {
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
    };
  }, []);

  // Geser daftar menu agar tab aktif berada di tengah
  const centerTab = useCallback((id: string, smooth: boolean) => {
    const box = scrollRef.current;
    const el = tabRefs.current[id];
    if (!box || !el) return;
    const target = el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2;
    box.scrollTo({
      left: Math.max(0, target),
      behavior: smooth ? "smooth" : "auto",
    });
  }, []);

  // Luncurkan indikator secara mulus sebelum browser melukis frame berikutnya
  useIsomorphicLayoutEffect(() => {
    const previousId = lastActiveSlug;
    const to = measure(activeId);
    if (!to) return;

    const from =
      previousId && previousId !== activeId ? measure(previousId) : null;

    if (previousId && from) {
      centerTab(previousId, false);
      setAnimate(false);
      setIndicator(from);

      let rafId = 0;
      rafId = requestAnimationFrame(() => {
        setAnimate(true);
        setIndicator(to);
        centerTab(activeId, true);
      });

      lastActiveSlug = activeId;
      return () => cancelAnimationFrame(rafId);
    }

    setAnimate(false);
    setIndicator(to);
    centerTab(activeId, false);
    lastActiveSlug = activeId;
  }, [activeId, measure, centerTab]);

  // Hitung ulang posisi indikator saat ukuran layar berubah
  useEffect(() => {
    const handleResize = () => {
      const box = measure(activeId);
      if (!box) return;
      setAnimate(false);
      setIndicator(box);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeId, measure]);

  const fadeMask =
    "linear-gradient(to right, transparent 0, #000 20px, #000 calc(100% - 20px), transparent 100%)";

  const splitIndex = Math.ceil(items.length / 2);
  const rows = [items.slice(0, splitIndex), items.slice(splitIndex)];

  return (
    <nav aria-label={label} className={`${containerClass} pt-5`}>
      <div className="flex items-center gap-3">
        <span className="hidden shrink-0 text-xs font-bold text-slate-900 sm:block">
          {label}
        </span>

        <div
          ref={scrollRef}
          className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
        >
          <div className="relative flex w-max flex-col gap-1 px-5 py-1">
            {/* Indikator aktif yang meluncur mulus antar tab */}
            {indicator && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 rounded-lg bg-[#005FB1] shadow-sm shadow-[#005FB1]/25 will-change-transform"
                style={{
                  width: indicator.width,
                  height: indicator.height,
                  transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
                  transition: animate
                    ? "transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1), width 360ms cubic-bezier(0.2, 0.8, 0.2, 1), height 360ms cubic-bezier(0.2, 0.8, 0.2, 1)"
                    : "none",
                }}
              />
            )}

            {rows.map((row, rowIndex) => (
              <div key={rowIndex} className="flex items-center gap-1">
                {row.map((sector) => {
                  const isActive = sector.id === activeId;
                  return (
                    <Link
                      key={sector.id}
                      ref={(el) => {
                        tabRefs.current[sector.id] = el;
                      }}
                      href={sector.href}
                      prefetch
                      aria-current={isActive ? "page" : undefined}
                      className={`relative z-10 shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-[11px] font-semibold transition-colors duration-200 ${
                        isActive
                          ? `text-white ${indicator ? "" : "bg-[#005FB1]"}`
                          : "text-slate-600 hover:bg-[#005FB1]/[0.07] hover:text-[#004c91]"
                      }`}
                    >
                      {sector.title}
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  Pembungkus animasi masuk (hanya saat halaman/sektor berganti)             */
/* -------------------------------------------------------------------------- */

function Reveal({
  delay = 0,
  children,
}: {
  delay?: number;
  children: React.ReactNode;
}) {
  const step = delay > 0 ? Math.min(Math.ceil(delay / 60), 5) : undefined;
  return (
    <div data-reveal data-reveal-delay={step}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Kartu perusahaan (klik langsung ke halaman profil pelanggan)              */
/* -------------------------------------------------------------------------- */

function SectorClientCard({
  client,
  focusable,
  locale,
}: {
  client: TrustClientItem;
  focusable: boolean;
  locale: Locale;
}) {
  return (
    <Link
      href={localizePath(`/pelanggan/${client.slug}`, locale)}
      tabIndex={focusable ? undefined : -1}
      className="group relative flex h-[116px] w-[208px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 shadow-[0_1px_4px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#005FB1]/40 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005FB1]/40"
    >
      <ArrowUpRight className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-slate-300 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#005FB1]" />

      <div className="flex h-9 items-center justify-center">
        {client.logoSrc ? (
          <Image
            src={client.logoSrc}
            alt={client.name}
            width={120}
            height={36}
            className="h-9 w-auto object-contain"
          />
        ) : (
          <span className="text-xs font-extrabold text-slate-800">
            {client.name.slice(0, 3)}
          </span>
        )}
      </div>

      <span className="w-full truncate text-center text-[11px] font-semibold text-slate-800 group-hover:text-[#004c91]">
        {client.name}
      </span>

      <span className="inline-flex max-w-full items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-600 transition-colors group-hover:bg-[#005FB1]/10 group-hover:text-[#004c91]">
        <span className="truncate">{client.industry}</span>
      </span>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section: Pengguna di sektor ini (marquee berjalan)                        */
/* -------------------------------------------------------------------------- */

function SectorClientMarquee({
  sectorName,
  clients,
  locale,
}: {
  sectorName: string;
  clients: TrustClientItem[];
  locale: Locale;
}) {
  if (clients.length === 0) return null;

  const t = UI_TEXT[locale];
  const clientCount = clients.length;
  const useMarquee = clientCount >= MARQUEE_MIN_CLIENTS;
  const setItems = buildSet(clients);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <style>{`
        @keyframes myerp-sector-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.3333%); }
        }
        .myerp-sector-track {
          animation: myerp-sector-marquee 40s linear infinite;
          will-change: transform;
        }
        .myerp-sector-wrap:hover .myerp-sector-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .myerp-sector-track { animation: none; }
          .myerp-sector-wrap { overflow-x: auto; }
        }
      `}</style>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-[#005FB1]" />
          <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
            {t.usersTitle(sectorName)}
          </h2>
        </div>

        <span
          aria-live="polite"
          className="inline-flex items-center rounded-full border border-[#005FB1]/25 bg-[#005FB1]/[0.07] px-3 py-1 text-[11px] font-semibold text-[#005FB1]"
        >
          <span className="mr-1 font-bold" style={{ fontFamily: monoFont }}>
            {clientCount}
          </span>
          {t.usersCount(clientCount)}
        </span>
      </div>

      {useMarquee ? (
        <div className="myerp-sector-wrap relative mt-4 w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-16" />

          <div
            className="myerp-sector-track flex w-max py-1"
            style={{
              animationDuration: `${setItems.length * SECONDS_PER_CARD}s`,
            }}
          >
            {[0, 1, 2].map((setIndex) => (
              <div
                key={`sector-set-${setIndex}`}
                className="flex shrink-0 items-center gap-4 pr-4"
                aria-hidden={setIndex > 0 ? true : undefined}
              >
                {setItems.map((client, itemIndex) => (
                  <SectorClientCard
                    key={`${setIndex}-${itemIndex}-${client.id}`}
                    client={client}
                    focusable={setIndex === 0}
                    locale={locale}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap justify-center gap-4">
          {clients.map((client) => (
            <SectorClientCard
              key={client.id}
              client={client}
              focusable
              locale={locale}
            />
          ))}
        </div>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Halaman detail studi kasus                                                */
/* -------------------------------------------------------------------------- */

export function StudiKasusDetail({ slug, locale = "id" }: StudiKasusDetailProps) {
  const config = getSiteConfig(locale) as unknown as {
    studiKasusDetail: StudiKasusConfig;
    trust: { clients?: TrustClientItem[] };
    trial: { formUrl: string };
  };
  const labels = config.studiKasusDetail;
  // Data detail semua studi kasus, dicari berdasarkan slug
  const detailItems = labels.items;
  // Daftar klien dari siteConfig yang disesuaikan dengan locale aktif
  const trustClients = resolveLocalizedClients(
    config.trust.clients ?? [],
    locale
  );
  const detail = detailItems[slug];

  // Daftar sektor untuk topbar, diambil dari data detail studi kasus
  const subNavSectors: SubNavSector[] = Object.entries(detailItems)
    .filter(([, item]) => Boolean(item))
    .map(([id, item]) => ({
      id,
      title: item!.sectorName,
      href: localizePath(`/studi-kasus/${id}`, locale),
    }));

  if (!detail) return null;

  const matchingClients = getMatchingClients(slug, trustClients);
  const hasClients = matchingClients.length > 0;

  // 4 kartu: 4 kolom di desktop; 3 kartu: 3 kolom
  const statCols =
    detail.stats.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3";
  const statSize =
    detail.stats.length >= 4 ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl";

  return (
    <main className="relative isolate w-full overflow-x-clip bg-[#f8fbff] pt-16 sm:pt-20">
      <style>{`
        /* Animasi masuk lembut saat berpindah studi kasus */
        @keyframes myerp-modul-reveal {
          from { opacity: 0; transform: translate3d(0, 10px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .myerp-modul-reveal {
          animation: myerp-modul-reveal 480ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .myerp-modul-reveal { animation: none; }
        }
      `}</style>

      {/* Topbar Pilih Sektor */}
      <StudiKasusSubNav
        items={subNavSectors}
        activeId={slug}
        label={labels.sectorBarLabel}
      />

      {/* key={slug} memastikan animasi masuk berjalan ulang di tiap studi kasus */}
      <div
        key={slug}
        className={`${containerClass} space-y-10 pb-16 pt-5 sm:space-y-12 sm:pt-6`}
      >
        {/* Hero gelap */}
        <Reveal>
          <section className="rounded-2xl bg-[#0B132B] p-6 transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(15,23,42,0.25)] motion-reduce:transition-none sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4ea3ef]/30 bg-[#005FB1]/10 px-3 py-1 text-[11px] font-semibold text-[#b5d9fa]">
              <Factory className="h-3 w-3" />
              {detail.badge}
            </span>

            <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              {detail.title}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200">
              {detail.description}
            </p>

            <p className="mt-6 flex items-center gap-2 text-xs text-slate-300">
              <Activity className="h-3.5 w-3.5 shrink-0 text-slate-300" />
              {detail.capacityText}
            </p>
          </section>
        </Reveal>

        {/* Metrik: font monospace seperti testimoni.tsx */}
        <Reveal delay={60}>
          <section className={`grid grid-cols-1 gap-4 ${statCols}`}>
            {detail.stats.map((stat) => (
              <div
                key={stat.label}
                className="group relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white px-4 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#005FB1]/40 hover:shadow-[0_16px_32px_-14px_rgba(0,95,177,0.3)] active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#005FB1] to-sky-400 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                />
                <p
                  className={`font-bold tracking-tight text-[#005FB1] ${statSize}`}
                  style={{ fontFamily: monoFont }}
                >
                  {stat.value}
                </p>
                <p className="mt-2 text-[11px] font-semibold text-slate-800 transition-colors duration-300 group-hover:text-[#004c91]">
                  {stat.label}
                </p>
              </div>
            ))}
          </section>
        </Reveal>

        {/* Bottleneck dan solusi */}
        <Reveal delay={120}>
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-6 sm:p-7">
              <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-rose-900 sm:text-2xl">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                {labels.challengesTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {detail.challenges.map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                    <p className="text-xs leading-relaxed text-rose-900">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-7">
              <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-emerald-900 sm:text-2xl">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                {labels.solutionsTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {detail.solutions.map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <p className="text-xs leading-relaxed text-emerald-900">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>

        {/* Pengguna di sektor ini (marquee berjalan, klik menuju profil pelanggan) */}
        {hasClients && (
          <Reveal delay={180}>
            <SectorClientMarquee
              sectorName={detail.sectorName}
              clients={matchingClients}
              locale={locale}
            />
          </Reveal>
        )}

        {/* Modul inti dan ajakan diskusi */}
        <Reveal delay={hasClients ? 240 : 180}>
          <section className="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-[#005FB1]/20 bg-gradient-to-r from-white via-[#f3f8fe] to-[#e6f1fc] p-6 shadow-[0_18px_40px_-24px_rgba(0,95,177,0.35)] transition-all duration-300 hover:border-[#005FB1]/35 hover:shadow-[0_22px_46px_-22px_rgba(0,95,177,0.4)] motion-reduce:transition-none sm:p-8 md:flex-row md:items-center md:justify-between">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#005FB1]/[0.08] blur-2xl"
            />

            <div className="relative z-10">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#005FB1]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#005FB1]" />
                {labels.modulesLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {detail.modules.map((mod) => (
                  <Link
                    key={mod}
                    href={resolveModuleHref(mod, locale)}
                    className="group/chip inline-flex items-center gap-1 rounded-full border border-[#005FB1]/20 bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0B132B] shadow-2xs transition-colors duration-200 hover:border-[#005FB1]/50 hover:bg-[#005FB1] hover:text-white"
                  >
                    <span>{mod}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#005FB1] transition-transform duration-200 group-hover/chip:-translate-y-0.5 group-hover/chip:translate-x-0.5 group-hover/chip:text-white" />
                  </Link>
                ))}
              </div>
            </div>

            <a
              href={config.trial.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative z-10 inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#005FB1] px-5 py-3 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#004c91] hover:shadow-[0_12px_24px_-8px_rgba(0,95,177,0.55)] active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              <span>{labels.ctaButton}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </section>
        </Reveal>
      </div>
    </main>
  );
}