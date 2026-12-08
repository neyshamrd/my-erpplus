"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CheckCircle2, FileText, Play, TrendingUp, User } from "lucide-react";
import { siteConfig } from "@/lib/content-data";
import { useVideoModal } from "./video-modal";

type HeroIllustrationProps = {
  // Opsional: jika diisi, menggantikan pop up video bawaan
  onPlayVideo?: () => void;
};

const PERSON_PHOTO = {
  src: "/hero/orang.png",
  alt: "Pengguna MyERP Plus sedang bekerja",
};

// Ukuran bingkai foto. Foto otomatis muat dan rata tengah di dalam bingkai,
// jadi cukup ubah tinggi untuk membesarkan / mengecilkan (persen dari tinggi area).
const PERSON_WIDTH = "w-[85%]";
const PERSON_HEIGHT = "h-[95%]";

// Jarak foto dari dasar area ilustrasi (naikkan angka agar foto lebih ke atas).
const PERSON_BOTTOM = "6%";

// Skala tambahan dari dasar (1 = ukuran bingkai).
const PERSON_SCALE = 1;

// Posisi vertikal tombol Putar Video (persen dari tinggi area ilustrasi).
const PLAY_TOP = "45%";

type CardSlot = {
  id: "ledger" | "inventory" | "wo" | "po";
  className: string;
  z: number;
  tiltY: number;
  rotateZ: number;
  depth: number;
  duration: number;
  delay: number;
  enter: number;
  enterX: number;
};

// 4 Floating Card sesuai tata letak gambar lampiran (kiri atas, kanan atas, kiri bawah, kanan bawah)
const CARD_SLOTS: CardSlot[] = [
  {
    id: "ledger",
    className: "left-[1%] top-[4%] w-[33%]",
    z: 20,
    tiltY: -10,
    rotateZ: -2,
    depth: 14,
    duration: 6.8,
    delay: 0,
    enter: 0,
    enterX: -20,
  },
  {
    id: "inventory",
    className: "right-[1%] top-[6%] w-[28%]",
    z: 20,
    tiltY: 10,
    rotateZ: 2.5,
    depth: 16,
    duration: 7.4,
    delay: 0.6,
    enter: 140,
    enterX: 20,
  },
  {
    id: "wo",
    className: "left-[0%] bottom-[8%] w-[34%]",
    z: 20,
    tiltY: -12,
    rotateZ: -2.5,
    depth: 15,
    duration: 6.5,
    delay: 0.3,
    enter: 260,
    enterX: -20,
  },
  {
    id: "po",
    className: "right-[0%] bottom-[7%] w-[33%]",
    z: 20,
    tiltY: 12,
    rotateZ: 2,
    depth: 17,
    duration: 7.2,
    delay: 0.9,
    enter: 380,
    enterX: 20,
  },
];

/** Gerak parallax halus mengikuti variabel CSS --px dan --py */
function parallax(depth: number): string {
  return `translate3d(calc(var(--px, 0) * ${-depth}px), calc(var(--py, 0) * ${
    -depth * 0.65
  }px), 0)`;
}

/* -------------------------------------------------------------------------- */
/*  PEMBUNGKUS KARTU MELAYANG (posisi, parallax, float, miring 3D)             */
/* -------------------------------------------------------------------------- */

type FloaterProps = {
  className: string;
  z: number;
  tiltY: number;
  rotateZ: number;
  depth: number;
  duration: number;
  delay: number;
  enter: number;
  enterX: number;
  children: React.ReactNode;
};

