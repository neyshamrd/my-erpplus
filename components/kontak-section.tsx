"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  ChevronDown,
  Clock,
  Compass,
  Layers,
  MapPin,
  MessageCircle,
  PhoneCall,
  SendHorizontal,
} from "lucide-react";
import { getSiteConfig } from "@/lib/content-data";
import { localizePath, type Locale } from "@/lib/i18n";

type TrustClient = {
  id?: string;
  slug: string;
  name: string;
  industry: string;
  logoSrc?: string;
  caseStudySlugs?: string[];
};

type KontakSectionProps = {
  locale?: Locale;
};

const UI_TEXT: Record<
  Locale,
  {
    logoAlt: (companyName: string) => string;
    mapTitle: (companyName: string) => string;
    waMessage: (params: {
      companyName: string;
      name: string;
      company?: string;
    }) => string;
  }
> = {
  id: {
    logoAlt: (companyName) => `Logo ${companyName}`,
    mapTitle: (companyName) => `Peta Lokasi Kantor ${companyName}`,
    waMessage: ({ companyName, name, company }) =>
      `Halo ${companyName}, saya ${name}${
        company ? ` dari ${company}` : ""
      } ingin berkonsultasi mengenai solusi sistem MyERP Plus.`,
  },
  en: {
    logoAlt: (companyName) => `${companyName} logo`,
    mapTitle: (companyName) => `${companyName} Office Location Map`,
    waMessage: ({ companyName, name, company }) =>
      `Hello ${companyName}, I am ${name}${
        company ? ` from ${company}` : ""
      } and would like to consult about the MyERP Plus system solution.`,
  },
};

const INITIAL_VISIBLE = 12;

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

/* -------------------------------------------------------------------------- */
/*  Kartu logo pelanggan (fallback teks jika file logo tidak ditemukan)       */
/* -------------------------------------------------------------------------- */
function ClientLogoCard({
  client,
  basePath,
  locale,
}: {
  client: TrustClient;
  basePath: string;
  locale: Locale;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(client.logoSrc) && !failed;
  const ui = UI_TEXT[locale];
  const href = toLocalizedHref(`${basePath}/${client.slug}`, locale);

  return (
    <Link
      href={href}
      title={`${client.name} • ${client.industry}`}
      className="group relative flex h-20 items-center justify-center rounded-xl border border-slate-200/70 bg-white px-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#005FB1]/25 hover:shadow-md sm:h-24"
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={client.logoSrc}
          alt={ui.logoAlt(client.name)}
          loading="lazy"
          onError={() => setFailed(true)}
          className="max-h-10 w-auto max-w-full object-contain opacity-80 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 sm:max-h-12"
        />
      ) : (
        <span className="line-clamp-2 text-center text-[11px] font-bold leading-snug text-slate-500 transition-colors group-hover:text-[#005FB1]">
          {client.name}
        </span>
      )}
    </Link>
  );
}

