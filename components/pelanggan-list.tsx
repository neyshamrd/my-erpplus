"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  SearchX,
  X,
} from "lucide-react";
import * as contentData from "@/lib/content-data";
import { localizePath, type Locale } from "@/lib/i18n";

type UsedModule = {
  title: string;
  description: string;
  href: string;
};

type ClientProfile = {
  slug: string;
  companyName: string;
  shortName: string;
  industry: string;
  location: string;
  logoSrc?: string;
  headline: string;
  aboutCompany: string;
  highlights: { value: string; label: string }[];
  usedModules: UsedModule[];
};

type SiteConfigShape = typeof contentData.siteConfig;

function resolveSiteConfig(locale: Locale): SiteConfigShape {
  const maybeGetSiteConfig = (
    contentData as unknown as {
      getSiteConfig?: (loc: Locale) => SiteConfigShape | undefined;
    }
  ).getSiteConfig;

  if (typeof maybeGetSiteConfig === "function") {
    return maybeGetSiteConfig(locale) ?? contentData.siteConfig;
  }

  return contentData.siteConfig;
}

const PAGINATION_COPY: Record<
  Locale,
  {
    navLabel: string;
    prevLabel: string;
    nextLabel: string;
    pageLabel: string;
    showing: string;
    of: string;
  }
> = {
  id: {
    navLabel: "Navigasi halaman",
    prevLabel: "Halaman sebelumnya",
    nextLabel: "Halaman berikutnya",
    pageLabel: "Halaman",
    showing: "Menampilkan",
    of: "dari",
  },
  en: {
    navLabel: "Page navigation",
    prevLabel: "Previous page",
    nextLabel: "Next page",
    pageLabel: "Page",
    showing: "Showing",
    of: "of",
  },
};

// ---------------------------------------------------------------------------
// PENGATURAN TAMPILAN DAFTAR (ubah angka di sini)
// Jumlah kartu per halaman = GRID_COLUMNS x GRID_ROWS
// Kolom berlaku di layar lebar (lg ke atas): tablet 2 kolom, mobile 1 kolom.
// Nilai GRID_COLUMNS yang didukung: 2, 3, 4, atau 5.
// ---------------------------------------------------------------------------
const GRID_COLUMNS = 3;
const GRID_ROWS = 3;
const PAGE_SIZE = GRID_COLUMNS * GRID_ROWS;

// Ditulis lengkap agar tidak dihapus Tailwind saat build
const GRID_COLUMNS_CLASS: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

const ALL_INDUSTRIES = "__all__";

function countByIndustry(profiles: ClientProfile[], industry: string): number {
  return profiles.filter((profile) => profile.industry === industry).length;
}

function matchesQuery(profile: ClientProfile, tokens: string[]): boolean {
  if (tokens.length === 0) return true;
  const haystack = [
    profile.companyName,
    profile.shortName,
    profile.industry,
    profile.location,
    profile.headline,
    profile.aboutCompany,
    ...profile.usedModules.map((mod) => mod.title),
  ]
    .join(" ")
    .toLowerCase();
  return tokens.every((token) => haystack.includes(token));
}

type PageItem = number | "gap-start" | "gap-end";

/** Menyusun daftar nomor halaman dengan titik-titik, contoh: 1 … 4 5 6 … 12 */
function getPageItems(current: number, total: number): PageItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  let start = Math.max(2, current - 1);
  let end = Math.min(total - 1, current + 1);

  if (current <= 3) end = Math.min(total - 1, 4);
  if (current >= total - 2) start = Math.max(2, total - 3);

  const items: PageItem[] = [1];
  if (start > 2) items.push("gap-start");
  for (let page = start; page <= end; page += 1) items.push(page);
  if (end < total - 1) items.push("gap-end");
  items.push(total);

  return items;
}

/** Lompat langsung ke paling atas halaman, tanpa animasi gulir */
function jumpToTop() {
  if (typeof window === "undefined") return;
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  root.style.scrollBehavior = previous;
}

/* -------------------------------------------------------------------------- */
/*  Kartu pelanggan (minimalis, bentuk lebih panjang)                         */
/* -------------------------------------------------------------------------- */

