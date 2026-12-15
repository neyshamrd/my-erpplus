"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { getSiteConfig } from "@/lib/content-data";
import { clientProfilesEn } from "@/lib/content/client-profiles-en";
import type { Locale } from "@/lib/i18n";

type ClientRow = "top" | "bottom";

type Client = {
  id?: string;
  slug: string;
  name?: string;
  companyName?: string;
  industry: string;
  logoSrc?: string;
  location?: string;
  shortLocation?: string;
  /** Paragraf profil perusahaan (dari `aboutCompany` di client-profiles.ts) */
  aboutCompany?: string[];
  /** Opsional: paksa klien tampil di baris tertentu. Jika kosong, dibagi otomatis. */
  row?: ClientRow;
};

type NormalizedClient = {
  id: string;
  slug: string;
  name: string;
  industry: string;
  logoSrc?: string;
  location?: string;
  aboutCompany?: string[];
  row?: ClientRow;
};

type ActivePopupState = {
  client: NormalizedClient;
  /** Kunci unik kartu yang sedang aktif (karena kartu diulang untuk efek loop) */
  cardKey: string;
  rect: DOMRect;
  pinnedByClick: boolean;
};

type TrustConfig = {
  title: string;
  clients: Client[];
};

type TrustSectionProps = {
  locale?: Locale;
};

/* -------------------------------------------------------------------------- */
/*  Teks UI yang tidak berasal dari siteConfig (per bahasa)                   */
/* -------------------------------------------------------------------------- */

type UiText = {
  allClientsLabel: string;
  viewProfile: string;
  profileAriaLabel: (name: string) => string;
  nptSublabel: string;
};

const UI_TEXT: Record<Locale, UiText> = {
  id: {
    allClientsLabel: "Selengkapnya",
    viewProfile: "Lihat profil perusahaan",
    profileAriaLabel: (name) => `Profil ${name}`,
    nptSublabel: "EKSPEDISI DARAT",
  },
  en: {
    allClientsLabel: "View all",
    viewProfile: "View company profile",
    profileAriaLabel: (name) => `${name} profile`,
    nptSublabel: "LAND FREIGHT",
  },
};

/**
 * Menambahkan awalan /en untuk link internal saat bahasa Inggris.
 * Link eksternal, anchor, dan link yang sudah berawalan /en dibiarkan.
 */
function localizeHref(href: string, locale: Locale): string {
  if (locale !== "en") return href;
  if (!href.startsWith("/")) return href;
  if (href === "/en" || href.startsWith("/en/")) return href;
  return href === "/" ? "/en" : `/en${href}`;
}

/**
 * Menormalkan data klien dan memastikan saat locale === "en"
 * data tetap memakai terjemahan dari `clientProfilesEn.items` bila tersedia.
 */
function resolveClients(rawClients: Client[], locale: Locale): NormalizedClient[] {
  const enItems =
    (clientProfilesEn.items as unknown as Record<string, Partial<Client> | undefined>) ??
    {};

  return rawClients.map((client, idx) => {
    const enMatch = locale === "en" ? enItems[client.slug] : undefined;
    const resolvedName =
      enMatch?.companyName ??
      enMatch?.name ??
      client.companyName ??
      client.name ??
      client.slug;

    return {
      id: client.id ?? enMatch?.id ?? `${client.slug}-${idx}`,
      slug: client.slug,
      name: resolvedName,
      industry: enMatch?.industry ?? client.industry,
      logoSrc: enMatch?.logoSrc ?? client.logoSrc,
      location:
        enMatch?.shortLocation ??
        enMatch?.location ??
        client.shortLocation ??
        client.location,
      aboutCompany: enMatch?.aboutCompany ?? client.aboutCompany,
      row: enMatch?.row ?? client.row,
    };
  });
}

// Tujuan tombol "Lihat selengkapnya" (halaman daftar semua pelanggan).
const ALL_CLIENTS_PATH = "/pelanggan/";

// Jumlah paragraf aboutCompany yang ditampilkan di popup (tiap paragraf dipotong 6 baris)
const POPUP_ABOUT_PARAGRAPHS = 1;

