"use client";

import React, { useState } from "react";
import { FileText, ShieldCheck, SlidersVertical, UserCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getSiteConfig } from "@/lib/content-data";
import type { Locale } from "@/lib/i18n";

type WorkflowItem = {
  id: string | number;
  accent: string;
  title: string;
  description: string;
};

type WorkflowConfig = {
  badge: string;
  title: string;
  subtitle: string;
  items: WorkflowItem[];
};

type WorkflowIntegritasProps = {
  locale?: Locale;
};

// Ikon tiap pilar
const iconMap: Record<string, LucideIcon> = {
  validasi: ShieldCheck,
  role: UserCheck,
  laporan: FileText,
  custom: SlidersVertical,
};

// Class ditulis lengkap agar tidak dihapus Tailwind saat build
const accentMap: Record<string, string> = {
  blue: "bg-[#005FB1]",
  indigo: "bg-indigo-600",
  emerald: "bg-emerald-600",
  amber: "bg-amber-600",
};

export function WorkflowIntegritas({ locale = "id" }: WorkflowIntegritasProps) {
  const config = getSiteConfig(locale) as unknown as { workflow: WorkflowConfig };
  const data = config.workflow;
  const [activeId, setActiveId] = useState<string | number | null>(null);

  return (
    <section
      id="workflow"
      className="w-full overflow-x-clip bg-gradient-to-b from-white via-[#f5f8ff] to-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <span data-reveal className="mb-4 inline-flex items-center rounded-full border border-[#005FB1]/25 bg-[#005FB1]/[0.06] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#005FB1] sm:text-[11px]">
            {data.badge}
          </span>
          <h2 data-reveal data-reveal-delay="1" className="text-2xl font-extrabold leading-tight tracking-tight text-[#0B132B] sm:text-3xl lg:text-4xl">
            {data.title}
          </h2>
          <p data-reveal data-reveal-delay="2" className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {data.subtitle}
          </p>
        </div>

        {/* Grid 4 pilar */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {data.items.map((item, index) => {
            const Icon = iconMap[item.id] ?? ShieldCheck;
            const iconBg = accentMap[item.accent] ?? accentMap.blue;
            const isSelected = activeId === item.id;

            return (
              <div
                key={item.id}
                data-reveal
                data-reveal-delay={index > 0 ? Math.min(index, 5) : undefined}
                onClick={() =>
                  setActiveId((prev) => (prev === item.id ? null : item.id))
                }
                className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#005FB1]/40 hover:shadow-[0_16px_32px_-14px_rgba(0,95,177,0.3)] active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 ${
                  isSelected
                    ? "-translate-y-1 border-[#005FB1]/35 shadow-[0_16px_32px_-14px_rgba(0,95,177,0.3)]"
                    : "border-slate-200 shadow-[0_4px_20px_rgba(15,23,42,0.05)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-[#005FB1] to-sky-400 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none ${
                    isSelected ? "scale-x-100" : "scale-x-0"
                  }`}
                />

                <span
                  className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl text-white ${iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </span>

                <h3 className="mb-3 text-base font-bold leading-snug tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-[#004c91] sm:text-[17px]">
                  {item.title}
                </h3>

                <p className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}