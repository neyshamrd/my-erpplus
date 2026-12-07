"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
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

/* -------------------------------------------------------------------------- */
/*  Gaya bersama (hanya tampilan)                                             */
/* -------------------------------------------------------------------------- */

// Dasar semua kartu yang bisa dipilih: efek tekan + fokus keyboard
const CARD_BASE =
  "group relative cursor-pointer overflow-hidden rounded-xl border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100";

const CARD_SELECTED =
  "border-blue-600 bg-blue-50/75 shadow-[0_0_0_1px_rgba(37,99,235,0.25)]";

// Kartu biasa: terangkat sedikit dengan bayangan biru saat disorot
function cardState(isHighlighted: boolean): string {
  return isHighlighted
    ? CARD_SELECTED
    : "border-slate-200 bg-white hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_16px_32px_-14px_rgba(37,99,235,0.3)] motion-reduce:hover:translate-y-0";
}

// Garis gradasi biru di sisi atas kartu: muncul saat hover, tetap saat dipilih
function CardTopLine({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-blue-600 to-sky-400 transition-transform duration-500 ease-out motion-reduce:transition-none ${
        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
      }`}
    />
  );
}

// Penanda kecil di samping judul kartu
function CardMarker({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`h-3.5 w-1 shrink-0 rounded-full transition-colors ${
        active ? "bg-blue-600" : "bg-blue-200 group-hover:bg-blue-500"
      }`}
    />
  );
}

// Judul section: nomor, judul, lalu garis tipis yang memanjang
function SectionHeading({
  number,
  heading,
}: {
  number: string;
  heading: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg bg-blue-600 px-2 font-mono text-[11px] font-bold text-white">
        {number}
      </span>
      <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
        {heading}
      </h2>
      <span
        aria-hidden="true"
        className="hidden h-px flex-1 bg-slate-200 sm:block"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Halaman Tentang Perusahaan                                                */
/* -------------------------------------------------------------------------- */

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

  // Perilaku pilih yang sama untuk semua kartu: klik atau Enter/Spasi
  const selectableProps = (sectionId: string, key: string) => ({
    role: "button" as const,
    tabIndex: 0,
    onClick: () => {
      setActiveId(sectionId);
      setSelectedSubKey(key);
    },
    onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setActiveId(sectionId);
        setSelectedSubKey(key);
      }
    },
  });

  const s0: TentangSectionData | undefined = sections[0];
  const s1: TentangSectionData | undefined = sections[1];
  const s2: TentangSectionData | undefined = sections[2];
  const s3: TentangSectionData | undefined = sections[3];
  const s4: TentangSectionData | undefined = sections[4];

  const visionKey = "vision-main";
  const isVisionHighlighted = selectedSubKey === visionKey;

  return (
    <main className="min-h-screen bg-[#f8fbff] text-slate-800">
      <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-36">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[235px_minmax(0,1fr)] lg:items-start lg:gap-12">
          {/* Navigasi samping */}
          <aside
            aria-label={tentangData.navTitle}
            className="min-w-0 lg:sticky lg:top-24"
          >
            <nav className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-1 lg:overflow-visible">
              {sections.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => selectAndScroll(sec.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative flex shrink-0 cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs transition-all duration-200 max-lg:border max-lg:bg-white lg:w-full ${
                      isActive
                        ? "bg-blue-600/[0.08] font-bold text-blue-700 max-lg:border-blue-300"
                        : "font-medium text-slate-600 hover:bg-blue-600/[0.05] hover:text-slate-900 max-lg:border-slate-200"
                    }`}
                  >
                    {/* Indikator biru aktif */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-1/2 hidden h-4 w-1 -translate-y-1/2 rounded-r-full bg-blue-600 transition-transform duration-300 lg:block ${
                        isActive ? "scale-y-100" : "scale-y-0"
                      }`}
                    />
                    <span
                      className={`font-mono text-[10px] transition-colors ${
                        isActive
                          ? "text-blue-600"
                          : "text-slate-400 group-hover:text-blue-500"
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

          {/* Konten utama */}
          <div className="min-w-0">
            {/* Header / Ringkasan Profil (tanpa card) */}
            <header>
              <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0B132B] sm:text-4xl">
                {tentangData.title}
              </h1>

              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {tentangData.subtitle}
              </p>

              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-slate-200/70 pt-5 sm:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
                {tentangData.metaItems.map((meta) => (
                  <div key={meta.label} className="min-w-0">
                    <dt className="font-mono text-[10px] font-bold tracking-wider text-slate-400">
                      {meta.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      {meta.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </header>

            {/* 01. Tentang MyERP Plus */}
            {s0 && (
              <section id={s0.id} className="scroll-mt-28 pt-12">
                <SectionHeading number={s0.number} heading={s0.heading} />

                <div
                  className={`mt-6 grid grid-cols-1 gap-5 ${
                    s0.paragraphs && s0.paragraphs.length > 0
                      ? "lg:grid-cols-2 lg:gap-10"
                      : ""
                  }`}
                >
                  <p className="text-base font-semibold leading-relaxed text-[#0B132B] sm:text-lg">
                    {s0.lead}
                  </p>

                  {s0.paragraphs && s0.paragraphs.length > 0 && (
                    <div className="space-y-3">
                      {s0.paragraphs.map((para, idx) => (
                        <p
                          key={idx}
                          className="text-xs leading-relaxed text-slate-500 sm:text-sm"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                {s0.highlights && s0.highlights.length > 0 && (
                  <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {s0.highlights.map((item) => {
                      const subKey = `hl-${item.title}`;
                      const isHighlighted = selectedSubKey === subKey;
                      return (
                        <div
                          key={item.title}
                          {...selectableProps(s0.id, subKey)}
                          className={`${CARD_BASE} p-4 ${cardState(
                            isHighlighted
                          )}`}
                        >
                          <CardTopLine active={isHighlighted} />
                          <div className="flex items-center gap-2">
                            <CardMarker active={isHighlighted} />
                            <h3
                              className={`text-[13px] font-bold transition-colors ${
                                isHighlighted
                                  ? "text-blue-700"
                                  : "text-[#0B132B] group-hover:text-blue-700"
                              }`}
                            >
                              {item.title}
                            </h3>
                          </div>
                          <p className="mt-1.5 pl-3 text-[11px] leading-relaxed text-slate-500">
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
            {s1 && (
              <section id={s1.id} className="scroll-mt-28 pt-12">
                <SectionHeading number={s1.number} heading={s1.heading} />

                <p className="mt-5 max-w-3xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {s1.lead}
                </p>

                {s1.vision && (
                  <div
                    {...selectableProps(s1.id, visionKey)}
                    className={`${CARD_BASE} mt-6 flex items-start gap-3.5 p-4 sm:p-5 ${
                      isVisionHighlighted
                        ? CARD_SELECTED
                        : "border-blue-200/70 bg-blue-50/40 hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-[0_16px_32px_-14px_rgba(37,99,235,0.3)] motion-reduce:hover:translate-y-0"
                    }`}
                  >
                    <CardTopLine active={isVisionHighlighted} />
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition-transform duration-300 group-hover:scale-105">
                      <Target className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        {s1.vision.title}
                      </p>
                      <p className="mt-1.5 text-[13px] font-semibold leading-relaxed text-[#0B132B] sm:text-sm">
                        {s1.vision.description}
                      </p>
                    </div>
                  </div>
                )}

                {s1.missions && s1.missions.length > 0 && (
                  <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                    {s1.missions.map((mission, idx) => {
                      const missionKey = `mission-${mission.title}`;
                      const isHighlighted = selectedSubKey === missionKey;
                      return (
                        <div
                          key={mission.title}
                          {...selectableProps(s1.id, missionKey)}
                          className={`${CARD_BASE} p-4 ${cardState(
                            isHighlighted
                          )}`}
                        >
                          <CardTopLine active={isHighlighted} />
                          <div className="flex items-center gap-2">
                            <CardMarker active={isHighlighted} />
                            <span className="font-mono text-[10px] font-bold text-blue-600">
                              MISI 0{idx + 1}
                            </span>
                          </div>
                          <h3
                            className={`mt-2 text-[13px] font-bold transition-colors ${
                              isHighlighted
                                ? "text-blue-700"
                                : "text-[#0B132B] group-hover:text-blue-700"
                            }`}
                          >
                            {mission.title}
                          </h3>
                          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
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
            {s2 && (
              <section id={s2.id} className="scroll-mt-28 pt-12">
                <SectionHeading number={s2.number} heading={s2.heading} />

                <p className="mt-5 max-w-3xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {s2.lead}
                </p>

                {s2.pillars && s2.pillars.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {s2.pillars.map((pillar) => {
                      const pillarKey = `pillar-${pillar.title}`;
                      const isHighlighted = selectedSubKey === pillarKey;
                      return (
                        <div
                          key={pillar.title}
                          {...selectableProps(s2.id, pillarKey)}
                          className={`${CARD_BASE} p-4 ${cardState(
                            isHighlighted
                          )}`}
                        >
                          <CardTopLine active={isHighlighted} />
                          <div className="flex items-center gap-2">
                            <CardMarker active={isHighlighted} />
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-blue-600">
                              <Sparkles className="h-3 w-3" />
                              <span>{pillar.tag}</span>
                            </span>
                          </div>
                          <h3
                            className={`mt-2 text-sm font-bold transition-colors ${
                              isHighlighted
                                ? "text-blue-700"
                                : "text-[#0B132B] group-hover:text-blue-700"
                            }`}
                          >
                            {pillar.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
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
            {s3 && (
              <section id={s3.id} className="scroll-mt-28 pt-12">
                <SectionHeading number={s3.number} heading={s3.heading} />

                <p className="mt-5 max-w-3xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {s3.lead}
                </p>

                {s3.modules && s3.modules.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {s3.modules.map((modName) => {
                      const modHref = getModuleHref(modName);
                      const modKey = `mod-${modName}`;
                      const isHighlighted = selectedSubKey === modKey;

                      const itemClassName = `${CARD_BASE} flex items-center justify-between gap-2.5 px-3.5 py-3 text-xs font-semibold ${
                        isHighlighted
                          ? "border-blue-600 bg-blue-50/85 text-blue-700 shadow-[0_0_0_1px_rgba(37,99,235,0.25)]"
                          : "border-slate-200 bg-white text-slate-800 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 hover:shadow-[0_12px_24px_-12px_rgba(37,99,235,0.3)] motion-reduce:hover:translate-y-0"
                      }`;

                      if (modHref) {
                        return (
                          <Link
                            key={modName}
                            href={modHref}
                            onClick={() => {
                              setActiveId(s3.id);
                              setSelectedSubKey(modKey);
                            }}
                            className={itemClassName}
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <CardMarker active={isHighlighted} />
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
                          {...selectableProps(s3.id, modKey)}
                          className={itemClassName}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <CardMarker active={isHighlighted} />
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                            <span className="truncate">{modName}</span>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {s3.customizationNote && (
                  <div className="mt-5 flex items-start gap-3 rounded-xl border border-blue-200/70 bg-blue-50/45 p-4 text-xs leading-relaxed text-slate-600">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-1 shrink-0 rounded-full bg-blue-600"
                    />
                    <Layers className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <p>{s3.customizationNote}</p>
                  </div>
                )}
              </section>
            )}

            {/* 05. Tim Kami (Foto Dummy) */}
            {s4 && (
              <section id={s4.id} className="scroll-mt-28 pt-12">
                <SectionHeading number={s4.number} heading={s4.heading} />

                <p className="mt-5 flex items-center gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  <Users className="h-4 w-4 shrink-0 text-blue-600" />
                  <span>{s4.lead}</span>
                </p>

                {s4.members && s4.members.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {s4.members.map((member) => {
                      const memberKey = `member-${member.name}`;
                      const isHighlighted = selectedSubKey === memberKey;
                      return (
                        <article
                          key={member.name}
                          {...selectableProps(s4.id, memberKey)}
                          className={`${CARD_BASE} flex flex-col p-3.5 ${cardState(
                            isHighlighted
                          )}`}
                        >
                          <CardTopLine active={isHighlighted} />
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-blue-100 bg-blue-50">
                            <Image
                              src={member.avatar}
                              alt={`Foto profil ${member.name}`}
                              fill
                              sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw"
                              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                            />
                          </div>

                          <div className="mt-4 flex items-center gap-2">
                            <CardMarker active={isHighlighted} />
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
                          <p className="mt-1.5 pl-3 text-[11px] leading-relaxed text-slate-500">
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
            <section className="mt-14 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-blue-200 hover:shadow-[0_18px_40px_-20px_rgba(37,99,235,0.3)] motion-reduce:transition-none sm:flex-row sm:items-center sm:justify-between sm:p-7">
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
                  className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
                >
                  {tentangData.cta.secondaryLabel}
                </Link>
                <a
                  href={siteConfig.trial.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-[0_10px_20px_-8px_rgba(37,99,235,0.6)] active:translate-y-0 active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
                >
                  <span>{tentangData.cta.primaryButton}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}