// Jumlah kartu minimal dalam satu set agar marquee tidak punya celah di layar lebar
const MIN_CARDS_PER_SET = 8;
// Durasi animasi per kartu (detik), supaya kecepatan jalan tetap konstan
const SECONDS_PER_CARD = 4.3;

/**
 * Membagi klien ke baris atas dan bawah.
 * - Klien dengan `row` eksplisit ditempatkan sesuai pilihan.
 * - Sisanya masuk ke baris yang jumlahnya lebih sedikit (seri: baris atas).
 */
function splitClients(
  list: NormalizedClient[]
): { top: NormalizedClient[]; bottom: NormalizedClient[] } {
  const top: NormalizedClient[] = [];
  const bottom: NormalizedClient[] = [];

  list.forEach((client) => {
    if (client.row === "top") {
      top.push(client);
    } else if (client.row === "bottom") {
      bottom.push(client);
    } else if (top.length <= bottom.length) {
      top.push(client);
    } else {
      bottom.push(client);
    }
  });

  return { top, bottom };
}

/** Mengulang daftar dalam satu baris sampai minimal MIN_CARDS_PER_SET kartu */
function buildSet(list: NormalizedClient[]): NormalizedClient[] {
  if (list.length === 0) return [];
  const result: NormalizedClient[] = [];
  while (result.length < MIN_CARDS_PER_SET) {
    result.push(...list);
  }
  return result;
}

function ClientMark({ id, nptSublabel }: { id: string; nptSublabel: string }) {
  switch (id) {
    case "kawata":
      return (
        <svg viewBox="0 0 120 36" className="h-8 w-auto" aria-hidden="true">
          <path d="M4 30 L16 6 L22 6 L10 30 Z" fill="#DC2626" />
          <path d="M14 30 L26 6 L32 6 L20 30 Z" fill="#DC2626" opacity="0.85" />
          <text
            x="34"
            y="20"
            fontSize="15"
            fontWeight="800"
            fontStyle="italic"
            fill="#1D4ED8"
            fontFamily="Arial, sans-serif"
          >
            KAWATA
          </text>
          <rect x="34" y="25" width="80" height="2" fill="#1D4ED8" />
        </svg>
      );
    case "topla":
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <circle cx="20" cy="20" r="18" fill="#1D4ED8" />
          <circle
            cx="20"
            cy="20"
            r="14"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <text
            x="20"
            y="27"
            textAnchor="middle"
            fontSize="20"
            fontWeight="800"
            fill="#FFFFFF"
            fontFamily="Arial, sans-serif"
          >
            P
          </text>
        </svg>
      );
    case "ikuyo":
      return (
        <svg viewBox="0 0 48 32" className="h-7 w-auto" aria-hidden="true">
          <ellipse
            cx="24"
            cy="16"
            rx="18"
            ry="11"
            fill="#2563EB"
            transform="rotate(-20 24 16)"
          />
          <ellipse
            cx="26"
            cy="15"
            rx="8"
            ry="4"
            fill="#FFFFFF"
            transform="rotate(-20 26 15)"
          />
          <circle cx="14" cy="22" r="3" fill="#0EA5E9" />
        </svg>
      );
    case "motasa":
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <path d="M20 4 C32 8 36 20 20 36 C4 20 8 8 20 4 Z" fill="#16A34A" />
          <path
            d="M20 10 L20 30"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M20 18 L14 13 M20 23 L26 18"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "narumi":
      return (
        <svg viewBox="0 0 90 36" className="h-8 w-auto" aria-hidden="true">
          <circle
            cx="16"
            cy="18"
            r="12"
            fill="none"
            stroke="#B91C1C"
            strokeWidth="3"
          />
          <circle cx="16" cy="18" r="4" fill="#B91C1C" />
          <text
            x="34"
            y="25"
            fontSize="20"
            fontWeight="800"
            fill="#0F172A"
            fontFamily="Arial, sans-serif"
          >
            NIM
          </text>
        </svg>
      );
    case "pci":
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <defs>
            <linearGradient id="pciGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D6B28F" />
              <stop offset="100%" stopColor="#A9794F" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="36" height="36" rx="2" fill="url(#pciGold)" />
          <rect
            x="6"
            y="6"
            width="28"
            height="28"
            fill="none"
            stroke="#F5E6D6"
            strokeWidth="1.5"
          />
          <text
            x="20"
            y="26"
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#FFF7ED"
            fontFamily="Georgia, serif"
          >
            PCI
          </text>
        </svg>
      );
    case "ujs":
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <circle
            cx="20"
            cy="20"
            r="18"
            fill="#FFFFFF"
            stroke="#1F2937"
            strokeWidth="2"
          />
          <path d="M20 6 L34 20 L20 34 L6 20 Z" fill="#DC2626" />
          <path d="M20 12 L28 20 L20 28 L12 20 Z" fill="#FFFFFF" />
          <path d="M20 16 L24 20 L20 24 L16 20 Z" fill="#DC2626" />
        </svg>
      );
    case "npt":
      return (
        <svg viewBox="0 0 90 40" className="h-8 w-auto" aria-hidden="true">
          {["N", "P", "T"].map((letter, i) => (
            <g key={letter}>
              <rect
                x={4 + i * 28}
                y="4"
                width="24"
                height="24"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="2"
              />
              <text
                x={16 + i * 28}
                y="23"
                textAnchor="middle"
                fontSize="18"
                fontWeight="800"
                fill="#DC2626"
                fontFamily="Georgia, serif"
              >
                {letter}
              </text>
            </g>
          ))}
          <text
            x="45"
            y="37"
            textAnchor="middle"
            fontSize="6"
            fontWeight="700"
            fill="#0F172A"
            fontFamily="Arial, sans-serif"
          >
            {nptSublabel}
          </text>
        </svg>
      );
    default:
      return null;
  }
}