function Floater({
  className,
  z,
  tiltY,
  rotateZ,
  depth,
  duration,
  delay,
  enter,
  enterX,
  children,
}: FloaterProps) {
  return (
    <div className={`absolute ${className}`} style={{ zIndex: z }}>
      <div
        className="myerp-hero-layer"
        style={{ transform: parallax(depth), perspective: "1200px" }}
      >
        <div
          className="myerp-hero-float"
          style={
            {
              "--dur": `${duration}s`,
              "--delay": `${delay}s`,
            } as React.CSSProperties
          }
        >
          <div
            className="myerp-hero-card"
            style={
              {
                "--tilt-y": `${tiltY}deg`,
                "--rot-z": `${rotateZ}deg`,
                "--enter": `${enter}ms`,
                "--enter-x": `${enterX}px`,
              } as React.CSSProperties
            }
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function renderFloatingCardContent(id: CardSlot["id"]) {
  switch (id) {
    case "ledger":
      return (
        <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-[0_20px_44px_-14px_rgba(15,23,42,0.18)] backdrop-blur-md sm:p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-900 sm:text-sm">
              Financial Ledger
            </span>
            <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
              e-Faktur OK
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 border-y border-slate-100 py-2.5">
            <div>
              <p className="text-[10px] text-slate-400">Kas &amp; Piutang</p>
              <p className="mt-0.5 font-mono text-xs font-bold text-slate-900 sm:text-sm">
                Rp 4.82 M
              </p>
            </div>
            <div className="border-l border-slate-100 pl-2">
              <p className="text-[10px] text-slate-400">Gross Margin</p>
              <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs font-bold text-emerald-600 sm:text-sm">
                <TrendingUp className="h-3.5 w-3.5" />
                31.4%
              </p>
            </div>
          </div>

          <div className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-slate-50/90 px-2.5 py-1.5 text-[10px] font-medium text-slate-600">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-500" />
            <span className="truncate">Tutup Buku: Otomatis 1 Hari</span>
          </div>
        </div>
      );

    case "inventory":
      return (
        <div className="flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 text-center shadow-[0_20px_44px_-14px_rgba(15,23,42,0.18)] backdrop-blur-md sm:p-4">
          <div className="flex w-full items-center justify-between gap-1.5">
            <span className="text-[11px] font-bold text-slate-900 sm:text-xs">
              Inventaris Gudang
            </span>
            <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600" />
          </div>

          <div className="relative my-2.5 flex h-20 w-20 items-center justify-center rounded-full bg-[conic-gradient(#2563eb_0%_82%,#10b981_82%_93%,#f59e0b_93%_100%)] p-1.5 sm:h-24 sm:w-24">
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white">
              <span className="font-mono text-sm font-extrabold leading-none text-slate-900 sm:text-base">
                99.8%
              </span>
              <span className="mt-1 text-[8px] font-semibold tracking-wider text-slate-400">
                AKURASI
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 pt-2 text-[10px] font-medium text-slate-600">
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              Ready
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Transit
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              Reorder
            </span>
          </div>
        </div>
      );

    case "wo":
      return (
        <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-[0_20px_44px_-14px_rgba(15,23,42,0.18)] backdrop-blur-md sm:p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-indigo-600">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              WO #WO-8910
            </span>
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
              Running
            </span>
          </div>

          <p className="mt-2 text-[11px] text-slate-500">
            Item Produksi:{" "}
            <strong className="font-semibold text-slate-900">
              Gear Box Assembly V2
            </strong>
          </p>

          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-blue-600 to-indigo-500" />
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
            <div className="text-[10px] text-slate-500">
              <span>Output:</span>
              <p className="font-mono text-xs font-bold text-slate-900">
                8.200
                <span className="font-normal text-slate-400">/10.000</span>
              </p>
            </div>
            <div className="rounded-lg bg-indigo-50/90 px-2.5 py-1 text-right">
              <p className="text-[9px] font-medium text-indigo-500">HPP Rp</p>
              <p className="font-mono text-xs font-bold text-indigo-700">
                42.500
              </p>
            </div>
          </div>
        </div>
      );

    case "po":
      return (
        <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-[0_20px_44px_-14px_rgba(15,23,42,0.18)] backdrop-blur-md sm:p-4">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
              <FileText className="h-3.5 w-3.5 text-blue-600" />
              PO Approval
            </span>
            <span className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-bold text-blue-600">
              PO-9921
            </span>
          </div>

          <div className="mt-2.5 space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">Pengadaan Bahan:</span>
              <span className="font-mono font-bold text-slate-900">
                Rp 320.000.000
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">Otoritas:</span>
              <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                ✓ Disetujui Direksi
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-1.5">
              <span className="text-slate-500">Plafon Vendor:</span>
              <span className="text-[10px] font-semibold text-blue-600">
                Valid &amp; Limit OK
              </span>
            </div>
          </div>
        </div>
      );
  }
}

export function HeroIllustration({ onPlayVideo }: HeroIllustrationProps) {
  const { openVideo } = useVideoModal();
  const visual = siteConfig.heroVisual;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [personFailed, setPersonFailed] = useState<boolean>(false);

  useEffect(() => {
    const img = containerRef.current?.querySelector<HTMLImageElement>(
      "img[data-hero-person]"
    );
    if (img && img.complete && img.naturalWidth === 0) {
      setPersonFailed(true);
    }
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--px", x.toFixed(3));
    el.style.setProperty("--py", y.toFixed(3));
  };

  const resetPointer = () => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative isolate mx-auto aspect-[100/92] w-full max-w-[920px]"
    >
      <style>{`
        @keyframes myerp-hero-float {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -7px, 0); }
        }
        @keyframes myerp-hero-enter {
          from {
            opacity: 0;
            transform: translate3d(var(--enter-x, 0px), 18px, 0)
              rotateY(var(--tilt-y, 0deg)) rotateZ(var(--rot-z, 0deg))
              scale(0.95);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0)
              rotateY(var(--tilt-y, 0deg)) rotateZ(var(--rot-z, 0deg))
              scale(1);
          }
        }
        @keyframes myerp-hero-fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes myerp-hero-ring {
          0% { transform: scale(1); opacity: 0.4; }
          70%, 100% { transform: scale(1.55); opacity: 0; }
        }
        .myerp-hero-layer {
          transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .myerp-hero-float {
          animation: myerp-hero-float var(--dur, 7s) ease-in-out var(--delay, 0s) infinite;
        }
        .myerp-hero-card {
          transform: rotateY(var(--tilt-y, 0deg)) rotateZ(var(--rot-z, 0deg));
          transition: transform 450ms cubic-bezier(0.22, 1, 0.36, 1);
          animation: myerp-hero-enter 800ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
          animation-delay: var(--enter, 0ms);
        }
        .myerp-hero-card:hover {
          transform: rotateY(calc(var(--tilt-y, 0deg) * 0.35))
            rotateZ(calc(var(--rot-z, 0deg) * 0.35))
            scale(1.03);
        }
        .myerp-hero-fade {
          animation: myerp-hero-fade 700ms ease-out 150ms backwards;
        }
        .myerp-hero-ring {
          animation: myerp-hero-ring 2.8s ease-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .myerp-hero-float,
          .myerp-hero-card,
          .myerp-hero-fade,
          .myerp-hero-ring { animation: none; }
          .myerp-hero-layer,
          .myerp-hero-card { transition: none; }
          .myerp-hero-card:hover {
            transform: rotateY(var(--tilt-y, 0deg)) rotateZ(var(--rot-z, 0deg));
          }
        }
      `}</style>

      {/* Latar: grid titik halus yang memudar ke tepi */}
      <div
        aria-hidden="true"
        className="absolute inset-[2%] -z-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(37, 99, 235, 0.18) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          WebkitMaskImage:
            "radial-gradient(closest-side, #000 35%, transparent 100%)",
          maskImage: "radial-gradient(closest-side, #000 35%, transparent 100%)",
        }}
      />

      {/* Cahaya biru lembut di belakang orang */}
      <div
        aria-hidden="true"
        className="absolute inset-[8%] -z-10 rounded-full bg-sky-300/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[52%] -z-10 h-[62%] w-[50%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/20 blur-3xl"
      />

      {/* Dua cincin orbit tipis sebagai penegas fokus di sekitar orang */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/50"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-100/70"
      />

      {/* Floating card: 4 kartu sesuai gambar lampiran */}
      {CARD_SLOTS.map((slot) => (
        <Floater
          key={slot.id}
          className={`hidden sm:block ${slot.className}`}
          z={slot.z}
          tiltY={slot.tiltY}
          rotateZ={slot.rotateZ}
          depth={slot.depth}
          duration={slot.duration}
          delay={slot.delay}
          enter={slot.enter}
          enterX={slot.enterX}
        >
          {renderFloatingCardContent(slot.id)}
        </Floater>
      ))}

      {/* Foto orang tepat di tengah */}
      <div
        className={`pointer-events-none absolute left-1/2 z-30 ${PERSON_WIDTH} ${PERSON_HEIGHT}`}
        style={{
          bottom: PERSON_BOTTOM,
          transform:
            "translate3d(calc(-50% + var(--px, 0) * 10px), calc(var(--py, 0) * 6px), 0)",
          transition: "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div
          className="myerp-hero-fade relative h-full w-full"
          style={{
            transform: `scale(${PERSON_SCALE})`,
            transformOrigin: "50% 100%",
          }}
        >
          <div className="relative h-full w-full">
            {personFailed ? (
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-end justify-center text-blue-200"
              >
                <User className="h-4/5 w-4/5" strokeWidth={1} />
              </div>
            ) : (
              <Image
                data-hero-person
                src={PERSON_PHOTO.src}
                alt={PERSON_PHOTO.alt}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 50vw"
                onError={() => setPersonFailed(true)}
                className="object-contain object-bottom drop-shadow-[0_18px_22px_rgba(15,23,42,0.18)]"
              />
            )}
          </div>
        </div>
      </div>

      {/* Tombol putar video */}
      <button
        type="button"
        onClick={onPlayVideo ?? openVideo}
        aria-label={visual.videoAria}
        className="group absolute left-1/2 z-40 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
        style={{ top: PLAY_TOP }}
      >
        <span className="flex items-center gap-2.5 rounded-full bg-white/95 py-1.5 pl-1.5 pr-4 shadow-xl shadow-slate-900/15 ring-1 ring-slate-900/10 backdrop-blur-md transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-2xl group-hover:shadow-blue-600/20 group-focus-visible:ring-2 group-focus-visible:ring-blue-500 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600">
            <span
              aria-hidden="true"
              className="myerp-hero-ring absolute inset-0 rounded-full bg-blue-600/35"
            />
            <Play className="relative ml-0.5 h-4 w-4 fill-white text-white" />
          </span>
          <span className="flex flex-col text-left leading-tight">
            <span className="whitespace-nowrap text-xs font-semibold text-slate-900 sm:text-sm">
              {visual.videoLabel}
            </span>
            <span className="whitespace-nowrap text-[11px] text-slate-500">
              {visual.videoSub}
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}