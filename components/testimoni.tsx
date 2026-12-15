"use client";

import React, { useEffect, useRef, useState } from "react";
import { getSiteConfig } from "@/lib/content-data";
import type { Locale } from "@/lib/i18n";

type ImpactItem = {
  id: string | number;
  accent: string;
  value: string;
  label: string;
};

type ImpactConfig = {
  badge: string;
  title: string;
  items: ImpactItem[];
};

type TestimoniSectionProps = {
  locale?: Locale;
};

// Class ditulis lengkap agar tidak dihapus Tailwind saat build
const accentMap: Record<string, string> = {
  emerald: "text-emerald-400",
  blue: "text-[#4ea3ef]",
  cyan: "text-cyan-400",
  amber: "text-amber-400",
  purple: "text-purple-400",
};

// Font monospace untuk angka
const monoFont =
  "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

// Jeda antar kartu saat muncul (ms)
const STAGGER_MS = 80;

export function TestimoniSection({ locale = "id" }: TestimoniSectionProps) {
  const config = getSiteConfig(locale) as unknown as { impact: ImpactConfig };
  const data = config.impact;
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState<boolean>(false);

  // Mulai animasi masuk saat deretan kartu terlihat di layar
  useEffect(() => {
    const node = gridRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimoni"
      className="w-full overflow-x-clip bg-gradient-to-br from-[#0B132B] via-[#0B132B] to-[#10265c] py-14 sm:py-16 lg:py-20"
    >
      <style>{`
        @keyframes myerp-impact-in {
          from { opacity: 0; transform: translate3d(0, 14px, 0) scale(0.97); }
          to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        }
        .myerp-impact-card { opacity: 0; }
        .myerp-impact-grid.is-in .myerp-impact-card {
          opacity: 1;
          animation: myerp-impact-in 600ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
          animation-delay: var(--myerp-delay, 0ms);
        }
        @media (prefers-reduced-motion: reduce) {
          .myerp-impact-card { opacity: 1; }
          .myerp-impact-grid.is-in .myerp-impact-card { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <span data-reveal className="mb-4 inline-flex items-center rounded-full border border-[#005FB1]/30 bg-[#005FB1]/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#4ea3ef] sm:text-[11px]">
            {data.badge}
          </span>
          <h2 data-reveal data-reveal-delay="1" className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
            {data.title}
          </h2>
        </div>

        {/* Kartu metrik: muncul bergantian saat terlihat, terangkat sedikit saat di-hover */}
        <div
          ref={gridRef}
          className={`myerp-impact-grid grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5 ${
            inView ? "is-in" : ""
          }`}
        >
          {data.items.map((item, index) => {
            const valueColor = accentMap[item.accent] ?? accentMap.blue;

            return (
              <div
                key={item.id}
                style={
                  {
                    "--myerp-delay": `${index * STAGGER_MS}ms`,
                  } as React.CSSProperties
                }
                className="myerp-impact-card group flex cursor-default flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 px-4 py-6 text-center transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out last:col-span-2 hover:-translate-y-1 hover:border-[#4ea3ef]/40 hover:bg-white/10 hover:shadow-[0_14px_34px_rgba(0,95,177,0.2)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:last:col-span-1"
              >
                <p
                  className={`text-3xl font-bold tracking-tight transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:text-4xl ${valueColor}`}
                  style={{ fontFamily: monoFont }}
                >
                  {item.value}
                </p>
                <p className="mt-3 text-[11px] font-semibold leading-snug text-white sm:text-xs">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}