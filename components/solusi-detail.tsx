"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Briefcase,
  Factory,
  Truck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/lib/content-data";
import { useDemoModal } from "./demo-modal";

type SolusiDetailData = {
  eyebrow: string;
  title: string;
  sectorName: string;
  description: string;
  configText: string;
  image: string;
  imageCaption: string;
  challenges: string[];
  workflow: string[];
  features: { title: string; description: string }[];
};

// Data detail semua solusi industri, dicari berdasarkan slug
const detailItems: Record<string, SolusiDetailData | undefined> =
  siteConfig.solusiDetail.items;

// Ikon kecil di baris konfigurasi pada hero
const iconMap: Record<string, LucideIcon> = {
  manufaktur: Factory,
  distribusi: Truck,
  jasa: Briefcase,
};

// Lebar sama dengan navbar agar tepi kiri-kanan sejajar
const containerClass = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

// Menyimpan solusi yang terakhir aktif, supaya indikator menu bisa
// meluncur dari posisi lama ke posisi baru saat berpindah halaman
let lastActiveSlug: string | null = null;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* -------------------------------------------------------------------------- */
/*  Navigasi antar solusi (indikator meluncur + auto-center)                  */
/* -------------------------------------------------------------------------- */

type SubNavSolusi = { id: string; title: string; href: string };

type IndicatorBox = { left: number; width: number };

function SolusiSubNav({
  items,
  activeId,
  label,
}: {
  items: SubNavSolusi[];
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
    return { left: el.offsetLeft, width: el.offsetWidth };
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
          <div className="relative flex w-max items-center gap-1 px-5 py-1">
            {/* Indikator aktif yang meluncur mulus antar tab */}
            {indicator && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-1 left-0 rounded-lg bg-blue-600 shadow-sm shadow-blue-600/25 will-change-transform"
                style={{
                  width: indicator.width,
                  transform: `translate3d(${indicator.left}px, 0, 0)`,
                  transition: animate
                    ? "transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1), width 360ms cubic-bezier(0.2, 0.8, 0.2, 1)"
                    : "none",
                }}
              />
            )}

            {items.map((group, index) => {
              const isActive = group.id === activeId;
              return (
                <Link
                  key={group.id}
                  ref={(el) => {
                    tabRefs.current[group.id] = el;
                  }}
                  href={group.href}
                  prefetch
                  aria-current={isActive ? "page" : undefined}
                  className={`relative z-10 shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-[11px] font-semibold transition-colors duration-200 ${
                    isActive
                      ? `text-white ${indicator ? "" : "bg-blue-600"}`
                      : "text-slate-600 hover:bg-blue-600/[0.07] hover:text-blue-700"
                  }`}
                >
                  {index + 1}. {group.title}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  Pembungkus animasi masuk (hanya saat halaman/solusi berganti)             */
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
/*  Halaman detail solusi industri                                            */
/* -------------------------------------------------------------------------- */

export function SolusiDetail({ slug }: { slug: string }) {
  const { openDemo } = useDemoModal();
  const labels = siteConfig.solusiDetail;
  const groups = siteConfig.industry.items;
  const detail = detailItems[slug];

  if (!detail) return null;

  const ConfigIcon = iconMap[slug] ?? Factory;

  return (
    <main className="relative isolate w-full overflow-x-clip bg-[#f8fbff] pt-16 sm:pt-20">
      <style>{`
        /* Animasi masuk lembut saat berpindah solusi */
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

      {/* Navigasi antar kelompok industri */}
      <SolusiSubNav
        items={groups}
        activeId={slug}
        label={labels.subNavLabel}
      />

      {/* key={slug} memastikan animasi masuk berjalan ulang di tiap solusi */}
      <div
        key={slug}
        className={`${containerClass} space-y-10 pb-16 pt-5 sm:space-y-12 sm:pt-6`}
      >
        {/* Hero */}
        <Reveal>
          <section className="group/hero grid overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(15,23,42,0.25)] motion-reduce:transition-none lg:grid-cols-[58fr_42fr]">
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                {detail.eyebrow}
              </p>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0B132B] sm:text-4xl">
                {detail.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {detail.description}
              </p>

              <div className="mt-6 flex items-center gap-2.5 border-t border-slate-100 pt-5 text-xs">
                <ConfigIcon className="h-4 w-4 shrink-0 text-blue-600" />
                <p className="leading-relaxed text-slate-500">
                  {detail.configText}{" "}
                  <span className="font-bold text-slate-900">
                    {detail.sectorName}
                  </span>
                </p>
              </div>
            </div>

            {/* Foto dengan keterangan di bawah */}
            <div className="relative min-h-[220px] overflow-hidden bg-slate-100">
              <Image
                src={detail.image}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover/hero:scale-105 motion-reduce:transition-none motion-reduce:group-hover/hero:scale-100"
              />
              <p className="absolute inset-x-3 bottom-3 rounded-lg bg-white/90 px-3 py-2 text-[11px] leading-snug text-slate-700 backdrop-blur-sm">
                {detail.imageCaption}
              </p>
            </div>
          </section>
        </Reveal>

        {/* Tantangan operasional dan alur proses bisnis */}
        <Reveal delay={60}>
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                {labels.challengesTitle}
              </h2>
              <ul className="mt-5 space-y-4">
                {detail.challenges.map((challenge, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="mt-0.5 shrink-0 font-mono text-[10px] font-bold text-rose-500">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {challenge}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                {labels.workflowTitle}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {detail.workflow.map((step, index) => (
                  <div
                    key={step}
                    className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-[0_12px_24px_-12px_rgba(37,99,235,0.3)] active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white font-mono text-[11px] font-bold text-slate-600 transition-all duration-300 group-hover:scale-110 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                      {index + 1}
                    </span>
                    <span className="text-xs font-semibold leading-snug text-slate-800 transition-colors duration-300 group-hover:text-blue-700">
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* Kapabilitas utama */}
        <Reveal delay={120}>
          <section>
            <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
              {labels.capabilitiesTitle} {detail.sectorName}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {labels.capabilitiesSubtitle} {detail.sectorName}.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {detail.features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_16px_32px_-14px_rgba(37,99,235,0.3)] active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-blue-600 to-sky-400 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                  <div className="flex gap-3">
                    <span className="mt-0.5 shrink-0 font-mono text-[10px] font-bold text-slate-400 transition-colors duration-300 group-hover:text-blue-600">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 transition-colors duration-300 group-hover:text-blue-700">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Ajakan diskusi */}
        <Reveal delay={180}>
          <section className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-blue-200 hover:shadow-[0_18px_40px_-20px_rgba(37,99,235,0.3)] motion-reduce:transition-none sm:p-7 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-base font-extrabold tracking-tight text-[#0B132B] sm:text-lg">
                {labels.ctaTitle} {detail.sectorName} {labels.ctaTitleSuffix}
              </h2>
              <p className="mt-1 text-xs text-slate-500">{labels.ctaText}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href={siteConfig.trial.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-[0_10px_20px_-8px_rgba(37,99,235,0.6)] active:translate-y-0 active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
              >
                {labels.demoButton}
              </a>
            </div>
          </section>
        </Reveal>
      </div>
    </main>
  );
}