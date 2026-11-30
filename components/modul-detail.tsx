"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Repeat } from "lucide-react";
import { siteConfig } from "@/lib/content-data";
import { useDemoModal } from "./demo-modal";

type IntegrationPart = { text: string; highlight?: boolean };

type ModulPreview = {
  src: string;
  alt?: string;
  caption?: string;
};

type ModulVideo = {
  /** ID video YouTube, contoh: "M7lc1UVf-VE" dari youtube.com/watch?v=M7lc1UVf-VE */
  youtubeId: string;
  title?: string;
};

type ModulDetailData = {
  number: number;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageCaption: string;
  integrationLabel: string;
  integration: IntegrationPart[];
  features: { title: string; description: string }[];
  workflow: string[];
  /** Opsional: daftar gambar preview interface (slider) */
  previews?: ModulPreview[];
  /** Opsional: video presentasi/tutorial */
  video?: ModulVideo;
};

// Data detail semua modul, dicari berdasarkan slug
const detailItems: Record<string, ModulDetailData | undefined> =
  siteConfig.modulDetail.items;

// Lebar sama dengan navbar agar tepi kiri-kanan sejajar
const containerClass = "mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8";

/* -------------------------------------------------------------------------- */
/*  Slider preview interface                                                  */
/* -------------------------------------------------------------------------- */

