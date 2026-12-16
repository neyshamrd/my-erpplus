"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Maximize2,
  Play,
  Repeat,
  X,
} from "lucide-react";
import { getSiteConfig } from "@/lib/content-data";
import { localizePath, type Locale } from "@/lib/i18n";

type IntegrationPart = { text: string; highlight?: boolean };

type ModulPreview = {
  src: string;
  alt?: string;
  caption?: string;
};

type ModulVideo = {
  /** ID video YouTube, contoh: "fD_Q1zazW_E" dari youtu.be/fD_Q1zazW_E */
  youtubeId: string;
  /** Opsional: hanya dipakai untuk aksesibilitas (tidak ditampilkan di layar) */
  title?: string;
  /** Jika true, video belum tersedia dan ditampilkan dengan status Coming Soon / Segera */
  comingSoon?: boolean;
};

type ModulDetailData = {
  number: number;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageCaption: string;
  integrationLabel: string;
  integration: IntegrationPart[];
  features: { title: string; description: string }[];
  workflow: string[];
  /** Opsional: daftar gambar preview interface (slider) */
  previews?: ModulPreview[];
  /** Opsional: video presentasi/tutorial */
  video?: ModulVideo;
  /**
- Opsional: ID flowchart (lihat `flowchart.modules[].id` di content-data.ts).
- Isi hanya jika flowchart tidak otomatis cocok dengan modul ini.
   */
  flowchartId?: string;
};

type ModulDetailConfig = {
  subNavLabel: string;
  featuresTitle: string;
  featuresSubtitle: string;
  workflowTitle: string;
  items: Record<string, ModulDetailData | undefined>;
};

type ModulListItem = { id: string; title: string; href: string };

type ModulDetailProps = {
  slug: string;
  locale?: Locale;
};

/* -------------------------------------------------------------------------- */
/*  Teks UI yang tidak berasal dari siteConfig (per bahasa)                   */
/* -------------------------------------------------------------------------- */

type UiText = {
  close: string;
  previewDialogLabel: string;
  prevImage: string;
  nextImage: string;
  selectImage: string;
  showImage: (n: number) => string;
  previewTitle: string;
  zoom: string;
  zoomImageAria: string;
  videoTitle: string;
  clickToPlay: string;
  comingSoonLabel: string;
  comingSoonHint: string;
  playVideoAria: (title: string) => string;
  videoFallbackTitle: (moduleTitle: string) => string;
  zoomDiagramAria: string;
};

const UI_TEXT: Record<Locale, UiText> = {
  id: {
    close: "Tutup",
    previewDialogLabel: "Contoh tampilan modul",
    prevImage: "Gambar sebelumnya",
    nextImage: "Gambar berikutnya",
    selectImage: "Pilih gambar",
    showImage: (n) => `Tampilkan gambar ${n}`,
    previewTitle: "Contoh Tampilan",
    zoom: "Perbesar",
    zoomImageAria: "Perbesar gambar",
    videoTitle: "Video Presentasi",
    clickToPlay: "Klik untuk memutar video",
    comingSoonLabel: "Segera",
    comingSoonHint: "Video presentasi modul sedang disiapkan",
    playVideoAria: (title) => `Putar ${title}`,
    videoFallbackTitle: (moduleTitle) => `Video presentasi ${moduleTitle}`,
    zoomDiagramAria: "Perbesar diagram flowchart",
  },
  en: {
    close: "Close",
    previewDialogLabel: "Module preview",
    prevImage: "Previous image",
    nextImage: "Next image",
    selectImage: "Select image",
    showImage: (n) => `Show image ${n}`,
    previewTitle: "Interface Preview",
    zoom: "Enlarge",
    zoomImageAria: "Enlarge image",
    videoTitle: "Presentation Video",
    clickToPlay: "Click to play video",
    comingSoonLabel: "Coming Soon",
    comingSoonHint: "Module presentation video is being prepared",
    playVideoAria: (title) => `Play ${title}`,
    videoFallbackTitle: (moduleTitle) => `${moduleTitle} presentation video`,
    zoomDiagramAria: "Enlarge flowchart diagram",
  },
};

// Lebar sama dengan navbar agar tepi kiri-kanan sejajar
const containerClass = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

// Jarak geser minimal (px) agar dianggap berpindah gambar di popup
const SWIPE_THRESHOLD = 60;

