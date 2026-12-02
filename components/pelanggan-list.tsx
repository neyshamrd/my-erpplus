"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Search, SearchX, X } from "lucide-react";
import { siteConfig } from "@/lib/content-data";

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
  summary: string;
  highlights: { value: string; label: string }[];
  usedModules: UsedModule[];
};

// Semua teks halaman ini diatur di lib/content-data.ts (blok `pelangganList`)
const labels = siteConfig.pelangganList;

const ALL_INDUSTRIES = "__all__";

const profiles: ClientProfile[] = Object.values(
  siteConfig.clientProfiles.items as unknown as Record<
    string,
    ClientProfile | undefined
  >
).filter((item): item is ClientProfile => Boolean(item));

// Daftar bidang industri unik, sesuai urutan kemunculan
const industries: string[] = Array.from(
  new Set(profiles.map((profile) => profile.industry))
);

function countByIndustry(industry: string): number {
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
    profile.summary,
    ...profile.usedModules.map((mod) => mod.title),
  ]
    .join(" ")
    .toLowerCase();
  return tokens.every((token) => haystack.includes(token));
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
/*  Kartu pelanggan (minimalis)                                               */
/* -------------------------------------------------------------------------- */

function PelangganCard({ profile }: { profile: ClientProfile }) {
  return (
    <Link
      href={`${labels.detailBasePath}/${profile.slug}`}
      scroll={false}
      onClick={jumpToTop}
      className="group flex h-full cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
    >
      {/* Baris atas: logo + label industri */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex h-9 min-w-9 max-w-[110px] items-center justify-center overflow-hidden rounded-lg bg-slate-50 px-2">
          {profile.logoSrc ? (
            <Image
              src={profile.logoSrc}
              alt={profile.companyName}
              width={96}
              height={28}
              className="h-6 w-auto max-w-full object-contain"
            />
          ) : (
            <span className="text-[10px] font-extrabold text-slate-700">
              {profile.shortName}
            </span>
          )}
        </div>

        <span className="inline-flex max-w-[60%] items-center rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-500">
          <span className="truncate">{profile.industry}</span>
        </span>
      </div>

      {/* Lokasi */}
      <p className="mt-3.5 flex items-center gap-1 text-[10px] font-medium text-slate-400">
        <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span className="truncate">{profile.location}</span>
      </p>

      {/* Nama perusahaan */}
      <h3 className="mt-1 text-sm font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
        {profile.companyName}
      </h3>

      {/* Ringkasan */}
      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
        {profile.summary}
      </p>

      {/* Tautan */}
      <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-blue-600 transition-colors group-hover:text-blue-700">
        {labels.detailButton}
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/*  Halaman daftar semua pelanggan                                            */
/* -------------------------------------------------------------------------- */

export function PelangganList() {
  const [query, setQuery] = useState<string>("");
  const [activeIndustry, setActiveIndustry] = useState<string>(ALL_INDUSTRIES);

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

  const countText = labels.countText
    .replace("{shown}", String(filtered.length))
    .replace("{total}", String(profiles.length));

  const resetFilters = () => {
    setQuery("");
    setActiveIndustry(ALL_INDUSTRIES);
  };

  return (
    <main className="w-full bg-[#f8f9fd]">
      {/* Header (tanpa background) */}
      <section className="w-full">
        <div className="mx-auto max-w-[1180px] px-4 pb-8 pt-14 text-center sm:px-6 sm:pb-10 sm:pt-16 lg:px-8">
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
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.searchPlaceholder}
              aria-label={labels.searchAriaLabel}
              className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-100"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={labels.clearSearchLabel}
                className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <p className="text-[11px] font-semibold text-slate-500" aria-live="polite">
            {countText}
          </p>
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
            onClick={() => setActiveIndustry(ALL_INDUSTRIES)}
            className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1 text-[11px] font-semibold transition-colors ${
              activeIndustry === ALL_INDUSTRIES
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
            }`}
          >
            {labels.allIndustriesLabel}
            <span
              className={`ml-1.5 ${
                activeIndustry === ALL_INDUSTRIES ? "text-blue-100" : "text-slate-400"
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
                onClick={() => setActiveIndustry(industry)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1 text-[11px] font-semibold transition-colors ${
                  isActive
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                }`}
              >
                {industry}
                <span className={`ml-1.5 ${isActive ? "text-blue-100" : "text-slate-400"}`}>
                  {countByIndustry(industry)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid kartu */}
        {filtered.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((profile) => (
              <PelangganCard key={profile.slug} profile={profile} />
            ))}
          </div>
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
              className="mt-5 cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-700"
            >
              {labels.resetButton}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}