function PreviewCarousel({ items }: { items: ModulPreview[] }) {
  const [index, setIndex] = useState<number>(0);
  const total = items.length;

  if (total === 0) return null;

  const safeIndex = Math.min(index, total - 1);
  const current = items[safeIndex];

  const goTo = (next: number) => {
    setIndex(((next % total) + total) % total);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="relative aspect-[16/9] w-full bg-slate-100">
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt ?? current.caption ?? "Contoh tampilan modul"}
          fill
          sizes="(min-width: 1024px) 960px, 100vw"
          className="object-contain"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              aria-label="Gambar sebelumnya"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white hover:text-blue-600"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              aria-label="Gambar berikutnya"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white hover:text-blue-600"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {(current.caption || total > 1) && (
        <div className="flex flex-col items-center gap-3 px-4 py-4">
          {current.caption && (
            <p className="text-center text-xs leading-relaxed text-slate-500">
              {current.caption}
            </p>
          )}

          {total > 1 && (
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Pilih gambar"
            >
              {items.map((item, dotIndex) => {
                const isActive = dotIndex === safeIndex;
                return (
                  <button
                    key={`${item.src}-${dotIndex}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Tampilkan gambar ${dotIndex + 1}`}
                    onClick={() => goTo(dotIndex)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                      isActive
                        ? "w-5 bg-blue-600"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function ModulDetail({ slug }: { slug: string }) {
  const { openDemo } = useDemoModal();
  const labels = siteConfig.modulDetail;
  const modules = siteConfig.modul.items;
  const detail = detailItems[slug];

  if (!detail) return null;

  const fullTitle = `${detail.number}. ${detail.title}`;
  const previews = detail.previews ?? [];
  const video = detail.video;

  return (
    <main className="relative isolate w-full overflow-hidden bg-white">
      {/* Animasi latar: cahaya biru tipis bergerak pelan */}
      <style>{`
        @keyframes myerp-modul-blob-1 {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(60px, 40px, 0) scale(1.12); }
          100% { transform: translate3d(20px, 80px, 0) scale(0.95); }
        }
        @keyframes myerp-modul-blob-2 {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-70px, 50px, 0) scale(1.1); }
          100% { transform: translate3d(-20px, -20px, 0) scale(0.96); }
        }
        @keyframes myerp-modul-blob-3 {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(80px, -40px, 0) scale(1.15); }
          100% { transform: translate3d(-60px, -10px, 0) scale(1); }
        }
        .myerp-modul-blob-1 { animation: myerp-modul-blob-1 18s ease-in-out infinite alternate; will-change: transform; }
        .myerp-modul-blob-2 { animation: myerp-modul-blob-2 22s ease-in-out infinite alternate; will-change: transform; }
        .myerp-modul-blob-3 { animation: myerp-modul-blob-3 26s ease-in-out infinite alternate; will-change: transform; }
        @media (prefers-reduced-motion: reduce) {
          .myerp-modul-blob-1, .myerp-modul-blob-2, .myerp-modul-blob-3 {
            animation: none;
          }
        }
      `}</style>

      {/* Lapisan latar (di belakang konten) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#f6f9ff] via-white to-white">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(148,163,184,0.2) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="myerp-modul-blob-1 absolute -left-24 -top-32 h-[420px] w-[420px] rounded-full bg-blue-500/15 blur-3xl sm:h-[520px] sm:w-[520px]" />
        <div className="myerp-modul-blob-2 absolute -right-28 -top-16 h-[380px] w-[380px] rounded-full bg-sky-400/15 blur-3xl sm:h-[480px] sm:w-[480px]" />
        <div className="myerp-modul-blob-3 absolute left-1/3 top-[30%] h-[360px] w-[360px] rounded-full bg-indigo-400/10 blur-3xl sm:h-[460px] sm:w-[460px]" />
      </div>

      {/* Navigasi antar modul */}
      <div className="w-full border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className={`${containerClass} flex items-center gap-3 py-3`}>
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {labels.subNavLabel}
          </span>
          <div className="flex gap-2 overflow-x-auto">
            {modules.map((mod, index) => {
              const isActive = mod.id === slug;
              return (
                <Link
                  key={mod.id}
                  href={mod.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-[11px] font-semibold ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {index + 1}. {mod.title}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className={`${containerClass} space-y-10 pb-16 pt-8 sm:space-y-12`}>
        {/* Hero modul */}
        <section className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-[58fr_42fr]">
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              {detail.eyebrow}
            </p>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0B132B] sm:text-4xl">
              {fullTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {detail.description}
            </p>

            <div className="mt-6 flex items-start gap-2.5 border-t border-slate-100 pt-5 text-xs">
              <Repeat className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
              <p className="leading-relaxed text-slate-500">
                <span className="font-bold text-slate-900">
                  {detail.integrationLabel}
                </span>{" "}
                {detail.integration.map((part, index) => (
                  <span
                    key={index}
                    className={part.highlight ? "text-blue-600" : undefined}
                  >
                    {part.text}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Foto dengan keterangan di bawah */}
          <div className="relative min-h-[220px] bg-gradient-to-br from-slate-200 to-slate-300">
            <Image
              src={detail.image}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
            <p className="absolute inset-x-3 bottom-3 rounded-lg bg-white/90 px-3 py-2 text-[11px] leading-snug text-slate-700 backdrop-blur-sm">
              {detail.imageCaption}
            </p>
          </div>
        </section>

        {/* Ruang lingkup dan fitur utama */}
        <section>
          <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
            {labels.featuresTitle}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {labels.featuresSubtitle} {fullTitle}.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {detail.features.map((feature, index) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex gap-3">
                  <span className="mt-0.5 shrink-0 font-mono text-[10px] font-bold text-slate-400">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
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

        {/* Alur kerja dan siklus dokumen */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
          <h2 className="text-base font-extrabold tracking-tight text-[#0B132B] sm:text-lg">
            {labels.workflowTitle}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {detail.workflow.map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white font-mono text-[11px] font-bold text-slate-600">
                  {index + 1}
                </span>
                <span className="text-xs font-semibold leading-snug text-slate-800">
                  {step}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* BARU: Contoh tampilan (preview interface) */}
        {previews.length > 0 && (
          <section>
            <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
              Contoh Tampilan
            </h2>
            <div className="mt-5">
              <PreviewCarousel key={slug} items={previews} />
            </div>
          </section>
        )}

        {/* BARU: Video presentasi / tutorial */}
        {video && video.youtubeId && (
          <section>
            <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
              Video Presentasi
            </h2>
            <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                title={video.title ?? `Video presentasi ${detail.title}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </section>
        )}

        {/* Ajakan diskusi */}
        <section className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-base font-extrabold tracking-tight text-[#0B132B] sm:text-lg">
              {labels.ctaTitle} {fullTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500">{labels.ctaText}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={openDemo}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              {labels.demoButton}
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg bg-slate-100 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-200"
            >
              {labels.backButton}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}