export function KontakSection({ locale = "id" }: KontakSectionProps) {
  const activeConfig = getSiteConfig(locale);
  const data = activeConfig.kontak;
  const clientsText = data.clients;
  const clients = (activeConfig.trust.clients ?? []) as TrustClient[];
  const detailBasePath = activeConfig.pelangganList.detailBasePath;
  const ui = UI_TEXT[locale];

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showAllClients, setShowAllClients] = useState(false);

  /* ----------------------------- Data pelanggan ---------------------------- */
  const totalClients = clients.length;
  const totalSectors = useMemo(
    () => new Set(clients.flatMap((c) => c.caseStudySlugs ?? [])).size,
    [clients]
  );
  const visibleClients = showAllClients
    ? clients
    : clients.slice(0, INITIAL_VISIBLE);
  const hasMore = totalClients > INITIAL_VISIBLE;

  const fillCount = (text: string) =>
    text.replace("{count}", String(totalClients));

  /* ------------------------------ Submit form ------------------------------ */
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    setSubmitted(true);

    const waText = ui.waMessage({
      companyName: data.company.name,
      name: trimmedName,
      company: company.trim() || undefined,
    });

    const waUrl = `https://wa.me/${data.company.whatsappRaw}?text=${encodeURIComponent(
      waText
    )}`;

    // Buka WhatsApp di tab baru secara langsung
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative w-full overflow-x-clip bg-[#f8fafc] pb-16 pt-20 sm:pb-24 sm:pt-24 lg:pt-28">
      {/* Dekorasi latar belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-[#005FB1]/[0.07] via-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-[#005FB1]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-72 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ------------------------- Header Bagian Atas ------------------------ */}
        <div className="text-center">
          <span
            data-reveal
            className="inline-flex items-center rounded-full border border-[#005FB1]/25 bg-[#005FB1]/[0.06] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#005FB1]"
          >
            {data.badge}
          </span>
          <h1
            data-reveal
            data-reveal-delay="1"
            className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#0B132B] sm:text-4xl lg:text-[44px]"
          >
            {data.titleLine1} <br className="hidden sm:inline" />
            {/* Jika ada line 2
            <span className="bg-gradient-to-r from-[#005FB1] to-emerald-500 bg-clip-text text-transparent">
              {data.titleLine2}
            </span>
            */}
          </h1>
          <p
            data-reveal
            data-reveal-delay="2"
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base"
          >
            {data.subtitle}
          </p>

          {/* Chip ringkas kepercayaan (dihitung otomatis dari data pelanggan) */}
          <div
            data-reveal
            data-reveal-delay="3"
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm">
              <Building2 className="h-4 w-4 text-[#005FB1]" />
              {totalClients}+ {clientsText.companiesChip}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm">
              <Layers className="h-4 w-4 text-emerald-600" />
              {totalSectors} {clientsText.sectorsChip}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm">
              <BadgeCheck className="h-4 w-4 text-purple-600" />
              {data.form.responseTime}
            </span>
          </div>
        </div>

        {/* ------------------------ Grid 2 Kolom Konten ------------------------ */}
        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:mt-14 lg:grid-cols-12">
          {/* Kolom Kiri: Informasi Kantor Pusat Operasional */}
          <div
            data-reveal
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#0B132B] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8 lg:sticky lg:top-24 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#005FB1]/20 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-emerald-500/20 blur-2xl"
            />

            <div className="relative">
              {/* Badge Kantor Pusat */}
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                <Compass className="h-3.5 w-3.5" />
                {data.company.badge}
              </span>

              {/* Nama Perusahaan & Sub-judul */}
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                {data.company.name}
              </h2>
              <p className="mb-8 mt-1 text-xs font-medium text-slate-400">
                {data.company.tagline}
              </p>

              {/* Daftar Informasi Kontak */}
              <div className="space-y-5">
                {/* 1. Alamat Kantor */}
                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#005FB1]/20 text-[#7cbcf5]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">
                      {data.company.addressTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {data.company.address}
                    </p>
                  </div>
                </div>

                {/* 2. Jam Operasional */}
                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">
                      {data.company.hoursTitle}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-200">
                      {data.company.hoursWeekdays}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {data.company.hoursWeekend}
                    </p>
                  </div>
                </div>

                {/* 3. Layanan Cepat & Email */}
                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">
                      {data.company.serviceTitle}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-100">
                      {data.company.whatsapp}
                    </p>
                    <p className="mt-0.5 break-all text-xs text-slate-300">
                      {data.company.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tombol Aksi di Bawah Card Kiri */}
            <div className="relative mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={data.company.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#059669] px-4 py-3 text-center text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#047857]"
              >
                <Compass className="h-4 w-4" />
                <span>{data.company.mapsButtonText}</span>
              </a>

              <a
                href={data.company.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-center text-xs font-semibold text-white shadow-sm backdrop-blur-sm transition-all hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{data.company.chatButtonText}</span>
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Form Pertanyaan + Peta Lokasi */}
          <div
            data-reveal
            data-reveal-delay="1"
            className="flex flex-col gap-6 lg:col-span-7"
          >
            {/* Card Kirim Pesan atau Pertanyaan Teknis ERP */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#005FB1] via-[#4ea3ef] to-emerald-400"
              />

              <div className="flex flex-col justify-between gap-2 pb-4 sm:flex-row sm:items-center">
                <h3 className="text-lg font-bold tracking-tight text-slate-900">
                  {data.form.title}
                </h3>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  {data.form.responseTime}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="mt-1">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={data.form.namePlaceholder}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-xs text-slate-800 placeholder:text-slate-400 transition-colors focus:border-[#005FB1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#005FB1]/20"
                  />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={data.form.companyPlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-xs text-slate-800 placeholder:text-slate-400 transition-colors focus:border-[#005FB1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#005FB1]/20"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#005FB1] px-6 py-3 text-xs font-semibold text-white shadow-sm shadow-[#005FB1]/20 transition-all hover:bg-[#004c91] hover:shadow-md"
                >
                  <span>{data.form.buttonText}</span>
                  <SendHorizontal className="h-3.5 w-3.5" />
                </button>

                {/* Feedback status jika telah dikirim */}
                {submitted && (
                  <p className="mt-3 text-xs font-medium text-emerald-600">
                    {data.form.successMessage}
                  </p>
                )}
              </form>
            </div>

            {/* Card Peta Lokasi */}
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{data.map.title}</span>
                </div>
                <a
                  href={data.map.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-semibold text-[#005FB1] transition-colors hover:text-[#004c91]"
                >
                  <span>{data.map.routeText}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Tampilan Peta Interaktif OpenStreetMap */}
              <div className="relative h-[260px] w-full overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-100 sm:h-[300px]">
                <iframe
                  title={ui.mapTitle(data.company.name)}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=112.5950%2C-7.9460%2C112.6320%2C-7.9250&layer=mapnik&marker=-7.9355%2C112.6180"
                  className="h-full w-full border-0"
                  loading="lazy"
                />

                {/* Floating Pill Marker di Kiri Bawah Peta */}
                <a
                  href={data.map.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 left-3 z-10 flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white hover:text-[#005FB1]"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                  <span>{data.map.pinLabel}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ------------------- Dipercaya Oleh (Logo Perusahaan) ------------------- */}
        <div data-reveal className="mt-16 lg:mt-20">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/70 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                <BadgeCheck className="h-3.5 w-3.5" />
                {clientsText.badge}
              </span>
              <h2 className="mt-3 text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
                {fillCount(clientsText.title)}
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-slate-500 sm:text-sm">
                {clientsText.description}
              </p>
            </div>

            {/* Grid Logo */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
              {visibleClients.map((client) => (
                <ClientLogoCard
                  key={client.slug}
                  client={client}
                  basePath={detailBasePath}
                  locale={locale}
                />
              ))}
            </div>

            {/* Tombol aksi */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {hasMore && (
                <button
                  type="button"
                  onClick={() => setShowAllClients((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:border-[#005FB1]/25 hover:text-[#005FB1]"
                >
                  <span>
                    {showAllClients
                      ? clientsText.showLessText
                      : fillCount(clientsText.showAllText)}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      showAllClients ? "rotate-180" : ""
                    }`}
                  />
                </button>
              )}

              <Link
                href={toLocalizedHref(detailBasePath, locale)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#005FB1] px-5 py-2.5 text-xs font-semibold text-white shadow-sm shadow-[#005FB1]/20 transition-all hover:bg-[#004c91]"
              >
                <span>{clientsText.pageLinkText}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}