function ClientPopupCard({
  active,
  locale,
  onMouseEnter,
  onMouseLeave,
  onClose,
}: {
  active: ActivePopupState;
  locale: Locale;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}) {
  const { client } = active;
  const t = UI_TEXT[locale];
  const aboutParagraphs = (client.aboutCompany ?? []).slice(
    0,
    POPUP_ABOUT_PARAGRAPHS
  );

  const cardWidth = 320;
  const margin = 12;
  const viewportW = typeof window !== "undefined" ? window.innerWidth : 1200;
  const viewportH = typeof window !== "undefined" ? window.innerHeight : 800;

  const centerX = active.rect.left + active.rect.width / 2;
  const left = Math.min(
    Math.max(margin, centerX - cardWidth / 2),
    viewportW - cardWidth - margin
  );

  const estimatedHeight = 200 + aboutParagraphs.length * 130;
  const showAbove = active.rect.top > estimatedHeight + 16;
  const top = showAbove
    ? Math.max(margin, active.rect.top - estimatedHeight - 10)
    : Math.min(viewportH - estimatedHeight - margin, active.rect.bottom + 10);

  return (
    <div
      role="dialog"
      aria-label={t.profileAriaLabel(client.name)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ width: cardWidth, left, top }}
      className="myerp-popup-enter fixed z-50 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_20px_50px_rgba(15,23,42,0.16)]"
    >
      {/* Logo perusahaan */}
      <div className="flex h-10 items-center">
        {client.logoSrc ? (
          <Image
            src={client.logoSrc}
            alt={client.name}
            width={120}
            height={36}
            className="h-9 w-auto max-w-[140px] object-contain"
          />
        ) : (
          <ClientMark id={client.id} nptSublabel={t.nptSublabel} />
        )}
      </div>

      {/* Nama, industri, lokasi */}
      <p className="mt-3 text-sm font-bold leading-snug text-slate-900">
        {client.name}
      </p>

      <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <span className="inline-flex items-center rounded-full bg-[#005FB1]/[0.06] px-2.5 py-0.5 text-[10px] font-semibold text-[#005FB1]">
          {client.industry}
        </span>
        {client.location && (
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
            <MapPin
              className="h-3 w-3 shrink-0 text-slate-400"
              aria-hidden="true"
            />
            <span>{client.location}</span>
          </span>
        )}
      </div>

      {/* Profil perusahaan (aboutCompany) */}
      {aboutParagraphs.length > 0 && (
        <div className="mt-3 space-y-2">
          {aboutParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="line-clamp-6 text-xs leading-relaxed text-slate-600"
            >
              {paragraph}
            </p>
          ))}
        </div>
      )}

      <div className="mt-4 border-t border-slate-100 pt-3">
        <Link
          href={localizeHref(`/pelanggan/${client.slug}`, locale)}
          onClick={onClose}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-slate-900 underline decoration-slate-400 underline-offset-4 transition-colors hover:text-[#005FB1] hover:decoration-[#005FB1]"
        >
          <span>{t.viewProfile}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

function ClientCard({
  client,
  isActive,
  nptSublabel,
  onTriggerEnter,
  onTriggerLeave,
  onTriggerClick,
}: {
  client: NormalizedClient;
  isActive: boolean;
  nptSublabel: string;
  onTriggerEnter: (el: HTMLDivElement) => void;
  onTriggerLeave: () => void;
  onTriggerClick: (el: HTMLDivElement) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-expanded={isActive}
      onMouseEnter={() => cardRef.current && onTriggerEnter(cardRef.current)}
      onMouseLeave={onTriggerLeave}
      onClick={() => cardRef.current && onTriggerClick(cardRef.current)}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && cardRef.current) {
          e.preventDefault();
          onTriggerClick(cardRef.current);
        }
      }}
      className={`group flex h-[100px] w-[176px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border bg-white px-3 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#005FB1]/40 ${
        isActive
          ? "-translate-y-0.5 border-[#005FB1]/35 shadow-md"
          : "border-slate-200 shadow-[0_1px_4px_rgba(15,23,42,0.04)] hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
      }`}
    >
      <div className="flex h-8 items-center justify-center [&_svg]:max-h-8">
        {client.logoSrc ? (
          <Image
            src={client.logoSrc}
            alt={client.name}
            width={110}
            height={32}
            className="h-8 w-auto object-contain"
          />
        ) : (
          <ClientMark id={client.id} nptSublabel={nptSublabel} />
        )}
      </div>

      <span className="w-full truncate text-center text-[11px] font-semibold text-slate-800">
        {client.name}
      </span>

      {/* Bidang industri perusahaan tepat di bawah nama */}
      <span className="inline-flex max-w-full items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-600 transition-colors group-hover:bg-[#005FB1]/10 group-hover:text-[#004c91]">
        <span className="truncate">{client.industry}</span>
      </span>
    </div>
  );
}

