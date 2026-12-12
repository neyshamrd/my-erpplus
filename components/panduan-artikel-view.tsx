"use client";

import React, { useMemo, useState } from "react";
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
import type { ArticleItem, ArtikelCategory } from "@/lib/content/artikel";

interface PanduanArtikelViewProps {
  articles: ArticleItem[];
  categories: readonly ArtikelCategory[];
  heading?: string;
  searchPlaceholder?: string;
  baseDetailPath?: string;
}

type SortOrder = "newest" | "shortest";

function formatTanggalIndo(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

function parseMinutes(readingTime: string): number {
  const match = readingTime.match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : 5;
}

export default function PanduanArtikelView({
  articles,
  categories,
  heading = "Seluruh Panduan & Artikel",
  searchPlaceholder = "Cari panduan, artikel, atau topik operasional...",
  baseDetailPath = "/panduan",
}: PanduanArtikelViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  const popularArticles = useMemo(() => {
    const marked = articles.filter((item) => item.popular);
    return (marked.length > 0 ? marked : articles).slice(0, 3);
  }, [articles]);

  const heroFeaturedArticle = useMemo(() => {
    return articles.find((item) => item.featured) ?? articles[0] ?? null;
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const list = articles.filter((item) => {
      const matchesCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        item.title,
        item.subtitle,
        item.excerpt,
        item.category,
        item.author,
        ...item.tags,
        ...item.keyTakeaways,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });

    return [...list].sort((a, b) => {
      if (sortOrder === "shortest") {
        return parseMinutes(a.readingTime) - parseMinutes(b.readingTime);
      }
      const timeA = new Date(`${a.publishedAt}T00:00:00`).getTime();
      const timeB = new Date(`${b.publishedAt}T00:00:00`).getTime();
      return timeB - timeA;
    });
  }, [articles, selectedCategory, searchQuery, sortOrder]);

  const handleResetFilters = () => {
    setSelectedCategory("Semua");
    setSearchQuery("");
    setSortOrder("newest");
  };

  const showSpotlightSection =
    selectedCategory === "Semua" &&
    searchQuery.trim() === "" &&
    heroFeaturedArticle !== null;

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      {/* 1. Section Artikel Utama & Artikel Populer di Bagian Atas */}
      {showSpotlightSection && heroFeaturedArticle && (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all hover:border-blue-200 hover:shadow-md lg:col-span-8">
            <Link
              href={`${baseDetailPath}/${heroFeaturedArticle.slug}`}
              className="relative block aspect-16/9 w-full overflow-hidden bg-slate-100"
            >
              <img
                src={heroFeaturedArticle.coverImage}
                alt={heroFeaturedArticle.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute top-5 left-5 rounded-lg bg-blue-600/95 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs backdrop-blur-xs">
                {heroFeaturedArticle.category}
              </span>
              <span className="absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-xs">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {heroFeaturedArticle.readingTime}
              </span>
            </Link>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center gap-3.5 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatTanggalIndo(heroFeaturedArticle.publishedAt)}
                  </span>
                  <span>•</span>
                  <span>{heroFeaturedArticle.author}</span>
                </div>

                <h2 className="mt-4 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
                  <Link
                    href={`${baseDetailPath}/${heroFeaturedArticle.slug}`}
                    className="transition-colors group-hover:text-blue-600"
                  >
                    {heroFeaturedArticle.title}
                  </Link>
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {heroFeaturedArticle.excerpt}
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                <div className="flex flex-wrap gap-2.5">
                  {heroFeaturedArticle.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`${baseDetailPath}/${heroFeaturedArticle.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
                >
                  Selengkapnya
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
                  Artikel Paling Populer
                </h2>
              </div>

              <div className="mt-6 divide-y divide-slate-100">
                {popularArticles.map((pop, idx) => (
                  <div key={pop.id} className="py-6 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-bold text-blue-600">
                        0{idx + 1}.
                      </span>
                      <span className="text-blue-700">{pop.category}</span>
                      <span>•</span>
                      <span>{pop.readingTime}</span>
                    </div>

                    <Link
                      href={`${baseDetailPath}/${pop.slug}`}
                      className="mt-2.5 block text-sm font-bold leading-snug text-slate-900 transition-colors hover:text-blue-600"
                    >
                      {pop.title}
                    </Link>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
                      {pop.excerpt}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9 rounded-xl border border-blue-100 bg-blue-50/60 p-5">
              <p className="text-xs font-semibold text-blue-900">
                Fondasi alur &amp; tata kelola transaksi
              </p>
              <p className="mt-2 text-xs leading-relaxed text-blue-800/80">
                Lihat alasan dan pilar integritas proses bisnis di halaman Mengapa MyERP Plus.
              </p>
              <Link
                href="/mengapa-myerpplus"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800"
              >
                Buka Mengapa MyERP Plus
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
              {heading}
            </h1>
            <p className="mt-4 text-sm text-slate-500 sm:text-base">
              Menampilkan{" "}
              <span className="font-semibold text-slate-800">
                {filteredArticles.length}
              </span>{" "}
              dari{" "}
              <span className="font-semibold text-slate-800">
                {articles.length}
              </span>{" "}
              artikel &amp; panduan terpublikasi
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
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pr-11 pl-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Hapus pencarian"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              aria-label="Urutkan artikel"
              className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
            >
              <option value="newest">Terbaru</option>
              <option value="shortest">Waktu Baca Tersingkat</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter kategori artikel"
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
                className={`rounded-full px-4.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
                }`}
              >
                {category}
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
              Artikel tidak ditemukan
            </h3>
            <p className="mx-auto mt-2.5 max-w-md text-sm text-slate-500">
              Tidak ada artikel yang cocok dengan kata kunci atau kategori yang dipilih.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset Filter &amp; Pencarian
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div>
                  <Link
                    href={`${baseDetailPath}/${article.slug}`}
                    className="relative block aspect-16/10 w-full overflow-hidden bg-slate-100"
                  >
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-lg bg-slate-900/75 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                      {article.category}
                    </span>
                  </Link>

                  <div className="p-7 sm:p-8">
                    <div className="flex items-center gap-3.5 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatTanggalIndo(article.publishedAt)}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.readingTime}
                      </span>
                    </div>

                    <h3 className="mt-4 line-clamp-2 text-lg font-bold leading-snug text-slate-900">
                      <Link
                        href={`${baseDetailPath}/${article.slug}`}
                        className="transition-colors group-hover:text-blue-600"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 px-7 py-5 sm:px-8">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-700">
                      ME
                    </span>
                    <span className="truncate text-xs font-medium text-slate-600">
                      {article.author}
                    </span>
                  </div>

                  <Link
                    href={`${baseDetailPath}/${article.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700"
                  >
                    Selengkapnya
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}