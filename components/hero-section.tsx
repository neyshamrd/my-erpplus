"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { getSiteConfig } from "@/lib/content-data";
import type { Locale } from "@/lib/i18n";
import { HeroIllustration } from "./hero-illustration";

type HeroConfig = {
  badge: string;
  titleLine1: string;
  tittleLine2: string;
  titleHighlight: string;
  titleLine3: string;
  description: string;
  form: {
    title: string;
    placeholder: string;
    buttonText: string;
    checks: string[];
  };
};

type HeroSectionProps = {
  locale?: Locale;
};

// Pesan sukses setelah form dikirim (per bahasa)
const SUCCESS_MESSAGE: Record<Locale, string> = {
  id: "Terima kasih! Tim konsultan kami akan segera mengirimkan jadwal sesi demonstrasi ke email Anda.",
  en: "Thank you! Our consultant team will soon send the demo session schedule to your email.",
};

export function HeroSection({ locale = "id" }: HeroSectionProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const config = getSiteConfig(locale) as unknown as { hero: HeroConfig };
  const { hero } = config;

  // Setelah dikirim: tampilkan pesan hijau, kosongkan kolom email, tanpa pindah halaman
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="relative isolate overflow-hidden border-b border-slate-100 bg-gradient-to-b from-[#f6f9ff] via-white to-white">
      {/* Animasi latar: tiga cahaya biru tipis bergerak pelan */}
      <style>{`
        @keyframes myerp-hero-blob-1 {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(60px, 40px, 0) scale(1.12); }
          100% { transform: translate3d(20px, 80px, 0) scale(0.95); }
        }
        @keyframes myerp-hero-blob-2 {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-70px, 50px, 0) scale(1.1); }
          100% { transform: translate3d(-20px, -20px, 0) scale(0.96); }
        }
        @keyframes myerp-hero-blob-3 {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(80px, -40px, 0) scale(1.15); }
          100% { transform: translate3d(-60px, -10px, 0) scale(1); }
        }
        .myerp-hero-blob-1 { animation: myerp-hero-blob-1 18s ease-in-out infinite alternate; will-change: transform; }
        .myerp-hero-blob-2 { animation: myerp-hero-blob-2 22s ease-in-out infinite alternate; will-change: transform; }
        .myerp-hero-blob-3 { animation: myerp-hero-blob-3 26s ease-in-out infinite alternate; will-change: transform; }
        @media (prefers-reduced-motion: reduce) {
          .myerp-hero-blob-1, .myerp-hero-blob-2, .myerp-hero-blob-3 {
            animation: none;
          }
        }
      `}</style>

      {/* Lapisan latar (di belakang konten) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* Cahaya biru bergerak (versi tipis) */}
        <div className="myerp-hero-blob-1 absolute -left-24 -top-32 h-[420px] w-[420px] rounded-full bg-[#005FB1]/15 blur-3xl sm:h-[520px] sm:w-[520px]" />
        <div className="myerp-hero-blob-2 absolute -right-28 -top-16 h-[380px] w-[380px] rounded-full bg-sky-400/15 blur-3xl sm:h-[480px] sm:w-[480px]" />
        <div className="myerp-hero-blob-3 absolute -bottom-40 left-1/3 h-[360px] w-[360px] rounded-full bg-indigo-400/10 blur-3xl sm:h-[460px] sm:w-[460px]" />

        {/* Pudar ke putih di bagian bawah agar menyambung dengan section berikutnya */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />
      </div>

      {/* Jarak atas ditambah agar konten lebih jauh dari navbar; jarak bawah ikut dinaikkan agar proporsional */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-14 sm:pt-36 sm:pb-16 lg:pt-44 lg:pb-24 xl:pt-48 xl:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-center">
          {/* Kolom kiri */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Badge */}
            <div data-reveal className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#005FB1]" />
              <span className="text-[11px] sm:text-xs font-semibold text-slate-800">
                {hero.badge}
              </span>
            </div>

            {/* Judul */}
            <h1 data-reveal data-reveal-delay="1" className="text-3xl sm:text-4xl xl:text-[50px] font-extrabold text-[#0B132B] tracking-tight leading-[1.1] mb-5">
              <span className="block">{hero.titleLine1}</span>
              <span className="block">{hero.tittleLine2}</span>
              <span className="block text-[#005FB1]">{hero.titleHighlight}</span>
              <span className="block">{hero.titleLine3}</span>
            </h1>

            {/* Deskripsi */}
            <p data-reveal data-reveal-delay="2" className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md mb-6">
              {hero.description}
            </p>

            {/* Kotak form minimalis ukuran ringkas */}
            <div
              data-reveal
              data-reveal-delay="3"
              className="w-full max-w-[440px] rounded-lg border border-slate-200/80 bg-white/95 p-3 shadow-2xs"
            >
              <p className="mb-2 text-[11px] font-bold text-slate-700">
                {hero.form.title}
              </p>

              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-2 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    // Pesan sukses hilang saat pengunjung mengetik ulang
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder={hero.form.placeholder}
                  className="h-9 min-w-0 flex-1 rounded-md border border-slate-200/90 bg-white px-3 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#005FB1] focus:ring-2 focus:ring-[#005FB1]/15"
                />
                <button
                  type="submit"
                  className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[#005FB1] px-3.5 text-xs font-semibold text-white transition hover:bg-[#004c91]"
                >
                  <span>{hero.form.buttonText}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>

              {/* Pesan sukses (hijau) */}
              {submitted && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-2 text-xs font-medium leading-relaxed text-emerald-600"
                >
                  {SUCCESS_MESSAGE[locale]}
                </p>
              )}

              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                {hero.form.checks.map((text) => (
                  <div
                    key={text}
                    className="flex items-center gap-1 text-[10.5px] text-slate-500"
                  >
                    <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom kanan: digeser ke kanan lewat padding kiri */}
          <div className="lg:col-span-6 lg:pl-8 xl:pl-10 xl:-mr-6 2xl:-mr-12">
            <HeroIllustration locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}