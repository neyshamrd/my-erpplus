"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  X,
  Calendar,
  Clock,
  ArrowRight,
  Flame,
  BookOpen,
  RotateCcw,
} from "lucide-react";
import {
  getLocalizedArticle,
  type ArticleItem,
  type ArtikelCategory,
} from "@/lib/content/artikel";
import { localizePath, type Locale } from "@/lib/i18n";

interface PanduanArtikelViewProps {
  articles: ArticleItem[];
  categories: readonly ArtikelCategory[];
  locale?: Locale;
  heading?: string;
  searchPlaceholder?: string;
  baseDetailPath?: string;
}

type SortOrder = "newest" | "shortest";

const CATEGORY_LABELS: Record<string, Record<Locale, string>> = {
  Semua: { id: "Semua", en: "All" },
  All: { id: "Semua", en: "All" },
  "Keuangan & Pajak": { id: "Keuangan & Pajak", en: "Finance & Tax" },
  "Finance & Tax": { id: "Keuangan & Pajak", en: "Finance & Tax" },
  "Keuangan & Akuntansi": {
    id: "Keuangan & Akuntansi",
    en: "Finance & Accounting",
  },
  "Finance & Accounting": {
    id: "Keuangan & Akuntansi",
    en: "Finance & Accounting",
  },
  Manufaktur: { id: "Manufaktur", en: "Manufacturing" },
  Manufacturing: { id: "Manufaktur", en: "Manufacturing" },
  "Inventaris & Gudang": {
    id: "Inventaris & Gudang",
    en: "Inventory & Warehouse",
  },
  "Inventory & Warehouse": {
    id: "Inventaris & Gudang",
    en: "Inventory & Warehouse",
  },
  "Inventori & Operasional": {
    id: "Inventori & Operasional",
    en: "Inventory & Operations",
  },
  "Inventory & Operations": {
    id: "Inventori & Operasional",
    en: "Inventory & Operations",
  },
  "Integritas Proses Bisnis": {
    id: "Integritas Proses Bisnis",
    en: "Business Process Integrity",
  },
  "Business Process Integrity": {
    id: "Integritas Proses Bisnis",
    en: "Business Process Integrity",
  },
  "Strategi & Skalabilitas": {
    id: "Strategi & Skalabilitas",
    en: "Strategy & Scalability",
  },
  "Strategy & Scalability": {
    id: "Strategi & Skalabilitas",
    en: "Strategy & Scalability",
  },
  "Manajemen Operasional": {
    id: "Manajemen Operasional",
    en: "Operational Management",
  },
  "Operational Management": {
    id: "Manajemen Operasional",
    en: "Operational Management",
  },
  "Penjualan & Distribusi": {
    id: "Penjualan & Distribusi",
    en: "Sales & Distribution",
  },
  "Sales & Distribution": {
    id: "Penjualan & Distribusi",
    en: "Sales & Distribution",
  },
  "Implementasi ERP": { id: "Implementasi ERP", en: "ERP Implementation" },
  "ERP Implementation": { id: "Implementasi ERP", en: "ERP Implementation" },
};

function getCategoryLabel(category: string, locale: Locale): string {
  return CATEGORY_LABELS[category]?.[locale] ?? category;
}

function getLocalizedAuthor(article: ArticleItem, locale: Locale): string {
  const loc = getLocalizedArticle(article, locale) as {
    author?: string;
    authorEn?: string;
  };
  const raw = article as ArticleItem & { authorEn?: string };

  if (locale === "en") {
    return loc.authorEn || loc.author || raw.authorEn || article.author;
  }
  return loc.author || article.author;
}

function formatArticleDate(isoDate: string, locale: Locale): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

function parseMinutes(readingTime: string): number {
  const match = readingTime.match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : 5;
}

function toLocalizedHref(href: string, locale: Locale): string {
  if (!href) return localizePath("/", locale);
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  ) {
    return href;
  }
  return localizePath(href, locale);
}