/** Satu baris marquee (dipakai untuk baris atas dan bawah) */
function MarqueeRow({
  rowName,
  items,
  reverse,
  paused,
  activeKey,
  nptSublabel,
  onEnter,
  onLeave,
  onClick,
}: {
  rowName: ClientRow;
  items: NormalizedClient[];
  reverse: boolean;
  paused: boolean;
  activeKey: string | null;
  nptSublabel: string;
  onEnter: (
    client: NormalizedClient,
    el: HTMLDivElement,
    cardKey: string
  ) => void;
  onLeave: () => void;
  onClick: (
    client: NormalizedClient,
    el: HTMLDivElement,
    cardKey: string
  ) => void;
}) {
  const setItems = buildSet(items);

  if (setItems.length === 0) return null;

  return (
    <div className="myerp-marquee-wrap relative w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-16" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-16" />

      <div
        className={`myerp-marquee-track flex w-max py-1 ${
          paused ? "is-paused" : ""
        } ${reverse ? "is-reverse" : ""}`}
        style={{ animationDuration: `${setItems.length * SECONDS_PER_CARD}s` }}
      >
        {[0, 1, 2].map((setIndex) => (
          <div
            key={`${rowName}-set-${setIndex}`}
            className="flex shrink-0 items-center gap-4 pr-4"
            aria-hidden={setIndex > 0 ? true : undefined}
          >
            {setItems.map((client, itemIndex) => {
              const cardKey = `${rowName}-${setIndex}-${itemIndex}-${client.id}`;
              return (
                <ClientCard
                  key={cardKey}
                  client={client}
                  isActive={activeKey === cardKey}
                  nptSublabel={nptSublabel}
                  onTriggerEnter={(el) => onEnter(client, el, cardKey)}
                  onTriggerLeave={onLeave}
                  onTriggerClick={(el) => onClick(client, el, cardKey)}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrustSection({ locale = "id" }: TrustSectionProps) {
  const t = UI_TEXT[locale];
  const trust = useMemo(
    () => (getSiteConfig(locale) as unknown as { trust: TrustConfig }).trust,
    [locale]
  );
  const trustTitle = trust.title;

  const normalizedClients = useMemo(
    () => resolveClients(trust.clients ?? [], locale),
    [trust.clients, locale]
  );

  const { top: topClients, bottom: bottomClients } = useMemo(
    () => splitClients(normalizedClients),
    [normalizedClients]
  );

  const [mounted, setMounted] = useState(false);
  const [activePopup, setActivePopup] = useState<ActivePopupState | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!activePopup) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePopup(null);
    };
    const handleScroll = () => {
      if (!activePopup.pinnedByClick) setActivePopup(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [activePopup]);

  const cancelClose = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimeoutRef.current = setTimeout(() => {
      setActivePopup((prev) => (prev?.pinnedByClick ? prev : null));
    }, 160);
  };

  const handleCardEnter = (
    client: NormalizedClient,
    el: HTMLDivElement,
    cardKey: string
  ) => {
    cancelClose();
    const rect = el.getBoundingClientRect();
    setActivePopup((prev) =>
      prev?.pinnedByClick && prev.client.id !== client.id
        ? prev
        : { client, cardKey, rect, pinnedByClick: prev?.pinnedByClick ?? false }
    );
  };

  const handleCardClick = (
    client: NormalizedClient,
    el: HTMLDivElement,
    cardKey: string
  ) => {
    cancelClose();
    const rect = el.getBoundingClientRect();
    setActivePopup((prev) => {
      if (prev && prev.client.id === client.id && prev.pinnedByClick) {
        return null;
      }
      return { client, cardKey, rect, pinnedByClick: true };
    });
  };

  const isMarqueePaused = Boolean(activePopup);
  const activeKey = activePopup?.cardKey ?? null;

  return (
    <section
      id="trust"
      className="w-full select-none overflow-hidden bg-white py-10 sm:py-12"
    >
      <style>{`
        @keyframes myerp-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.3333%); }
        }
        @keyframes myerp-popup-in {
          from {
            opacity: 0;
            transform: translateY(8px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .myerp-marquee-track {
          animation: myerp-marquee 40s linear infinite;
          will-change: transform;
        }
        .myerp-marquee-track.is-reverse {
          animation-direction: reverse;
        }
        .myerp-marquee-wrap:hover .myerp-marquee-track,
        .myerp-marquee-track.is-paused {
          animation-play-state: paused;
        }
        .myerp-popup-enter {
          animation: myerp-popup-in 180ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .myerp-marquee-track,
          .myerp-popup-enter { animation: none; }
          .myerp-marquee-wrap { overflow-x: auto; }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          data-reveal
          className="mb-7 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 sm:text-xs"
        >
          {trustTitle}
        </h2>

        <div className="space-y-4">
          {/* Baris atas: berjalan ke kiri */}
          <MarqueeRow
            rowName="top"
            items={topClients}
            reverse={false}
            paused={isMarqueePaused}
            activeKey={activeKey}
            nptSublabel={t.nptSublabel}
            onEnter={handleCardEnter}
            onLeave={scheduleClose}
            onClick={handleCardClick}
          />

          {/* Baris bawah: berjalan ke kanan (arah berlawanan) */}
          <MarqueeRow
            rowName="bottom"
            items={bottomClients}
            reverse={true}
            paused={isMarqueePaused}
            activeKey={activeKey}
            nptSublabel={t.nptSublabel}
            onEnter={handleCardEnter}
            onLeave={scheduleClose}
            onClick={handleCardClick}
          />
        </div>

        {/* Tautan ke halaman daftar lengkap pelanggan */}
        <div
          data-reveal
          data-reveal-delay="1"
          className="mt-8 flex justify-center"
        >
          <Link
            href={localizeHref(ALL_CLIENTS_PATH, locale)}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-900 transition-colors duration-200 hover:border-[#005FB1]/40 hover:text-[#005FB1]"
          >
            <span>{t.allClientsLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {mounted &&
        activePopup &&
        createPortal(
          <ClientPopupCard
            active={activePopup}
            locale={locale}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            onClose={() => setActivePopup(null)}
          />,
          document.body
        )}
    </section>
  );
}