"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, User } from "lucide-react";
import { getSiteConfig } from "@/lib/content-data";
import type { Locale } from "@/lib/i18n";
import { useVideoModal } from "./video-modal";

type HeroIllustrationProps = {
  // Opsional: jika diisi, menggantikan pop up video bawaan
  onPlayVideo?: () => void;
  locale?: Locale;
};

type HeroVisualConfig = {
  videoAria: string;
  videoLabel: string;
  videoSub: string;
};

/* -------------------------------------------------------------------------- */
/*  Teks UI yang tidak berasal dari siteConfig (per bahasa)                   */
/* -------------------------------------------------------------------------- */

type UiText = {
  personAlt: string;
  /** Alt gambar tiap floating card, berdasarkan id slot */
  cardAlts: Record<string, string>;
};

const UI_TEXT: Record<Locale, UiText> = {
  id: {
    personAlt: "Pengguna MyERP Plus sedang bekerja",
    cardAlts: {
      "card-1": "Grafik 10 hutang perkontak teratas pada MyERP Plus",
      "card-2": "Grafik order versus pembelian 12 bulan terakhir pada MyERP Plus",
      "card-3": "Testimoni pelanggan MyERP Plus",
      "card-4": "Ringkasan peningkatan performa operasional nyata MyERP Plus",
    },
  },
  en: {
    personAlt: "A MyERP Plus user at work",
    cardAlts: {
      "card-1": "Chart of the top 10 payables by contact in MyERP Plus",
      "card-2": "Chart of orders versus purchases over the last 12 months in MyERP Plus",
      "card-3": "MyERP Plus customer testimonial",
      "card-4": "Summary of real operational performance improvements with MyERP Plus",
    },
  },
};

const PERSON_PHOTO_SRC = "/hero/orang.png";

// Ukuran bingkai foto. Foto otomatis muat dan rata tengah di dalam bingkai,
const PERSON_WIDTH = "w-[85%]";
const PERSON_HEIGHT = "h-[95%]";

// Jarak foto dari dasar area ilustrasi (naikkan angka agar foto lebih ke atas).
const PERSON_BOTTOM = "3%";

// Skala tambahan dari dasar (1 = ukuran bingkai).
const PERSON_SCALE = 1;

// Posisi vertikal tombol Putar Video (persen dari tinggi area ilustrasi).
const PLAY_TOP = "45%";

/* -------------------------------------------------------------------------- */
/*  PENGATURAN 4 FLOATING CARD (gambar dari /public/hero/)                     */
/*  Urutan: 1 = kiri atas, 2 = kanan atas, 3 = kiri bawah, 4 = kanan bawah.   */
/* -------------------------------------------------------------------------- */

// Kemiringan 3D ke arah dalam (menghadap orang di tengah) yang ditambahkan lewat kode.
//  0 = nonaktif (pakai jika gambar 1-4.png sudah miring/berperspektif dari desain)
//  1 = aktif    (pakai jika gambar 1-4.png masih datar / lurus)
// Nilai di antaranya (mis. 0.5) membuat kemiringan lebih halus.
const CARD_TILT = 0;

type CardSlot = {
  id: string;
  src: string;
  /** Posisi dan lebar kartu di dalam area ilustrasi (tinggi mengikuti rasio gambar) */
  className: string;
  z: number;
  /** Kemiringan menyamping dasar (derajat), dikalikan CARD_TILT */
  tiltY: number;
  /** Kemiringan sudut bidang dasar (derajat), dikalikan CARD_TILT */
  rotateZ: number;
  /** Kekuatan gerak parallax mengikuti kursor (px) */
  depth: number;
  /** Durasi dan jeda animasi melayang (detik) */
  duration: number;
  delay: number;
  /** Jeda (ms) dan arah (px) animasi masuk */
  enter: number;
  enterX: number;
};

const CARD_SLOTS: CardSlot[] = [
  {
    id: "card-1",
    src: "/hero/1.png",
    className: "left-[-4%] top-[5%] w-[57%]",
    z: 20,
    tiltY: 12,
    rotateZ: 0,
    depth: 14,
    duration: 6.8,
    delay: 0,
    enter: 0,
    enterX: -20,
  },
  {
    id: "card-2",
    src: "/hero/2.png",
    className: "right-[-5%] top-[0%] w-[58%]",
    z: 20,
    tiltY: -12,
    rotateZ: 0,
    depth: 16,
    duration: 7.4,
    delay: 0.6,
    enter: 140,
    enterX: 20,
  },
  {
    id: "card-3",
    src: "/hero/3.png",
    className: "left-[5%] bottom-[10%] w-[34%]",
    z: 20,
    tiltY: 12,
    rotateZ: 0,
    depth: 15,
    duration: 6.5,
    delay: 0.3,
    enter: 260,
    enterX: -20,
  },
  {
    id: "card-4",
    src: "/hero/4.png",
    className: "right-[-9%] bottom-[14%] w-[60%]",
    z: 20,
    tiltY: -12,
    rotateZ: 0,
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

export function HeroIllustration({
  onPlayVideo,
  locale = "id",
}: HeroIllustrationProps) {
  const { openVideo } = useVideoModal();
  const t = UI_TEXT[locale];
  const config = getSiteConfig(locale) as unknown as {
    heroVisual: HeroVisualConfig;
  };
  const visual = config.heroVisual;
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
            "radial-gradient(rgba(0, 95, 177, 0.18) 1px, transparent 1px)",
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
        className="absolute left-1/2 top-[52%] -z-10 h-[62%] w-[50%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#005FB1]/15 blur-3xl"
      />

      {/* Dua cincin orbit tipis sebagai penegas fokus di sekitar orang */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#005FB1]/20"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#005FB1]/15"
      />

      {/* Floating card: 4 gambar dari /public/hero/ (1 kiri atas, 2 kanan atas, 3 kiri bawah, 4 kanan bawah) */}
      {CARD_SLOTS.map((slot, index) => (
        <Floater
          key={slot.id}
          className={slot.className}
          z={slot.z}
          tiltY={slot.tiltY * CARD_TILT}
          rotateZ={slot.rotateZ * CARD_TILT}
          depth={slot.depth}
          duration={slot.duration}
          delay={slot.delay}
          enter={slot.enter}
          enterX={slot.enterX}
        >
          <Image
            src={slot.src}
            alt={t.cardAlts[slot.id] ?? ""}
            width={1200}
            height={800}
            priority={index < 2}
            draggable={false}
            sizes="(min-width: 1024px) 30vw, 50vw"
            className="block h-auto w-full select-none drop-shadow-[0_16px_26px_rgba(15,23,42,0.16)]"
          />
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
                className="absolute inset-0 flex items-end justify-center text-[#b5d9fa]"
              >
                <User className="h-4/5 w-4/5" strokeWidth={1} />
              </div>
            ) : (
              <Image
                data-hero-person
                src={PERSON_PHOTO_SRC}
                alt={t.personAlt}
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
        <span className="flex items-center gap-2.5 rounded-full bg-white/95 py-1.5 pl-1.5 pr-4 shadow-xl shadow-slate-900/15 ring-1 ring-slate-900/10 backdrop-blur-md transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-2xl group-hover:shadow-[#005FB1]/20 group-focus-visible:ring-2 group-focus-visible:ring-[#005FB1] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#005FB1]">
            <span
              aria-hidden="true"
              className="myerp-hero-ring absolute inset-0 rounded-full bg-[#005FB1]/35"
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