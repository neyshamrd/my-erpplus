"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { getSiteConfig } from "@/lib/content-data";
import { localizePath, type Locale } from "@/lib/i18n";
import { FlowchartModal } from "./flowchart-modal";

type CtaBannerProps = {
  locale?: Locale;
  // Opsional: ikut dipanggil saat tombol "Download Flowchart ERP" diklik.
  // Pop up flowchart sudah ditangani langsung oleh komponen ini.
  onOpenFlowchart?: () => void;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  onPrimaryClick?: () => void;
  secondaryLabel?: string;
  secondaryHref?: string;
  showExtraActions?: boolean;
};

export function CtaBanner({
  locale = "id",
  onOpenFlowchart,
  title,
  description,
  primaryLabel,
  primaryHref,
  onPrimaryClick,
  secondaryLabel,
  secondaryHref,
  showExtraActions = true,
}: CtaBannerProps) {
  const config = getSiteConfig(locale) as unknown as {
    cta: {
      badge: string;
      title: string;
      description: string;
      demoText: string;
      flowchartText: string;
    };
    trial?: { formUrl?: string };
  };

  const data = config.cta;
  const [flowchartOpen, setFlowchartOpen] = useState(false);

  const fallbackTrialHref =
    config.trial?.formUrl ?? (locale === "en" ? "/en/demo" : "/demo");

  const displayTitle = title ?? data.title;
  const displayDescription = description ?? data.description;
  const displayPrimaryLabel = primaryLabel ?? data.demoText;
  const rawPrimaryHref =
    primaryHref ?? (onPrimaryClick ? undefined : fallbackTrialHref);
  const resolvedPrimaryHref = rawPrimaryHref
    ? localizePath(rawPrimaryHref, locale)
    : undefined;
  const resolvedSecondaryHref = secondaryHref
    ? localizePath(secondaryHref, locale)
    : undefined;

  const handleOpenFlowchart = () => {
    setFlowchartOpen(true);
    onOpenFlowchart?.();
  };

  const primaryClassName =
    "inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#0660bd] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_-6px_rgba(6,96,189,0.7)] transition-all duration-200 hover:bg-[#0a72dc] hover:shadow-[0_12px_32px_-6px_rgba(10,114,220,0.75)]";

  return (
    <section
      id="demo"
      className="w-full overflow-x-clip bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-3xl border border-white/5 bg-[#03040f] shadow-[0_24px_50px_-12px_rgba(15,23,42,0.45)]">
          {/* Cahaya dekoratif: biru di kanan atas, ungu di kiri bawah */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 -z-10 h-[360px] w-[360px] rounded-full bg-[#0a3a7a]/50 blur-3xl sm:h-[460px] sm:w-[460px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-[340px] w-[340px] rounded-full bg-[#3b1f8f]/40 blur-3xl sm:h-[420px] sm:w-[420px]"
          />

          <div className="flex flex-col gap-8 px-6 py-8 sm:px-10 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-12">
            {/* Kiri: teks */}
            <div className="max-w-xl">
              <span
                data-reveal
                className="mb-3 inline-flex items-center rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-bold text-white"
              >
                {data.badge}
              </span>
              <h2
                data-reveal
                data-reveal-delay="1"
                className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-[34px]"
              >
                {displayTitle}
              </h2>
              <p
                data-reveal
                data-reveal-delay="2"
                className="mt-3 max-w-lg text-xs leading-relaxed text-slate-300 sm:text-sm"
              >
                {displayDescription}
              </p>
            </div>

            {/* Kanan: tombol utama & opsional sekunder / flowchart */}
            <div
              data-reveal
              data-reveal-delay="3"
              className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row"
            >
              {resolvedPrimaryHref ? (
                resolvedPrimaryHref.startsWith("/") ? (
                  <Link href={resolvedPrimaryHref} className={primaryClassName}>
                    {displayPrimaryLabel}
                  </Link>
                ) : (
                  <a
                    href={resolvedPrimaryHref}
                    {...(resolvedPrimaryHref.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={primaryClassName}
                  >
                    {displayPrimaryLabel}
                  </a>
                )
              ) : (
                <button
                  type="button"
                  onClick={onPrimaryClick}
                  className={primaryClassName}
                >
                  {displayPrimaryLabel}
                </button>
              )}

              {secondaryLabel && resolvedSecondaryHref ? (
                <Link
                  href={resolvedSecondaryHref}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-colors duration-200 hover:border-white/25 hover:bg-white/10"
                >
                  {secondaryLabel}
                </Link>
              ) : showExtraActions ? (
                <button
                  type="button"
                  onClick={handleOpenFlowchart}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-colors duration-200 hover:border-white/25 hover:bg-white/10"
                >
                  <Download className="h-4 w-4" />
                  <span>{data.flowchartText}</span>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Pop up flowchart (dirender lewat portal ke document.body) */}
      {showExtraActions && !(secondaryLabel && secondaryHref) && (
        <FlowchartModal
          open={flowchartOpen}
          onClose={() => setFlowchartOpen(false)}
        />
      )}
    </section>
  );
}