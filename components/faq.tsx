"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  MessageCircle,
  Play,
  Search,
  SearchX,
  Sparkles,
  X,
} from "lucide-react";
import * as contentData from "@/lib/content-data";
import { localizePath, type Locale } from "@/lib/i18n";
import { CtaBanner } from "./cta-banner";

type FaqCategory = {
  id: string;
  label: string;
};

type FaqItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
};

type HelpCard = {
  id: string;
  icon: string;
  title: string;
  description: string;
  href: string;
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

const ALL_CATEGORIES = "__all__";

const helpIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  docs: BookOpen,
  video: Play,
  contact: MessageCircle,
};

function countByCategory(items: FaqItem[], categoryId: string): number {
  return items.filter((item) => item.category === categoryId).length;
}

function matchesQuery(item: FaqItem, tokens: string[]): boolean {
  if (tokens.length === 0) return true;
  const haystack = `${item.question} ${item.answer}`.toLowerCase();
  return tokens.every((token) => haystack.includes(token));
}

/* -------------------------------------------------------------------------- */
/*  Satu pertanyaan (akordeon)                                                */
/* -------------------------------------------------------------------------- */

function FaqRow({
  item,
  number,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  number: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `faq-panel-${item.id}`;
  const buttonId = `faq-button-${item.id}`;

  return (
    <div
      className={`group rounded-xl border bg-white transition-all duration-300 motion-reduce:transition-none ${
        isOpen
          ? "border-[#005FB1]/35 shadow-[0_14px_32px_-16px_rgba(0,95,177,0.35)]"
          : "border-slate-200 shadow-[0_1px_4px_rgba(15,23,42,0.04)] hover:border-[#005FB1]/25 hover:shadow-md"
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center gap-3.5 px-4 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005FB1]/40 sm:gap-4 sm:px-5"
        >
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-[11px] font-bold transition-colors duration-300 ${
              isOpen
                ? "border-[#005FB1] bg-[#005FB1] text-white"
                : "border-slate-300 bg-white text-slate-500 group-hover:border-[#005FB1]/40 group-hover:text-[#005FB1]"
            }`}
          >
            {String(number).padStart(2, "0")}
          </span>

          <span
            className={`min-w-0 flex-1 text-sm font-bold leading-snug transition-colors duration-300 ${
              isOpen
                ? "text-[#005FB1]"
                : "text-slate-900 group-hover:text-[#004c91]"
            }`}
          >
            {item.question}
          </span>

          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
              isOpen
                ? "rotate-180 bg-[#005FB1] text-white"
                : "bg-slate-100 text-slate-500 group-hover:bg-[#005FB1]/10 group-hover:text-[#005FB1]"
            }`}
          >
            <ChevronDown className="h-4 w-4" />
          </span>
        </button>
      </h3>

      {/* Panel jawaban dengan tinggi yang membuka mulus */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-4 pb-5 pl-[3.25rem] text-[13px] leading-relaxed text-slate-600 sm:pl-[3.75rem] sm:pr-6">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Halaman FAQ & Pusat Bantuan                                               */
/* -------------------------------------------------------------------------- */

export function FaqPage({ locale = "id" }: { locale?: Locale }) {
  const activeConfig = resolveSiteConfig(locale);
  const data = activeConfig.faq;
  const categories = data.categories as FaqCategory[];
  const items = data.items as FaqItem[];
  const helpCards = data.helpCards as HelpCard[];

  const [query, setQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORIES);
  const [openIds, setOpenIds] = useState<string[]>([]);

  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const filtered = items.filter((item) => {
    const categoryMatch =
      activeCategory === ALL_CATEGORIES || item.category === activeCategory;
    return categoryMatch && matchesQuery(item, tokens);
  });

  const countText = data.countText
    .replace("{shown}", String(filtered.length))
    .replace("{total}", String(items.length));

  const allOpen =
    filtered.length > 0 && filtered.every((item) => openIds.includes(item.id));

  const toggle = (id: string) => {
    setOpenIds((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id]
    );
  };

  const toggleAll = () => {
    if (allOpen) {
      const visibleIds = filtered.map((item) => item.id);
      setOpenIds((current) => current.filter((id) => !visibleIds.includes(id)));
    } else {
      const visibleIds = filtered.map((item) => item.id);
      setOpenIds((current) => Array.from(new Set([...current, ...visibleIds])));
    }
  };

  const resetFilters = () => {
    setQuery("");
    setActiveCategory(ALL_CATEGORIES);
  };

  return (
    <main className="w-full bg-[#f8f9fd]">
      {/* Header (tanpa background) */}
      <section className="w-full">
        <div className="mx-auto max-w-[1180px] px-4 pb-8 pt-24 text-center sm:px-6 sm:pb-10 sm:pt-28 lg:px-8 lg:pt-32">
          <h1 className="mx-auto max-w-3xl text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {data.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {data.description}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1180px] px-4 pb-20 pt-2 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kolom kiri: pencarian, filter, dan akordeon */}
          <div className="lg:col-span-8">
            {/* Pencarian */}
            <div className="relative w-full">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={data.searchPlaceholder}
                aria-label={data.searchAriaLabel}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#005FB1]/60 focus:outline-none focus:ring-4 focus:ring-[#005FB1]/15"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={data.clearSearchLabel}
                  className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Chip kategori */}
            <div
              className="mt-4 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]"
              role="tablist"
              aria-label={data.filterAriaLabel}
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === ALL_CATEGORIES}
                onClick={() => setActiveCategory(ALL_CATEGORIES)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1 text-[11px] font-semibold transition-colors ${
                  activeCategory === ALL_CATEGORIES
                    ? "border-[#005FB1] bg-[#005FB1] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-[#005FB1]/40 hover:text-[#004c91]"
                }`}
              >
                {data.allCategoriesLabel}
                <span
                  className={`ml-1.5 ${
                    activeCategory === ALL_CATEGORIES
                      ? "text-[#d8ecfd]"
                      : "text-slate-400"
                  }`}
                >
                  {items.length}
                </span>
              </button>

              {categories.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1 text-[11px] font-semibold transition-colors ${
                      isActive
                        ? "border-[#005FB1] bg-[#005FB1] text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-[#005FB1]/40 hover:text-[#004c91]"
                    }`}
                  >
                    {category.label}
                    <span
                      className={`ml-1.5 ${
                        isActive ? "text-[#d8ecfd]" : "text-slate-400"
                      }`}
                    >
                      {countByCategory(items, category.id)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Jumlah hasil + buka/tutup semua */}
            <div className="mt-3 flex items-center justify-between gap-3">
              <p
                className="text-[11px] font-semibold text-slate-500"
                aria-live="polite"
              >
                {countText}
              </p>
              {filtered.length > 1 && (
                <button
                  type="button"
                  onClick={toggleAll}
                  className="cursor-pointer text-[11px] font-bold text-[#005FB1] transition-colors hover:text-[#004c91]"
                >
                  {allOpen ? data.collapseAllLabel : data.expandAllLabel}
                </button>
              )}
            </div>

            {/* Daftar pertanyaan */}
            {filtered.length > 0 ? (
              <div className="mt-4 space-y-3">
                {filtered.map((item, index) => (
                  <FaqRow
                    key={item.id}
                    item={item}
                    number={index + 1}
                    isOpen={openIds.includes(item.id)}
                    onToggle={() => toggle(item.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <SearchX className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-base font-extrabold text-slate-900">
                  {data.emptyTitle}
                </h2>
                <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500">
                  {data.emptyText}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 cursor-pointer rounded-lg bg-[#005FB1] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#004c91]"
                >
                  {data.resetButton}
                </button>
              </div>
            )}
          </div>

          {/* Kolom kanan: Pusat Bantuan */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                {data.helpTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {data.helpDescription}
              </p>

              <div className="mt-4 space-y-3">
                {helpCards.map((card) => {
                  const HelpIcon = helpIcons[card.icon] ?? Sparkles;
                  return (
                    <Link
                      key={card.id}
                      href={toLocalizedHref(card.href, locale)}
                      className="group relative flex cursor-pointer items-start gap-3.5 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#005FB1]/40 hover:shadow-[0_14px_28px_-14px_rgba(0,95,177,0.3)] active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#005FB1] to-sky-400 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                      />
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#005FB1]/[0.06] text-[#005FB1] transition-colors duration-300 group-hover:bg-[#005FB1] group-hover:text-white">
                        <HelpIcon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#004c91]">
                            {card.title}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#005FB1]" />
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-slate-500">
                          {card.description}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Banner ajakan */}
      <div className="mt-14">
        <CtaBanner
          title={data.ctaTitle}
          description={data.ctaText}
          primaryLabel={data.ctaPrimaryLabel}
          primaryHref={toLocalizedHref(activeConfig.trial.formUrl, locale)}
          secondaryLabel={data.ctaSecondaryLabel}
          secondaryHref={toLocalizedHref(data.ctaSecondaryHref, locale)}
          showExtraActions={false}
        />
      </div>
    </main>
  );
}