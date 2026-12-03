"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Download, FileText, Maximize2, X } from "lucide-react";
import { siteConfig } from "@/lib/content-data";

type FlowStep = {
  tag: string;
  title: string;
  description: string;
};

type FlowModule = {
  id: string;
  tab: string;
  title: string;
  subtitle: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  steps: FlowStep[];
};

// Teks khusus halaman ini ada di `downloadAset`, data flowchart memakai `flowchart`
// (sama dengan popup "Download Flowchart ERP" di CTA banner)
const labels = siteConfig.downloadAset;
const flow = siteConfig.flowchart;
const modules = flow.modules as FlowModule[];

/* -------------------------------------------------------------------------- */
/*  Popup diagram (bisa digulir untuk melihat detail)                         */
/* -------------------------------------------------------------------------- */

function DiagramLightbox({
  module: mod,
  closeLabel,
  onClose,
}: {
  module: FlowModule;
  closeLabel: string;
  onClose: () => void;
}) {
  // Kunci scroll halaman selama popup terbuka
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  // Tutup dengan tombol Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mod.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="flex max-h-full w-full max-w-6xl flex-col">
        <p className="mb-3 pr-12 text-sm font-bold text-white">{mod.title}</p>
        <div className="overflow-auto rounded-xl bg-white shadow-2xl">
          <Image
            src={mod.image}
            alt={mod.alt}
            width={mod.width}
            height={mod.height}
            unoptimized
            className="h-auto w-[1100px] max-w-none sm:w-full sm:min-w-[900px]"
          />
        </div>
      </div>
    </div>,
    document.body
  );
}

/* -------------------------------------------------------------------------- */
/*  Halaman Download Aset                                                     */
/* -------------------------------------------------------------------------- */

export function DownloadAset() {
  const [activeId, setActiveId] = useState<string>(modules[0]?.id ?? "");
  const [zoomOpen, setZoomOpen] = useState<boolean>(false);

  const active = modules.find((item) => item.id === activeId) ?? modules[0];

  if (!active) return null;

  return (
    <main className="w-full bg-[#f8f9fd]">
      {/* Header (tanpa background, jarak ke navbar diperlebar) */}
      <section className="w-full">
        <div className="mx-auto max-w-[1180px] px-4 pb-8 pt-20 text-center sm:px-6 sm:pb-10 sm:pt-24 lg:px-8 lg:pt-28">
          <h1 className="mx-auto max-w-3xl text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {labels.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {labels.description}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1180px] space-y-10 px-4 pb-20 pt-2 sm:px-6 lg:px-8">
        {/* Kartu dokumen lengkap */}
        <section className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_4px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FileText className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {labels.documentCaption}
              </p>
              <h2 className="mt-1 text-base font-extrabold leading-snug tracking-tight text-slate-900 sm:text-lg">
                {flow.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {flow.subtitle}
              </p>
            </div>
          </div>

          <a
            href={flow.downloadHref}
            download
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.6)] transition-all duration-200 hover:bg-blue-700"
          >
            <Download className="h-4 w-4" />
            {flow.downloadLabel}
          </a>
        </section>

        {/* Flowchart per modul */}
        <section>
          <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            {labels.flowchartTitle}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {labels.flowchartDescription}
          </p>

          {/* Tab modul */}
          <div
            className="mt-5 flex gap-2 overflow-x-auto pb-3 [scrollbar-width:thin]"
            role="tablist"
            aria-label={flow.tablistLabel}
          >
            {modules.map((item) => {
              const isActive = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-[11px] font-semibold transition-colors ${
                    isActive
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                  }`}
                >
                  {item.tab}
                </button>
              );
            })}
          </div>

          {/* Panel diagram */}
          <div
            key={active.id}
            className="mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_4px_rgba(15,23,42,0.04)]"
          >
            <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
              <div className="min-w-0">
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  {flow.moduleBadge}
                </span>
                <h3 className="mt-2 text-base font-extrabold leading-snug tracking-tight text-slate-900 sm:text-lg">
                  {active.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {active.subtitle}
                </p>
              </div>

              <a
                href={active.image}
                download
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700"
              >
                <Download className="h-3.5 w-3.5" />
                {labels.diagramDownloadLabel}
              </a>
            </div>

            <div className="bg-slate-50/70 p-4 sm:p-6">
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label={labels.zoomAriaLabel}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <Image
                  src={active.image}
                  alt={active.alt}
                  width={active.width}
                  height={active.height}
                  sizes="(min-width: 1180px) 1100px, 100vw"
                  className="h-auto w-full"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white opacity-90 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3" />
                  {labels.zoomLabel}
                </span>
              </button>
            </div>
          </div>

          {/* Tahapan alur */}
          <div className="mt-8">
            <h3 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
              {labels.stepsTitle}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {labels.stepsDescription}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {active.steps.map((step, index) => (
                <div
                  key={`${active.id}-${step.tag}-${index}`}
                  className="group flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white font-mono text-[11px] font-bold text-slate-600 transition-colors group-hover:border-blue-300 group-hover:text-blue-600">
                      {index + 1}
                    </span>
                    <span className="inline-flex max-w-[75%] items-center rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-blue-700">
                      <span className="truncate">{step.tag}</span>
                    </span>
                  </div>
                  <h4 className="mt-3 text-sm font-bold leading-snug text-slate-900">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {zoomOpen && (
        <DiagramLightbox
          module={active}
          closeLabel={flow.closeLabel}
          onClose={() => setZoomOpen(false)}
        />
      )}
    </main>
  );
}