export default function PanduanArtikelView({
  articles,
  categories,
  locale = "id",
  heading,
  searchPlaceholder,
  baseDetailPath = "/panduan",
}: PanduanArtikelViewProps) {
  const isEn = locale === "en";
  const allFilterValue = categories[0] ?? (isEn ? "All" : "Semua");

  const [selectedCategory, setSelectedCategory] =
    useState<string>(allFilterValue);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  const ui = {
    heading:
      heading ?? (isEn ? "All Guides & Articles" : "Seluruh Panduan & Artikel"),
    searchPlaceholder:
      searchPlaceholder ??
      (isEn
        ? "Search guides, articles, or operational topics..."
        : "Cari panduan, artikel, atau topik operasional..."),
    readMore: isEn ? "Read more" : "Selengkapnya",
    popularTitle: isEn ? "Most Popular Articles" : "Artikel Paling Populer",
    pillarEyebrow: isEn
      ? "Workflow & transaction governance foundation"
      : "Fondasi alur & tata kelola transaksi",
    pillarDesc: isEn
      ? "See the reasons and process integrity pillars on the Why MyERP Plus page."
      : "Lihat alasan dan pilar integritas proses bisnis di halaman Mengapa MyERP Plus.",
    pillarCta: isEn ? "Open Why MyERP Plus" : "Buka Mengapa MyERP Plus",
    showingPrefix: isEn ? "Showing" : "Menampilkan",
    showingMiddle: isEn ? "of" : "dari",
    showingSuffix: isEn
      ? "published articles & guides"
      : "artikel & panduan terpublikasi",
    clearSearchAria: isEn ? "Clear search" : "Hapus pencarian",
    sortAria: isEn ? "Sort articles" : "Urutkan artikel",
    sortNewest: isEn ? "Newest" : "Terbaru",
    sortShortest: isEn ? "Shortest Read Time" : "Waktu Baca Tersingkat",
    categoryFilterAria: isEn
      ? "Filter article categories"
      : "Filter kategori artikel",
    emptyTitle: isEn ? "No articles found" : "Artikel tidak ditemukan",
    emptyDesc: isEn
      ? "No articles match the selected keyword or category."
      : "Tidak ada artikel yang cocok dengan kata kunci atau kategori yang dipilih.",
    resetFilters: isEn
      ? "Reset Filters & Search"
      : "Reset Filter & Pencarian",
  };

  const localizedDetailBase = toLocalizedHref(baseDetailPath, locale);

  const popularArticles = useMemo(() => {
    const marked = articles.filter((item) => item.popular);
    return (marked.length > 0 ? marked : articles).slice(0, 3);
  }, [articles]);

  const heroFeaturedArticle = useMemo(() => {
    return articles.find((item) => item.featured) ?? articles[0] ?? null;
  }, [articles]);

  const isAllCategory =
    selectedCategory === allFilterValue ||
    selectedCategory === "Semua" ||
    selectedCategory === "All";

  const filteredArticles = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const list = articles.filter((item) => {
      const loc = getLocalizedArticle(item, locale);
      const authorName = getLocalizedAuthor(item, locale);
      const matchesCategory =
        isAllCategory ||
        item.category === selectedCategory ||
        loc.categoryLabel === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        loc.title,
        loc.subtitle,
        loc.excerpt,
        item.title,
        item.subtitle,
        item.excerpt,
        loc.categoryLabel,
        item.category,
        authorName,
        item.author,
        ...loc.tags,
        ...item.tags,
        ...loc.keyTakeaways,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });

    return [...list].sort((a, b) => {
      if (sortOrder === "shortest") {
        const aTime = getLocalizedArticle(a, locale).readingTime;
        const bTime = getLocalizedArticle(b, locale).readingTime;
        return parseMinutes(aTime) - parseMinutes(bTime);
      }
      const timeA = new Date(`${a.publishedAt}T00:00:00`).getTime();
      const timeB = new Date(`${b.publishedAt}T00:00:00`).getTime();
      return timeB - timeA;
    });
  }, [articles, isAllCategory, locale, searchQuery, selectedCategory, sortOrder]);

  const handleResetFilters = () => {
    setSelectedCategory(allFilterValue);
    setSearchQuery("");
    setSortOrder("newest");
  };

  const showSpotlightSection =
    isAllCategory && searchQuery.trim() === "" && heroFeaturedArticle !== null;

  const heroLoc = heroFeaturedArticle
    ? getLocalizedArticle(heroFeaturedArticle, locale)
    : null;

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      {/* 1. Section Artikel Utama & Artikel Populer di Bagian Atas */}
      {showSpotlightSection && heroFeaturedArticle && heroLoc && (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all hover:border-[#005FB1]/25 hover:shadow-md lg:col-span-8">
            <Link
              href={`${localizedDetailBase}/${heroFeaturedArticle.slug}`}
              className="relative block aspect-16/9 w-full overflow-hidden bg-slate-100"
            >
              <Image
                src={heroFeaturedArticle.coverImage}
                alt={heroLoc.coverAlt || heroLoc.title}
                fill
                priority
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute top-5 left-5 rounded-lg bg-[#005FB1]/95 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs backdrop-blur-xs">
                {heroLoc.categoryLabel}
              </span>
              <span className="absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-xs">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {heroLoc.readingTime}
              </span>
            </Link>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center gap-3.5 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatArticleDate(heroFeaturedArticle.publishedAt, locale)}
                  </span>
                  <span>•</span>
                  <span>{getLocalizedAuthor(heroFeaturedArticle, locale)}</span>
                </div>

                <h2 className="mt-4 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
                  <Link
                    href={`${localizedDetailBase}/${heroFeaturedArticle.slug}`}
                    className="transition-colors group-hover:text-[#005FB1]"
                  >
                    {heroLoc.title}
                  </Link>
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {heroLoc.excerpt}
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                <div className="flex flex-wrap gap-2.5">
                  {heroLoc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`${localizedDetailBase}/${heroFeaturedArticle.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#005FB1] transition-colors hover:text-[#004c91]"
                >
                  {ui.readMore}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>

          <aside className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs sm:p-8 lg:col-span-4">
            <div>
              <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Flame className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="text-sm font-bold tracking-wider text-slate-900 uppercase">
                  {ui.popularTitle}
                </h2>
              </div>

              <div className="mt-6 divide-y divide-slate-100">
                {popularArticles.map((pop, idx) => {
                  const popLoc = getLocalizedArticle(pop, locale);
                  return (
                    <div key={pop.id} className="py-6 first:pt-1 last:pb-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                        <span className="font-bold text-[#005FB1]">
                          0{idx + 1}.
                        </span>
                        <span className="text-[#005FB1]">
                          {popLoc.categoryLabel}
                        </span>
                        <span>•</span>
                        <span>{popLoc.readingTime}</span>
                      </div>

                      <Link
                        href={`${localizedDetailBase}/${pop.slug}`}
                        className="mt-2.5 block text-sm font-bold leading-snug text-slate-900 transition-colors hover:text-[#005FB1]"
                      >
                        {popLoc.title}
                      </Link>

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
                        {popLoc.excerpt}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-9 rounded-xl border border-[#005FB1]/15 bg-[#005FB1]/[0.06] p-5">
              <p className="text-xs font-semibold text-[#002d57]">
                {ui.pillarEyebrow}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#003c73]/80">
                {ui.pillarDesc}
              </p>
              <Link
                href={localizePath("/mengapa-myerpplus", locale)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#005FB1] hover:text-[#003c73]"
              >
                {ui.pillarCta}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* 2. Section Seluruh Panduan & Artikel (Jarak Lebih Luas) */}
      <div
        className={
          showSpotlightSection ? "mt-24 pt-6 sm:mt-28 lg:mt-32" : "mt-4 pt-2"
        }
      >
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {ui.heading}
            </h1>
            <p className="mt-4 text-sm text-slate-500 sm:text-base">
              {ui.showingPrefix}{" "}
              <span className="font-semibold text-slate-800">
                {filteredArticles.length}
              </span>{" "}
              {ui.showingMiddle}{" "}
              <span className="font-semibold text-slate-800">
                {articles.length}
              </span>{" "}
              {ui.showingSuffix}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-80">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                aria-label={ui.searchPlaceholder}
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pr-11 pl-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#005FB1] focus:ring-2 focus:ring-[#005FB1]/15 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={ui.clearSearchAria}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              aria-label={ui.sortAria}
              className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 focus:border-[#005FB1] focus:ring-2 focus:ring-[#005FB1]/15 focus:outline-none"
            >
              <option value="newest">{ui.sortNewest}</option>
              <option value="shortest">{ui.sortShortest}</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label={ui.categoryFilterAria}
          className="mt-10 flex flex-wrap items-center gap-3.5"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#005FB1] text-white shadow-sm shadow-[#005FB1]/20"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-[#005FB1]/40 hover:bg-[#005FB1]/[0.05] hover:text-[#004c91]"
                }`}
              >
                {getCategoryLabel(category, locale)}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Grid 3 Kolom Seluruh Artikel */}
      <div className="mt-14 sm:mt-16">
        {filteredArticles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
            <BookOpen
              className="mx-auto h-10 w-10 text-slate-300"
              aria-hidden="true"
            />
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              {ui.emptyTitle}
            </h3>
            <p className="mx-auto mt-2.5 max-w-md text-sm text-slate-500">
              {ui.emptyDesc}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#005FB1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004c91]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {ui.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => {
              const itemLoc = getLocalizedArticle(article, locale);
              return (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#005FB1]/25 hover:shadow-md"
                >
                  <div>
                    <Link
                      href={`${localizedDetailBase}/${article.slug}`}
                      className="relative block aspect-16/10 w-full overflow-hidden bg-slate-100"
                    >
                      <Image
                        src={article.coverImage}
                        alt={itemLoc.coverAlt || itemLoc.title}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded-lg bg-slate-900/75 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                        {itemLoc.categoryLabel}
                      </span>
                    </Link>

                    <div className="p-7 sm:p-8">
                      <div className="flex items-center gap-3.5 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {formatArticleDate(article.publishedAt, locale)}
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {itemLoc.readingTime}
                        </span>
                      </div>

                      <h3 className="mt-4 line-clamp-2 text-lg font-bold leading-snug text-slate-900">
                        <Link
                          href={`${localizedDetailBase}/${article.slug}`}
                          className="transition-colors group-hover:text-[#005FB1]"
                        >
                          {itemLoc.title}
                        </Link>
                      </h3>

                      <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
                        {itemLoc.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 px-7 py-5 sm:px-8">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#005FB1]/[0.06] text-[10px] font-bold text-[#005FB1]">
                        ME
                      </span>
                      <span className="truncate text-xs font-medium text-slate-600">
                        {getLocalizedAuthor(article, locale)}
                      </span>
                    </div>

                    <Link
                      href={`${localizedDetailBase}/${article.slug}`}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#005FB1] transition-colors hover:text-[#004c91]"
                    >
                      {ui.readMore}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}