function PelangganCard({
  profile,
  detailBasePath,
  detailButton,
  locale,
}: {
  profile: ClientProfile;
  detailBasePath: string;
  detailButton: string;
  locale: Locale;
}) {
  const cleanBase = detailBasePath.replace(/\/+$/, "") || "/pelanggan";
  const href = localizePath(`${cleanBase}/${profile.slug}`, locale);

  return (
    <Link
      href={href}
      scroll={false}
      onClick={jumpToTop}
      className="group relative flex h-full min-h-[272px] cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#005FB1]/40 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005FB1]/40"
    >
      {/* Garis biru di sisi atas: muncul saat hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#005FB1] transition-transform duration-300 group-hover:scale-x-100"
      />

      {/* Baris atas: logo + label industri */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 min-w-12 max-w-[150px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-50 px-2.5">
          {profile.logoSrc ? (
            <Image
              src={profile.logoSrc}
              alt={profile.companyName}
              width={120}
              height={36}
              className="h-8 w-auto max-w-full object-contain"
            />
          ) : (
            <span className="text-xs font-extrabold text-slate-700">
              {profile.shortName}
            </span>
          )}
        </div>

        <span className="mt-1 inline-flex min-w-0 max-w-[55%] items-center rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
          <span className="truncate">{profile.industry}</span>
        </span>
      </div>

      {/* Nama perusahaan */}
      <h3 className="mt-5 text-base font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#004c91] sm:text-[17px]">
        {profile.companyName}
      </h3>

      {/* Lokasi */}
      <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-slate-400">
        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">{profile.location}</span>
      </p>

      {/* Ringkasan */}
      <p className="mb-5 mt-3.5 line-clamp-3 text-[13px] leading-relaxed text-slate-500">
        {profile.aboutCompany}
      </p>

      {/* Tautan */}
      <span className="mt-auto inline-flex items-center gap-1.5 border-t border-slate-100 pt-4 text-[13px] font-semibold text-[#005FB1] transition-colors group-hover:text-[#004c91]">
        {detailButton}
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/*  Halaman daftar semua pelanggan                                            */
/* -------------------------------------------------------------------------- */

export function PelangganList({ locale = "id" }: { locale?: Locale }) {
  const activeConfig = resolveSiteConfig(locale);
  const labels = activeConfig.pelangganList;
  const pagination = PAGINATION_COPY[locale];

  const profiles: ClientProfile[] = Object.values(
    activeConfig.clientProfiles.items as unknown as Record<
      string,
      ClientProfile | undefined
    >
  ).filter((item): item is ClientProfile => Boolean(item));

  const industries: string[] = Array.from(
    new Set(profiles.map((profile) => profile.industry))
  );

  const [query, setQuery] = useState<string>("");
  const [activeIndustry, setActiveIndustry] = useState<string>(ALL_INDUSTRIES);
  const [page, setPage] = useState<number>(1);
  const listTopRef = useRef<HTMLDivElement | null>(null);

  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const filtered = profiles.filter((profile) => {
    const industryMatch =
      activeIndustry === ALL_INDUSTRIES || profile.industry === activeIndustry;
    return industryMatch && matchesQuery(profile, tokens);
  });

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(startIndex, startIndex + PAGE_SIZE);
  const pageItems = getPageItems(currentPage, totalPages);

  const rangeText = `${pagination.showing} ${startIndex + 1}–${
    startIndex + visible.length
  } ${pagination.of} ${filtered.length}`;

  const goToPage = (next: number) => {
    const clamped = Math.min(Math.max(1, next), totalPages);
    if (clamped === currentPage) return;
    setPage(clamped);

    // Gulir halus ke awal daftar agar kartu baru langsung terlihat
    const node = listTopRef.current;
    if (node && typeof window !== "undefined") {
      const top = node.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  const changeQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const changeIndustry = (industry: string) => {
    setActiveIndustry(industry);
    setPage(1);
  };

  const resetFilters = () => {
    setQuery("");
    setActiveIndustry(ALL_INDUSTRIES);
    setPage(1);
  };

  return (
    <main className="w-full bg-[#f8fbff]">
      <style>{`
        @keyframes myerp-list-in {
          from { opacity: 0; transform: translate3d(0, 10px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .myerp-list-grid {
          animation: myerp-list-in 380ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .myerp-list-grid { animation: none; }
        }
      `}</style>

      {/* Header (tanpa background) */}
      <section className="w-full">
        <div className="mx-auto max-w-[1180px] px-4 pb-8 pt-28 text-center sm:px-6 sm:pb-10 sm:pt-32 lg:px-8 lg:pt-36">
          <h1 className="mx-auto max-w-3xl text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {labels.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {labels.description}
          </p>
        </div>
      </section>

      {/* Pencarian, filter, dan daftar */}
      <section className="mx-auto max-w-[1180px] px-4 pb-20 pt-2 sm:px-6 lg:px-8">
        {/* Baris pencarian */}
        <div
          ref={listTopRef}
          className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="relative w-full sm:max-w-md">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => changeQuery(e.target.value)}
              placeholder={labels.searchPlaceholder}
              aria-label={labels.searchAriaLabel}
              className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-10 text-sm text-slate-800 placeholder:text-xs placeholder:text-slate-400 focus:border-[#005FB1]/60 focus:outline-none focus:ring-4 focus:ring-[#005FB1]/15"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => changeQuery("")}
                aria-label={labels.clearSearchLabel}
                className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Chip filter industri */}
        <div
          className="mt-4 flex gap-2 overflow-x-auto pb-3 [scrollbar-width:thin]"
          role="tablist"
          aria-label={labels.filterAriaLabel}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeIndustry === ALL_INDUSTRIES}
            onClick={() => changeIndustry(ALL_INDUSTRIES)}
            className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1 text-[11px] font-semibold transition-colors ${
              activeIndustry === ALL_INDUSTRIES
                ? "border-[#005FB1] bg-[#005FB1] text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-[#005FB1]/40 hover:text-[#004c91]"
            }`}
          >
            {labels.allIndustriesLabel}
            <span
              className={`ml-1.5 ${
                activeIndustry === ALL_INDUSTRIES
                  ? "text-[#d8ecfd]"
                  : "text-slate-400"
              }`}
            >
              {profiles.length}
            </span>
          </button>

          {industries.map((industry) => {
            const isActive = activeIndustry === industry;
            return (
              <button
                key={industry}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => changeIndustry(industry)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1 text-[11px] font-semibold transition-colors ${
                  isActive
                    ? "border-[#005FB1] bg-[#005FB1] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-[#005FB1]/40 hover:text-[#004c91]"
                }`}
              >
                {industry}
                <span
                  className={`ml-1.5 ${
                    isActive ? "text-[#d8ecfd]" : "text-slate-400"
                  }`}
                >
                  {countByIndustry(profiles, industry)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid kartu (maks. 9 per halaman) */}
        {filtered.length > 0 ? (
          <>
            <div
              key={`${activeIndustry}-${currentPage}`}
              className={`myerp-list-grid mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                GRID_COLUMNS_CLASS[GRID_COLUMNS] ?? "lg:grid-cols-3"
              }`}
            >
              {visible.map((profile) => (
                <PelangganCard
                  key={profile.slug}
                  profile={profile}
                  detailBasePath={labels.detailBasePath}
                  detailButton={labels.detailButton}
                  locale={locale}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label={pagination.navLabel}
                className="mt-8 flex flex-col items-center gap-3"
              >
                <ul className="flex flex-wrap items-center justify-center gap-1.5">
                  <li>
                    <button
                      type="button"
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage === 1}
                      aria-label={pagination.prevLabel}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#005FB1]/40 hover:text-[#004c91] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005FB1]/40 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:text-slate-600"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                  </li>

                  {pageItems.map((item) => {
                    if (typeof item !== "number") {
                      return (
                        <li
                          key={item}
                          aria-hidden="true"
                          className="flex h-9 w-6 items-center justify-center text-xs font-semibold text-slate-400"
                        >
                          …
                        </li>
                      );
                    }

                    const isCurrent = item === currentPage;
                    return (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() => goToPage(item)}
                          aria-label={`${pagination.pageLabel} ${item}`}
                          aria-current={isCurrent ? "page" : undefined}
                          className={`flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-lg border px-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005FB1]/40 ${
                            isCurrent
                              ? "border-[#005FB1] bg-[#005FB1] text-white shadow-sm shadow-[#005FB1]/25"
                              : "border-slate-200 bg-white text-slate-600 hover:border-[#005FB1]/40 hover:text-[#004c91]"
                          }`}
                        >
                          {item}
                        </button>
                      </li>
                    );
                  })}

                  <li>
                    <button
                      type="button"
                      onClick={() => goToPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      aria-label={pagination.nextLabel}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#005FB1]/40 hover:text-[#004c91] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005FB1]/40 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:text-slate-600"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </li>
                </ul>

                <p className="text-[11px] text-slate-400" aria-live="polite">
                  {rangeText}
                </p>
              </nav>
            )}
          </>
        ) : (
          <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <SearchX className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-base font-extrabold text-slate-900">
              {labels.emptyTitle}
            </h2>
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500">
              {labels.emptyText}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 cursor-pointer rounded-lg bg-[#005FB1] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#004c91]"
            >
              {labels.resetButton}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}