// Menyimpan modul yang terakhir aktif, supaya indikator menu bisa
// meluncur dari posisi lama ke posisi baru saat berpindah halaman
let lastActiveSlug: string | null = null;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* -------------------------------------------------------------------------- */
/*  Data flowchart (diambil dari siteConfig.flowchart di content-data.ts)     */
/* -------------------------------------------------------------------------- */

type FlowchartStep = {
  tag: string;
  title: string;
  description: string;
};

type FlowchartModule = {
  id: string;
  tab: string;
  title: string;
  subtitle: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  steps: FlowchartStep[];
};

type FlowchartConfig = {
  moduleBadge?: string;
  downloadLabel?: string;
  downloadHref?: string;
  modules: FlowchartModule[];
};

// Kata kunci (Indonesia dan Inggris) untuk mencocokkan modul dengan flowchart-nya
const FLOWCHART_KEYWORDS: Record<string, string[]> = {
  purchasing: ["purchasing", "purchase", "pembelian", "pengadaan"],
  production: ["production", "produksi", "manufaktur", "manufacturing"],
  "sales-distribution": ["sales", "penjualan", "distribusi", "distribution"],
  "inventory-warehouse": [
    "inventory",
    "inventori",
    "persediaan",
    "gudang",
    "warehouse",
  ],
  "finance-accounting": ["finance", "keuangan", "akuntansi", "accounting"],
};

/**
- Mencari flowchart yang sesuai dengan modul yang sedang dibuka.
- Urutan pencocokan:
- 1. Field opsional `flowchartId` pada data modul
- 2. ID flowchart sama dengan slug modul
- 3. Kata kunci pada slug dan judul modul
 */
function findFlowchart(
  slug: string,
  detail: ModulDetailData,
  flowchartConfig: FlowchartConfig
): FlowchartModule | null {
  const list = flowchartConfig?.modules ?? [];
  if (list.length === 0) return null;

  if (detail.flowchartId) {
    const explicit = list.find((item) => item.id === detail.flowchartId);
    if (explicit) return explicit;
  }

  const bySlug = list.find((item) => item.id === slug);
  if (bySlug) return bySlug;

  const haystack = `${slug} ${detail.title}`.toLowerCase();
  let best: FlowchartModule | null = null;
  let bestScore = 0;

  for (const item of list) {
    const keywords = FLOWCHART_KEYWORDS[item.id] ?? [];
    const score = keywords.reduce(
      (total, keyword) => (haystack.includes(keyword) ? total + 1 : total),
      0
    );
    if (score > bestScore) {
      best = item;
      bestScore = score;
    }
  }

  return best;
}

// Popup diagram hanya satu gambar, jadi pergantian indeks tidak dipakai
const noopChangeIndex = (): void => {};

/** Menghapus penomoran di awal judul, contoh: "5. Finance & Accounting" menjadi "Finance & Accounting" */
function stripNumbering(text: string): string {
  return text.replace(/^\s*\d+\s*[.):-]\s*/, "");
}

/* -------------------------------------------------------------------------- */
/*  Overlay dasar untuk popup (portal ke document.body)                       */
/* -------------------------------------------------------------------------- */

function Overlay({
  onClose,
  label,
  closeLabel,
  children,
}: {
  onClose: () => void;
  label: string;
  closeLabel: string;
  children: React.ReactNode;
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
      aria-label={label}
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
      {children}
    </div>,
    document.body
  );
}

/* -------------------------------------------------------------------------- */
/*  Popup preview interaktif (bisa digeser)                                   */
/* -------------------------------------------------------------------------- */

