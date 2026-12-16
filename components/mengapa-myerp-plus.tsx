"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import { getSiteConfig } from "@/lib/content-data";
import { localizePath, type Locale } from "@/lib/i18n";

type ReasonItem = {
  id: string;
  tag: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

type MengapaConfig = {
  badge: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  reasons: ReasonItem[];
  cta: {
    title: string;
    description: string;
    primaryButton: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
};

type MengapaMyerpPlusPageProps = {
  locale?: Locale;
};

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

/** Lompat langsung ke paling atas halaman, tanpa animasi gulir */
function jumpToTop() {
  if (typeof window === "undefined") return;
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  root.style.scrollBehavior = previous;
}

export function MengapaMyerpPlusPage({
  locale = "id",
}: MengapaMyerpPlusPageProps) {
  const activeConfig = getSiteConfig(locale) as unknown as {
    mengapaMyerpPlus: MengapaConfig;
    trial: { formUrl: string };
  };
  const data = activeConfig.mengapaMyerpPlus;

  // Setiap halaman ini dibuka, langsung mulai dari paling atas
  // (dilewati jika alamat memakai #bagian agar tautan anchor tetap berfungsi)
  useEffect(() => {
    if (window.location.hash) return;
    jumpToTop();
  }, []);

  return (
    <main className="w-full bg-white pt-24 pb-16 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. Header Pembuka Terpusat */}
        <section className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#005FB1]/25 bg-[#005FB1]/[0.06] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#005FB1]">
            <Sparkles className="h-3 w-3" />
            {data.badge}
          </span>

          <h1 className="mt-5 text-[26px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-[32px] lg:text-[38px]">
            {data.title}
          </h1>

          <p className="mt-5 text-[13.5px] leading-loose text-slate-600 sm:text-[15px]">
            {data.subtitle}
          </p>

          <div className="mt-9 flex justify-center">
            <a
              href={activeConfig.trial.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#005FB1] px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition-colors hover:bg-[#004c91]"
            >
              <span>{data.primaryCtaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* 2. Blok Selang-Seling: Penjelasan <-> Gambar */}
        <section className="mt-24 space-y-28 sm:mt-32 sm:space-y-36">
          {data.reasons.map((item, index) => {
            const isImageLeft = index % 2 === 1;

            return (
              <div
                key={item.id}
                className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-20"
              >
                {/* Kolom Penjelasan */}
                <div
                  className={`space-y-5 lg:col-span-6 ${
                    isImageLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#005FB1]/15 bg-[#005FB1]/[0.06] text-[#005FB1]">
                    <Layers className="h-4 w-4" />
                  </div>

                  <p className="pt-1 text-[11px] font-bold uppercase tracking-widest text-[#005FB1]">
                    {item.tag}
                  </p>

                  <h2 className="text-[22px] font-extrabold leading-snug tracking-tight text-slate-900 sm:text-[26px]">
                    {item.title}
                  </h2>

                  <p className="pt-1 text-[13.5px] leading-loose text-slate-600 sm:text-[15px]">
                    {item.description}
                  </p>
                </div>

                {/* Kolom Gambar (tanpa card pembungkus) */}
                <div
                  className={`lg:col-span-6 ${
                    isImageLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </div>

      {/* 3. Bagian CTA Penutup Full-Width dengan Gradasi Soft */}
      <section className="relative mt-28 w-full overflow-hidden border-y border-[#005FB1]/10 bg-gradient-to-r from-[#005FB1]/[0.04] via-[#eef5fc] to-[#005FB1]/[0.09] py-16 text-center sm:mt-36 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-64 w-96 -translate-x-1/2 rounded-full bg-[#005FB1]/[0.07] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-96 translate-x-1/2 rounded-full bg-sky-300/20 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[22px] font-extrabold leading-snug tracking-tight text-[#0B132B] sm:text-[28px]">
            {data.cta.title}
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-[13.5px] leading-loose text-slate-600 sm:text-[15px]">
            {data.cta.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={activeConfig.trial.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#005FB1] px-5 py-3 text-[13px] font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#004c91] hover:shadow-md active:translate-y-0"
            >
              <span>{data.cta.primaryButton}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <Link
              href={toLocalizedHref(data.cta.secondaryHref, locale)}
              className="inline-flex items-center justify-center rounded-xl border border-slate-300/90 bg-white px-5 py-3 text-[13px] font-bold text-slate-800 shadow-2xs transition-colors hover:border-[#005FB1]/35 hover:bg-white hover:text-[#005FB1]"
            >
              {data.cta.secondaryLabel}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}