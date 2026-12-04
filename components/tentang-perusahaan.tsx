"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Layers,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { siteConfig } from "@/lib/content-data";

type HighlightItem = {
  title: string;
  description: string;
};

type PillarItem = {
  tag: string;
  title: string;
  description: string;
};

type TeamMemberItem = {
  name: string;
  role: string;
  bio: string;
  avatar: string;
};

type TentangSectionData = {
  id: string;
  number: string;
  navLabel: string;
  heading: string;
  lead: string;
  paragraphs?: string[];
  highlights?: HighlightItem[];
  vision?: HighlightItem;
  missions?: HighlightItem[];
  pillars?: PillarItem[];
  modules?: string[];
  customizationNote?: string;
  members?: TeamMemberItem[];
};

type TentangPerusahaanData = {
  badge: string;
  title: string;
  subtitle: string;
  metaItems: { label: string; value: string }[];
  navTitle: string;
  navHint: string;
  sections: TentangSectionData[];
  cta: {
    title: string;
    description: string;
    primaryButton: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
};

const tentangData = (
  siteConfig as unknown as { tentangPerusahaan: TentangPerusahaanData }
).tentangPerusahaan;

// Pemetaan nama modul ke rute halaman /modul/[slug] yang tersedia
const MODULE_ROUTE_MAP: Record<string, string> = {
  "Finance & Accounting": "/modul/finansial",
  "Finansial & Akuntansi": "/modul/finansial",
  "Production Management": "/modul/manufaktur",
  "Manufaktur & Produksi": "/modul/manufaktur",
  "Purchase Management": "/modul/pembelian",
  "Pembelian & Rantai Pasok": "/modul/pembelian",
  "Sales & Distribution Management": "/modul/penjualan",
  "Penjualan & Distribusi": "/modul/penjualan",
  "Inventory & Warehouse": "/modul/inventaris",
  "Inventaris & Gudang": "/modul/inventaris",
  "Fixed Asset": "/modul/aset",
  "Manajemen Aset Tetap": "/modul/aset",
};

function getModuleHref(moduleName: string): string | null {
  if (MODULE_ROUTE_MAP[moduleName]) {
    return MODULE_ROUTE_MAP[moduleName];
  }
  const normalized = moduleName.toLowerCase();
  if (normalized.includes("finance") || normalized.includes("finansial")) {
    return "/modul/finansial";
  }
  if (normalized.includes("production") || normalized.includes("manufaktur")) {
    return "/modul/manufaktur";
  }
  if (normalized.includes("purchase") || normalized.includes("pembelian")) {
    return "/modul/pembelian";
  }
  if (normalized.includes("sales") || normalized.includes("penjualan")) {
    return "/modul/penjualan";
  }
  if (normalized.includes("inventory") || normalized.includes("inventaris")) {
    return "/modul/inventaris";
  }
  if (normalized.includes("asset") || normalized.includes("aset")) {
    return "/modul/aset";
  }
  return null;
}

export function TentangPerusahaanPage() {
  const sections = tentangData.sections ?? [];
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  // Menyimpan kunci sub-item yang diklik/dipilih untuk highlight indikator biru
  const [selectedSubKey, setSelectedSubKey] = useState<string | null>(null);

  // Memantau section yang sedang aktif saat scroll
  useEffect(() => {
    if (sections.length === 0) return;

    const elements = sections
      .map((sec) => document.getElementById(sec.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.15, 0.4],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollBottom = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        const last = sections[sections.length - 1];
        if (last) setActiveId(last.id);
      }
    };

    window.addEventListener("scroll", handleScrollBottom, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBottom);
    };
  }, [sections]);

  const selectAndScroll = (id: string) => {
    setActiveId(id);
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f8fbff] via-[#f5f9ff] to-[#eef5ff] text-slate-800">
      <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-24 sm:px-6 lg:px-8 lg:pt-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[235px_minmax(0,1fr)] lg:items-start lg:gap-12">
          {/* Navigasi samping */}
          <aside
            aria-label={tentangData.navTitle}
            className="lg:sticky lg:top-20"
          >
            <nav className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {sections.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => selectAndScroll(sec.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative flex shrink-0 cursor-pointer items-center gap-2.5 border-b border-slate-200/60 px-2.5 py-2.5 text-left text-xs transition-colors duration-200 lg:w-full ${
                      isActive
                        ? "bg-blue-50/80 font-bold text-blue-700"
                        : "font-medium text-slate-600 hover:bg-blue-50/40 hover:text-slate-900"
                    }`}
                  >
                    {/* Indikator biru aktif */}
                    <span
                      aria-hidden="true"
                      className={`h-4 w-1 shrink-0 rounded-full transition-all duration-200 ${
                        isActive
                          ? "bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.55)]"
                          : "bg-transparent group-hover:bg-blue-200"
                      }`}
                    />
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? "text-blue-600" : "text-slate-400"
                      }`}
                    >
                      {sec.number}
                    </span>
                    <span className="truncate">{sec.navLabel}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Konten utama panjang tanpa card pembungkus section */}
          <div className="min-w-0">
            {/* Header / Ringkasan Profil */}
            <header className="border-b border-slate-200/80 pb-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                    <Compass className="h-3 w-3" />
                    <span>{tentangData.badge}</span>
                  </span>

                  <h1 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0B132B] sm:text-4xl">
                    {tentangData.title}
                  </h1>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {tentangData.subtitle}
                  </p>
                </div>

                <div className="border-t border-slate-200/80 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <dl className="divide-y divide-slate-200/70 text-xs">
                    {tentangData.metaItems.map((meta) => (
                      <div
                        key={meta.label}
                        className="flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                      >
                        <dt className="shrink-0 font-mono text-[10px] font-bold tracking-wider text-slate-400">
                          {meta.label}
                        </dt>
                        <dd className="text-right font-semibold text-slate-800">
                          {meta.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </header>

            {/* 01. Tentang MyERP Plus */}
            {sections[0] && (
              <section
                id={sections[0].id}
                className="scroll-mt-24 border-b border-slate-200/80 py-10"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 items-center rounded-md bg-blue-600 px-2 font-mono text-[11px] font-bold text-white">
                    {sections[0].number}
                  </span>
                  <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
                    {sections[0].heading}
                  </h2>
                </div>

                <p className="mt-4 text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
                  {sections[0].lead}
                </p>

                {sections[0].paragraphs?.map((para, idx) => (
                  <p
                    key={idx}
                    className="mt-3 text-xs leading-relaxed text-slate-500 sm:text-sm"
                  >
                    {para}
                  </p>
                ))}

                {sections[0].highlights && sections[0].highlights.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200/70 pt-6 sm:grid-cols-2">
                    {sections[0].highlights.map((item) => {
                      const subKey = `hl-${item.title}`;
                      const isHighlighted = selectedSubKey === subKey;
                      return (
                        <div
                          key={item.title}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            setActiveId(sections[0].id);
                            setSelectedSubKey(subKey);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveId(sections[0].id);
                              setSelectedSubKey(subKey);
                            }
                          }}
                          className={`group cursor-pointer rounded-xl border p-4 transition-all duration-200 ${
                            isHighlighted
                              ? "border-blue-600 bg-blue-50/75 shadow-[0_0_0_1px_rgba(37,99,235,0.25)]"
                              : "border-slate-200/80 bg-white/75 hover:border-blue-400 hover:bg-blue-50/40"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className={`h-3.5 w-1 shrink-0 rounded-full transition-colors ${
                                isHighlighted
                                  ? "bg-blue-600"
                                  : "bg-blue-200 group-hover:bg-blue-500"
                              }`}
                            />
                            <h3
                              className={`text-sm font-bold transition-colors ${
                                isHighlighted
                                  ? "text-blue-700"
                                  : "text-[#0B132B] group-hover:text-blue-700"
                              }`}
                            >
                              {item.title}
                            </h3>
                          </div>
                          <p className="mt-1.5 pl-3 text-xs leading-relaxed text-slate-500">
                            {item.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* 02. Visi & Misi */}
            {sections[1] && (
              <section
                id={sections[1].id}
                className="scroll-mt-24 border-b border-slate-200/80 py-10"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 items-center rounded-md bg-blue-600 px-2 font-mono text-[11px] font-bold text-white">
                    {sections[1].number}
                  </span>
                  <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
                    {sections[1].heading}
                  </h2>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {sections[1].lead}
                </p>

                {sections[1].vision && (() => {
                  const visionKey = "vision-main";
                  const isVisionHighlighted = selectedSubKey === visionKey;
                  return (
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        setActiveId(sections[1].id);
                        setSelectedSubKey(visionKey);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(sections[1].id);
                          setSelectedSubKey(visionKey);
                        }
                      }}
                      className={`mt-6 cursor-pointer rounded-xl border p-4 transition-all duration-200 ${
                        isVisionHighlighted
                          ? "border-blue-600 bg-blue-50/80 shadow-[0_0_0_1px_rgba(37,99,235,0.25)]"
                          : "border-blue-200/70 bg-blue-50/35 hover:border-blue-500 hover:bg-blue-50/60"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-1 rounded-full bg-blue-600"
                        />
                        <Target className="h-4 w-4" />
                        <span>{sections[1].vision!.title}</span>
                      </div>
                      <p className="mt-2 pl-3 text-sm font-semibold leading-relaxed text-[#0B132B]">
                        {sections[1].vision!.description}
                      </p>
                    </div>
                  );
                })()}

                {sections[1].missions && sections[1].missions.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200/70 pt-6 md:grid-cols-3">
                    {sections[1].missions.map((mission, idx) => {
                      const missionKey = `mission-${mission.title}`;
                      const isHighlighted = selectedSubKey === missionKey;
                      return (
                        <div
                          key={mission.title}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            setActiveId(sections[1].id);
                            setSelectedSubKey(missionKey);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveId(sections[1].id);
                              setSelectedSubKey(missionKey);
                            }
                          }}
                          className={`group cursor-pointer rounded-xl border p-4 transition-all duration-200 ${
                            isHighlighted
                              ? "border-blue-600 bg-blue-50/75 shadow-[0_0_0_1px_rgba(37,99,235,0.25)]"
                              : "border-slate-200/80 bg-white/75 hover:border-blue-400 hover:bg-blue-50/40"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className={`h-3.5 w-1 shrink-0 rounded-full transition-colors ${
                                isHighlighted
                                  ? "bg-blue-600"
                                  : "bg-blue-200 group-hover:bg-blue-500"
                              }`}
                            />
                            <span className="font-mono text-[10px] font-bold text-blue-600">
                              MISI 0{idx + 1}
                            </span>
                          </div>
                          <h3
                            className={`mt-1.5 text-sm font-bold transition-colors ${
                              isHighlighted
                                ? "text-blue-700"
                                : "text-[#0B132B] group-hover:text-blue-700"
                            }`}
                          >
                            {mission.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                            {mission.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* 03. Keunggulan Utama */}
            {sections[2] && (
              <section
                id={sections[2].id}
                className="scroll-mt-24 border-b border-slate-200/80 py-10"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 items-center rounded-md bg-blue-600 px-2 font-mono text-[11px] font-bold text-white">
                    {sections[2].number}
                  </span>
                  <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
                    {sections[2].heading}
                  </h2>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {sections[2].lead}
                </p>

                {sections[2].pillars && sections[2].pillars.length > 0 && (
                  <div className="mt-6 space-y-3.5 border-t border-slate-200/70 pt-6">
                    {sections[2].pillars.map((pillar) => {
                      const pillarKey = `pillar-${pillar.title}`;
                      const isHighlighted = selectedSubKey === pillarKey;
                      return (
                        <div
                          key={pillar.title}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            setActiveId(sections[2].id);
                            setSelectedSubKey(pillarKey);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveId(sections[2].id);
                              setSelectedSubKey(pillarKey);
                            }
                          }}
                          className={`group cursor-pointer rounded-xl border p-4 transition-all duration-200 ${
                            isHighlighted
                              ? "border-blue-600 bg-blue-50/75 shadow-[0_0_0_1px_rgba(37,99,235,0.25)]"
                              : "border-slate-200/80 bg-white/75 hover:border-blue-400 hover:bg-blue-50/40"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className={`h-3.5 w-1 shrink-0 rounded-full transition-colors ${
                                isHighlighted
                                  ? "bg-blue-600"
                                  : "bg-blue-200 group-hover:bg-blue-500"
                              }`}
                            />
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-blue-600">
                              <Sparkles className="h-3 w-3" />
                              <span>{pillar.tag}</span>
                            </span>
                          </div>
                          <h3
                            className={`mt-1.5 text-base font-bold transition-colors ${
                              isHighlighted
                                ? "text-blue-700"
                                : "text-[#0B132B] group-hover:text-blue-700"
                            }`}
                          >
                            {pillar.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
                            {pillar.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* 04. Cakupan Modul & Layanan */}
            {sections[3] && (
              <section
                id={sections[3].id}
                className="scroll-mt-24 border-b border-slate-200/80 py-10"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 items-center rounded-md bg-blue-600 px-2 font-mono text-[11px] font-bold text-white">
                    {sections[3].number}
                  </span>
                  <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
                    {sections[3].heading}
                  </h2>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {sections[3].lead}
                </p>

                {sections[3].modules && sections[3].modules.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-200/70 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                    {sections[3].modules.map((modName) => {
                      const modHref = getModuleHref(modName);
                      const modKey = `mod-${modName}`;
                      const isHighlighted = selectedSubKey === modKey;

                      const itemClassName = `group flex items-center justify-between gap-2.5 rounded-xl border px-3.5 py-3 text-xs font-semibold transition-all duration-200 ${
                        isHighlighted
                          ? "border-blue-600 bg-blue-50/85 text-blue-700 shadow-[0_0_0_1px_rgba(37,99,235,0.25)]"
                          : "border-slate-200/80 bg-white/80 text-slate-800 hover:border-blue-400 hover:bg-blue-50/45 hover:text-blue-700"
                      }`;

                      if (modHref) {
                        return (
                          <Link
                            key={modName}
                            href={modHref}
                            onClick={() => {
                              setActiveId(sections[3].id);
                              setSelectedSubKey(modKey);
                            }}
                            className={itemClassName}
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <span
                                aria-hidden="true"
                                className={`h-3.5 w-1 shrink-0 rounded-full transition-colors ${
                                  isHighlighted
                                    ? "bg-blue-600"
                                    : "bg-blue-200 group-hover:bg-blue-600"
                                }`}
                              />
                              <CheckCircle2
                                className={`h-4 w-4 shrink-0 transition-colors ${
                                  isHighlighted
                                    ? "text-blue-600"
                                    : "text-blue-600/80 group-hover:text-blue-600"
                                }`}
                              />
                              <span className="truncate">{modName}</span>
                            </span>
                            <ArrowUpRight
                              className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                                isHighlighted
                                  ? "text-blue-600"
                                  : "text-slate-400 group-hover:text-blue-600"
                              }`}
                            />
                          </Link>
                        );
                      }

                      return (
                        <div
                          key={modName}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            setActiveId(sections[3].id);
                            setSelectedSubKey(modKey);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveId(sections[3].id);
                              setSelectedSubKey(modKey);
                            }
                          }}
                          className={`cursor-pointer ${itemClassName}`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className={`h-3.5 w-1 shrink-0 rounded-full transition-colors ${
                                isHighlighted
                                  ? "bg-blue-600"
                                  : "bg-blue-200 group-hover:bg-blue-600"
                              }`}
                            />
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                            <span className="truncate">{modName}</span>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {sections[3].customizationNote && (
                  <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-200/70 bg-blue-50/45 p-4 text-xs leading-relaxed text-slate-600">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-1 shrink-0 rounded-full bg-blue-600"
                    />
                    <Layers className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <p>{sections[3].customizationNote}</p>
                  </div>
                )}
              </section>
            )}

            {/* 05. Tim Kami (Foto Dummy) */}
            {sections[4] && (
              <section
                id={sections[4].id}
                className="scroll-mt-24 border-b border-slate-200/80 py-10"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 items-center rounded-md bg-blue-600 px-2 font-mono text-[11px] font-bold text-white">
                    {sections[4].number}
                  </span>
                  <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
                    {sections[4].heading}
                  </h2>
                </div>

                <p className="mt-4 flex items-center gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  <Users className="h-4 w-4 shrink-0 text-blue-600" />
                  <span>{sections[4].lead}</span>
                </p>

                {sections[4].members && sections[4].members.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-5 border-t border-slate-200/70 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                    {sections[4].members.map((member) => {
                      const memberKey = `member-${member.name}`;
                      const isHighlighted = selectedSubKey === memberKey;
                      return (
                        <article
                          key={member.name}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            setActiveId(sections[4].id);
                            setSelectedSubKey(memberKey);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveId(sections[4].id);
                              setSelectedSubKey(memberKey);
                            }
                          }}
                          className={`group flex cursor-pointer flex-col rounded-xl border p-4 transition-all duration-200 ${
                            isHighlighted
                              ? "border-blue-600 bg-blue-50/75 shadow-[0_0_0_1px_rgba(37,99,235,0.25)]"
                              : "border-slate-200/80 bg-white/75 hover:border-blue-400 hover:bg-blue-50/40"
                          }`}
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-blue-100 bg-blue-50">
                            <Image
                              src={member.avatar}
                              alt={`Foto profil ${member.name}`}
                              fill
                              sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw"
                              className="object-cover"
                            />
                          </div>

                          <div className="mt-3.5 flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className={`h-3.5 w-1 shrink-0 rounded-full transition-colors ${
                                isHighlighted
                                  ? "bg-blue-600"
                                  : "bg-blue-200 group-hover:bg-blue-500"
                              }`}
                            />
                            <h3
                              className={`text-sm font-extrabold transition-colors ${
                                isHighlighted
                                  ? "text-blue-700"
                                  : "text-[#0B132B] group-hover:text-blue-700"
                              }`}
                            >
                              {member.name}
                            </h3>
                          </div>
                          <p className="mt-0.5 pl-3 text-[11px] font-semibold text-blue-600">
                            {member.role}
                          </p>
                          <p className="mt-2 pl-3 text-xs leading-relaxed text-slate-500">
                            {member.bio}
                          </p>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* Ajakan Konsultasi */}
            <section className="flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-extrabold tracking-tight text-[#0B132B] sm:text-lg">
                  {tentangData.cta.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {tentangData.cta.description}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <Link
                  href={tentangData.cta.secondaryHref}
                  className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-700"
                >
                  {tentangData.cta.secondaryLabel}
                </Link>
                <a
                  href={siteConfig.trial.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
                >
                  <span>{tentangData.cta.primaryButton}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}