function PreviewLightbox({
  items,
  index,
  onChangeIndex,
  onClose,
  t,
}: {
  items: ModulPreview[];
  index: number;
  onChangeIndex: (next: number) => void;
  onClose: () => void;
  t: UiText;
}) {
  const total = items.length;
  const [dragX, setDragX] = useState<number>(0);
  const [dragging, setDragging] = useState<boolean>(false);
  const startXRef = useRef<number | null>(null);

  const goTo = (next: number) => {
    onChangeIndex(((next % total) + total) % total);
  };

  // Navigasi dengan panah keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        onChangeIndex((((index - 1) % total) + total) % total);
      } else if (e.key === "ArrowRight") {
        onChangeIndex((((index + 1) % total) + total) % total);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [index, total, onChangeIndex]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    startXRef.current = e.clientX;
    setDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // abaikan jika pointer capture tidak didukung
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null) return;
    setDragX(e.clientX - startXRef.current);
  };

  const finishDrag = () => {
    if (startXRef.current === null) return;
    const delta = dragX;
    startXRef.current = null;
    setDragging(false);
    setDragX(0);
    if (total > 1) {
      if (delta <= -SWIPE_THRESHOLD) goTo(index + 1);
      else if (delta >= SWIPE_THRESHOLD) goTo(index - 1);
    }
  };

  const current = items[Math.min(index, total - 1)];

  return (
    <Overlay
      onClose={onClose}
      label={t.previewDialogLabel}
      closeLabel={t.close}
    >
      <div className="flex w-full max-w-5xl flex-col items-center">
        <div className="relative w-full">
          {/* Area geser */}
          <div
            className="relative aspect-[16/9] max-h-[78vh] w-full touch-pan-y select-none overflow-hidden rounded-xl bg-slate-900/60"
            style={{ cursor: dragging ? "grabbing" : "grab" }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
          >
            <div
              className="flex h-full w-full"
              style={{
                transform: `translate3d(calc(${-index * 100}% + ${dragX}px), 0, 0)`,
                transition: dragging ? "none" : "transform 300ms ease",
              }}
            >
              {items.map((item, itemIndex) => (
                <div
                  key={`${item.src}-${itemIndex}`}
                  className="relative h-full w-full shrink-0 basis-full"
                >
                  <Image
                    src={item.src}
                    alt={item.alt ?? item.caption ?? t.previewDialogLabel}
                    fill
                    sizes="(min-width: 1024px) 1024px, 100vw"
                    draggable={false}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label={t.prevImage}
                className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-lg transition-colors hover:bg-white hover:text-[#005FB1]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label={t.nextImage}
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-lg transition-colors hover:bg-white hover:text-[#005FB1]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <span className="absolute left-3 top-3 z-10 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">
                {index + 1} / {total}
              </span>
            </>
          )}
        </div>

        {/* Keterangan dan titik navigasi */}
        <div className="mt-4 flex flex-col items-center gap-3">
          {current?.caption && (
            <p className="max-w-2xl text-center text-xs leading-relaxed text-slate-200 sm:text-sm">
              {current.caption}
            </p>
          )}

          {total > 1 && (
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label={t.selectImage}
            >
              {items.map((item, dotIndex) => {
                const isActive = dotIndex === index;
                return (
                  <button
                    key={`${item.src}-dot-${dotIndex}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={t.showImage(dotIndex + 1)}
                    onClick={() => goTo(dotIndex)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                      isActive
                        ? "w-5 bg-white"
                        : "w-2 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Overlay>
  );
}

/* -------------------------------------------------------------------------- */
/*  Popup video                                                               */
/* -------------------------------------------------------------------------- */

function VideoModal({
  video,
  fallbackTitle,
  closeLabel,
  onClose,
}: {
  video: ModulVideo;
  fallbackTitle: string;
  closeLabel: string;
  onClose: () => void;
}) {
  const title = video.title ?? fallbackTitle;

  return (
    <Overlay onClose={onClose} label={title} closeLabel={closeLabel}>
      <div className="w-full max-w-5xl">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-2xl">
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </Overlay>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section media: preview (kiri) + video (kanan)                             */
/* -------------------------------------------------------------------------- */

function ModulMedia({
  previews,
  video,
  moduleTitle,
  t,
}: {
  previews: ModulPreview[];
  video?: ModulVideo;
  moduleTitle: string;
  t: UiText;
}) {
  const [index, setIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [videoOpen, setVideoOpen] = useState<boolean>(false);

  const total = previews.length;
  const hasPreview = total > 0;
  const hasVideo = Boolean(video && video.youtubeId);
  const isComingSoon = Boolean(video?.comingSoon);
  const safeIndex = hasPreview ? Math.min(index, total - 1) : 0;
  const current = hasPreview ? previews[safeIndex] : null;

  if (!hasPreview && !hasVideo) return null;

  const goTo = (next: number) => {
    if (total === 0) return;
    setIndex(((next % total) + total) % total);
  };

  const gridClass =
    hasPreview && hasVideo
      ? "grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2"
      : "grid max-w-3xl grid-cols-1 gap-6";

  const thumbnailUrl = video
    ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
    : "";

  return (
    <section className={gridClass}>
      {/* Kolom kiri: Contoh tampilan */}
      {hasPreview && current && (
        <div className="flex flex-col">
          <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
            {t.previewTitle}
          </h2>

          <div className="group/preview mt-5 flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#005FB1]/25 hover:shadow-[0_18px_40px_-16px_rgba(0,95,177,0.35)] active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100">
            <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt ?? current.caption ?? t.previewDialogLabel}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-contain transition-transform duration-500 ease-out group-hover/preview:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover/preview:scale-100"
              />

              {/* Klik gambar untuk membuka popup */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={t.zoomImageAria}
                className="group absolute inset-0 cursor-zoom-in"
              >
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white opacity-90 transition-all duration-200 group-hover:scale-105 group-hover:bg-[#005FB1] group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3" />
                  {t.zoom}
                </span>
              </button>

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => goTo(safeIndex - 1)}
                    aria-label={t.prevImage}
                    className="absolute left-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white hover:text-[#005FB1]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(safeIndex + 1)}
                    aria-label={t.nextImage}
                    className="absolute right-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white hover:text-[#005FB1]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-2.5 px-4 py-3">
              {current.caption && (
                <p className="text-center text-xs leading-relaxed text-slate-500">
                  {current.caption}
                </p>
              )}

              {total > 1 && (
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label={t.selectImage}
                >
                  {previews.map((item, dotIndex) => {
                    const isActive = dotIndex === safeIndex;
                    return (
                      <button
                        key={`${item.src}-${dotIndex}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={t.showImage(dotIndex + 1)}
                        onClick={() => goTo(dotIndex)}
                        className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                          isActive
                            ? "w-4 bg-[#005FB1]"
                            : "w-1.5 bg-slate-300 hover:bg-slate-400"
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Kolom kanan: Video presentasi */}
      {hasVideo && video && (
        <div className="flex flex-col">
          <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
            {t.videoTitle}
          </h2>

          {isComingSoon ? (
            <div
              aria-disabled="true"
              className="mt-5 flex flex-1 cursor-not-allowed select-none flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white opacity-95"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <div
                  className="absolute inset-0 scale-105 bg-cover bg-center blur-sm brightness-75"
                  style={{ backgroundImage: `url(${thumbnailUrl})` }}
                />
                <div className="absolute inset-0 bg-slate-950/35" />

                <div className="relative z-10 flex h-full w-full items-center justify-center px-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-slate-950/75 px-3.5 py-1.5 text-[11px] font-bold text-white shadow-sm backdrop-blur-xs">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#7cbcf5]" />
                    <span>{t.comingSoonLabel}</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-1 items-center justify-center px-4 py-3">
                <p className="text-center text-[11px] text-slate-400">
                  {t.comingSoonHint}
                </p>
              </div>
            </div>
          ) : (
            <div className="group/video mt-5 flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#005FB1]/25 hover:shadow-[0_18px_40px_-16px_rgba(0,95,177,0.35)] active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100">
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                aria-label={t.playVideoAria(
                  video.title ?? t.videoFallbackTitle(moduleTitle)
                )}
                className="group relative aspect-video w-full cursor-pointer bg-slate-900"
                style={{
                  backgroundImage: `url(${thumbnailUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <span className="absolute inset-0 bg-slate-950/30 transition-colors group-hover:bg-slate-950/15" />
                <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#005FB1] text-white shadow-xl transition-all duration-200 group-hover:scale-110 group-hover:shadow-[0_0_0_10px_rgba(0,95,177,0.22)]">
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </span>
              </button>

              <div className="flex flex-1 items-center justify-center px-4 py-3">
                <p className="text-center text-[11px] text-slate-400 transition-colors duration-200 group-hover/video:text-[#005FB1]">
                  {t.clickToPlay}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Popup */}
      {lightboxOpen && hasPreview && (
        <PreviewLightbox
          items={previews}
          index={safeIndex}
          onChangeIndex={setIndex}
          onClose={() => setLightboxOpen(false)}
          t={t}
        />
      )}

      {videoOpen && hasVideo && video && !isComingSoon && (
        <VideoModal
          video={video}
          fallbackTitle={t.videoFallbackTitle(moduleTitle)}
          closeLabel={t.close}
          onClose={() => setVideoOpen(false)}
        />
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section flowchart: diagram + kartu penjelasan langkah                     */
/* -------------------------------------------------------------------------- */

function ModulFlowchart({
  flowchart,
  badge,
  downloadLabel,
  downloadHref,
  t,
}: {
  flowchart: FlowchartModule;
  badge?: string;
  downloadLabel?: string;
  downloadHref?: string;
  t: UiText;
}) {
  const [zoomOpen, setZoomOpen] = useState<boolean>(false);

  const title = stripNumbering(flowchart.title);
  const steps = flowchart.steps ?? [];
  // 2 atau 4 langkah dibuat 2 kolom agar barisnya rata; lainnya 3 kolom di layar lebar
  const stepsGridClass =
    steps.length === 2 || steps.length === 4
      ? "sm:grid-cols-2"
      : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="space-y-5">
      {/* Judul section + tombol unduh dokumen */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div className="min-w-0">
          {badge && (
            <p className="mb-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-[#005FB1]" />
              {badge}
            </p>
          )}
          <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
            {title}
          </h2>
          <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-slate-500">
            {flowchart.subtitle}
          </p>
        </div>

        {downloadHref && downloadLabel && (
          <a
            href={downloadHref}
            download
            className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-900 transition-colors duration-200 hover:border-[#005FB1]/40 hover:text-[#005FB1]"
          >
            <Download className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            {downloadLabel}
          </a>
        )}
      </div>

      {/* Diagram (klik untuk memperbesar) */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-200 hover:border-[#005FB1]/40">
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label={t.zoomDiagramAria}
          className="group relative block w-full cursor-zoom-in bg-white p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#005FB1]/40 sm:p-5"
        >
          <Image
            src={flowchart.image}
            alt={flowchart.alt}
            width={flowchart.width || 960}
            height={flowchart.height || 520}
            sizes="(min-width: 1280px) 960px, 100vw"
            className="mx-auto h-auto w-full max-w-[960px] object-contain"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white opacity-90 transition-all duration-200 group-hover:bg-[#005FB1] group-hover:opacity-100">
            <Maximize2 className="h-3 w-3" />
            {t.zoom}
          </span>
        </button>
      </div>

      {/* Kartu penjelasan langkah */}
      {steps.length > 0 && (
        <div className={`grid grid-cols-1 gap-3 sm:gap-4 ${stepsGridClass}`}>
          {steps.map((step, index) => (
            <div
              key={`${step.tag}-${index}`}
              className="rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-200 hover:border-[#005FB1]/40"
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-wide text-[#005FB1]">
                {step.tag}
              </p>
              <h3 className="mt-1.5 text-[13px] font-bold leading-snug text-slate-900">
                {step.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Popup diagram */}
      {zoomOpen && (
        <PreviewLightbox
          items={[
            {
              src: flowchart.image,
              alt: flowchart.alt,
              caption: title,
            },
          ]}
          index={0}
          onChangeIndex={noopChangeIndex}
          onClose={() => setZoomOpen(false)}
          t={t}
        />
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Navigasi antar modul (indikator meluncur + auto-center)                   */
/* -------------------------------------------------------------------------- */

type SubNavModule = { id: string; title: string; href: string };

type IndicatorBox = { left: number; width: number };

function ModulSubNav({
  modules,
  activeId,
  label,
}: {
  modules: SubNavModule[];
  activeId: string;
  label: string;
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<IndicatorBox | null>(null);
  const [animate, setAnimate] = useState<boolean>(false);

  const measure = useCallback((id: string): IndicatorBox | null => {
    const el = tabRefs.current[id];
    if (!el) return null;
    return { left: el.offsetLeft, width: el.offsetWidth };
  }, []);

  // Geser daftar menu agar tab aktif berada di tengah
  const centerTab = useCallback((id: string, smooth: boolean) => {
    const box = scrollRef.current;
    const el = tabRefs.current[id];
    if (!box || !el) return;
    const target = el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2;
    box.scrollTo({
      left: Math.max(0, target),
      behavior: smooth ? "smooth" : "auto",
    });
  }, []);

  // Luncurkan indikator secara mulus sebelum browser melukis frame berikutnya
  useIsomorphicLayoutEffect(() => {
    const previousId = lastActiveSlug;
    const to = measure(activeId);
    if (!to) return;

    const from =
      previousId && previousId !== activeId ? measure(previousId) : null;

    if (previousId && from) {
      centerTab(previousId, false);
      setAnimate(false);
      setIndicator(from);

      let rafId = 0;
      rafId = requestAnimationFrame(() => {
        setAnimate(true);
        setIndicator(to);
        centerTab(activeId, true);
      });

      lastActiveSlug = activeId;
      return () => cancelAnimationFrame(rafId);
    }

    setAnimate(false);
    setIndicator(to);
    centerTab(activeId, false);
    lastActiveSlug = activeId;
  }, [activeId, measure, centerTab]);

  // Hitung ulang posisi indikator saat ukuran layar berubah
  useEffect(() => {
    const handleResize = () => {
      const box = measure(activeId);
      if (!box) return;
      setAnimate(false);
      setIndicator(box);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeId, measure]);

  const fadeMask =
    "linear-gradient(to right, transparent 0, #000 20px, #000 calc(100% - 20px), transparent 100%)";

  return (
    <nav aria-label={label} className={`${containerClass} pt-5`}>
      <div className="flex items-center gap-3">
        <span className="hidden shrink-0 text-xs font-bold text-slate-900 sm:block">
          {label}
        </span>

        <div
          ref={scrollRef}
          className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
        >
          <div className="relative flex w-max items-center gap-1 px-5 py-1">
            {/* Indikator aktif yang meluncur mulus antar tab */}
            {indicator && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-1 left-0 rounded-lg bg-[#005FB1] shadow-sm shadow-[#005FB1]/25 will-change-transform"
                style={{
                  width: indicator.width,
                  transform: `translate3d(${indicator.left}px, 0, 0)`,
                  transition: animate
                    ? "transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1), width 360ms cubic-bezier(0.2, 0.8, 0.2, 1)"
                    : "none",
                }}
              />
            )}

            {modules.map((mod, index) => {
              const isActive = mod.id === activeId;
              return (
                <Link
                  key={mod.id}
                  ref={(el) => {
                    tabRefs.current[mod.id] = el;
                  }}
                  href={mod.href}
                  prefetch
                  aria-current={isActive ? "page" : undefined}
                  className={`relative z-10 shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-[11px] font-semibold transition-colors duration-200 ${
                    isActive
                      ? `text-white ${indicator ? "" : "bg-[#005FB1]"}`
                      : "text-slate-600 hover:bg-[#005FB1]/[0.07] hover:text-[#004c91]"
                  }`}
                >
                  {index + 1}. {mod.title}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  Pembungkus animasi masuk (hanya saat halaman/modul berganti)              */
/* -------------------------------------------------------------------------- */

function Reveal({
  delay = 0,
  children,
}: {
  delay?: number;
  children: React.ReactNode;
}) {
  const step = delay > 0 ? Math.min(Math.ceil(delay / 60), 5) : undefined;
  return (
    <div data-reveal data-reveal-delay={step}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Halaman detail modul                                                      */
/* -------------------------------------------------------------------------- */

export function ModulDetail({ slug, locale = "id" }: ModulDetailProps) {
  const t = UI_TEXT[locale];
  const config = getSiteConfig(locale) as unknown as {
    modulDetail: ModulDetailConfig;
    modul: { items: ModulListItem[] };
    flowchart: FlowchartConfig;
  };
  const labels = config.modulDetail;
  const detailItems = labels.items;
  const flowchartConfig = config.flowchart;
  const modules: SubNavModule[] = config.modul.items.map((item) => ({
    id: item.id,
    title: item.title,
    href: localizePath(item.href, locale),
  }));
  const detail = detailItems[slug];

  if (!detail) return null;

  const fullTitle = `${detail.number}. ${detail.title}`;
  const previews = detail.previews ?? [];
  const video = detail.video;
  const hasMedia = previews.length > 0 || Boolean(video && video.youtubeId);
  const flowchart = findFlowchart(slug, detail, flowchartConfig);

  return (
    <main className="relative isolate w-full overflow-x-clip bg-[#f8fbff] pt-16 sm:pt-20">
      <style>{`
        /* Animasi masuk lembut saat berpindah modul */
        @keyframes myerp-modul-reveal {
          from { opacity: 0; transform: translate3d(0, 10px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .myerp-modul-reveal {
          animation: myerp-modul-reveal 480ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .myerp-modul-reveal { animation: none; }
        }
      `}</style>

      {/* Navigasi antar modul */}
      <ModulSubNav
        modules={modules}
        activeId={slug}
        label={labels.subNavLabel}
      />

      {/* key={slug} memastikan animasi masuk berjalan ulang di tiap modul */}
      <div
        key={slug}
        className={`${containerClass} space-y-10 pb-16 pt-5 sm:space-y-12 sm:pt-6`}
      >
        {/* Hero modul */}
        <Reveal>
          <section className="group/hero grid overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(15,23,42,0.25)] motion-reduce:transition-none lg:grid-cols-[58fr_42fr]">
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <span className="h-1.5 w-1.5 rounded-full bg-[#005FB1]" />
                {detail.eyebrow}
              </p>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0B132B] sm:text-4xl">
                {fullTitle}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {detail.description}
              </p>

              <div className="mt-6 flex items-start gap-2.5 border-t border-slate-100 pt-5 text-xs">
                <Repeat className="mt-0.5 h-4 w-4 shrink-0 text-[#005FB1]" />
                <p className="leading-relaxed text-slate-500">
                  <span className="font-bold text-slate-900">
                    {detail.integrationLabel}
                  </span>{" "}
                  {detail.integration.map((part, index) => (
                    <span
                      key={index}
                      className={part.highlight ? "text-[#005FB1]" : undefined}
                    >
                      {part.text}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            {/* Foto dengan keterangan di bawah */}
            <div className="relative min-h-[220px] overflow-hidden bg-slate-100">
              <Image
                src={detail.image}
                alt={detail.imageCaption || detail.title}
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover/hero:scale-105 motion-reduce:transition-none motion-reduce:group-hover/hero:scale-100"
              />
              <p className="absolute inset-x-3 bottom-3 rounded-lg bg-white/90 px-3 py-2 text-[11px] leading-snug text-slate-700 backdrop-blur-sm">
                {detail.imageCaption}
              </p>
            </div>
          </section>
        </Reveal>

        {/* Ruang lingkup dan fitur utama */}
        <Reveal delay={60}>
          <section>
            <h2 className="text-xl font-extrabold tracking-tight text-[#0B132B] sm:text-2xl">
              {labels.featuresTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {labels.featuresSubtitle} {detail.title}.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {detail.features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#005FB1]/40 hover:shadow-[0_16px_32px_-14px_rgba(0,95,177,0.3)] active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
                >
                  {/* Garis gradasi yang memanjang di sisi atas saat disentuh kursor */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#005FB1] to-sky-400 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                  <div className="flex gap-3">
                    <span className="mt-0.5 shrink-0 font-mono text-[10px] font-bold text-slate-400 transition-colors duration-300 group-hover:text-[#005FB1]">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#004c91]">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Alur kerja dan siklus dokumen */}
        <Reveal delay={120}>
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
            <h2 className="text-base font-extrabold tracking-tight text-[#0B132B] sm:text-lg">
              {labels.workflowTitle}
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {detail.workflow.map((step, index) => (
                <div
                  key={step}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#005FB1]/40 hover:bg-white hover:shadow-[0_12px_24px_-12px_rgba(0,95,177,0.3)] active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white font-mono text-[11px] font-bold text-slate-600 transition-all duration-300 group-hover:scale-110 group-hover:border-[#005FB1] group-hover:bg-[#005FB1] group-hover:text-white">
                    {index + 1}
                  </span>
                  <span className="text-xs font-semibold leading-snug text-slate-800 transition-colors duration-300 group-hover:text-[#004c91]">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Contoh tampilan + video presentasi (bersebelahan, dengan popup) */}
        {hasMedia && (
          <Reveal delay={180}>
            <ModulMedia
              previews={previews}
              video={video}
              moduleTitle={detail.title}
              t={t}
            />
          </Reveal>
        )}

        {/* Flowchart modul (diagram + penjelasan langkah) */}
        {flowchart && (
          <Reveal delay={220}>
            <ModulFlowchart
              flowchart={flowchart}
              badge={flowchartConfig.moduleBadge}
              downloadLabel={flowchartConfig.downloadLabel}
              downloadHref={flowchartConfig.downloadHref}
              t={t}
            />
          </Reveal>
        )}
      </div>
    </main>
  );
}