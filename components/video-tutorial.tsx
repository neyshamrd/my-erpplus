"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Play, Video, X } from "lucide-react";
import { siteConfig } from "@/lib/content-data";
import { useDemoModal } from "./demo-modal";

/* -------------------------------------------------------------------------- */
/*  Tipe data                                                                 */
/* -------------------------------------------------------------------------- */

type TutorialVideoInput = {
  id: string;
  /** Link YouTube apa saja: youtu.be/..., youtube.com/watch?v=..., /embed/..., /shorts/... */
  url: string;
  title: string;
  description: string;
  /** Nama modul MyERP (dipakai untuk filter) */
  module: string;
  /** Opsional, contoh: "5:30" */
  duration?: string;
};

type TutorialVideo = {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  module: string;
  duration?: string;
};

type VideoTutorialConfig = {
  title: string;
  description: string;
  allModulesLabel: string;
  filterAriaLabel: string;
  /** Gunakan {shown} dan {total}, contoh: "{shown} dari {total} video" */
  countText: string;
  playLabel: string;
  emptyTitle: string;
  emptyText: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  items: TutorialVideoInput[];
};

// Semua teks dan daftar video diatur di lib/content-data.ts (blok `videoTutorial`)
const config = siteConfig.videoTutorial as unknown as VideoTutorialConfig;

const ALL_MODULES = "__all__";

/* -------------------------------------------------------------------------- */
/*  Utilitas                                                                  */
/* -------------------------------------------------------------------------- */

const YOUTUBE_ID_PATTERN = /^[\w-]{11}$/;

/** Mengambil ID video dari link YouTube. Mengembalikan null jika link tidak valid. */
function getYoutubeId(input: string): string | null {
  const value = (input ?? "").trim();
  if (!value) return null;
  if (YOUTUBE_ID_PATTERN.test(value)) return value;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^(www|m)\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.slice(1).split("/")[0];
      return YOUTUBE_ID_PATTERN.test(id) ? id : null;
    }

    if (
      host === "youtube.com" ||
      host === "youtube-nocookie.com" ||
      host === "music.youtube.com"
    ) {
      const param = url.searchParams.get("v");
      if (param && YOUTUBE_ID_PATTERN.test(param)) return param;

      const match = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/);
      if (match) return match[1];
    }
  } catch {
    // Link tidak valid: abaikan video ini
  }

  return null;
}

// Video dengan link tidak valid otomatis dilewati agar halaman tidak error
const videos: TutorialVideo[] = (config.items ?? []).flatMap(
  (item): TutorialVideo[] => {
    const youtubeId = getYoutubeId(item.url);
    if (!youtubeId) return [];
    return [
      {
        id: item.id,
        youtubeId,
        title: item.title,
        description: item.description,
        module: item.module,
        duration: item.duration,
      },
    ];
  }
);

// Daftar modul unik, sesuai urutan kemunculan
const modules: string[] = Array.from(
  new Set(videos.map((video) => video.module))
);

function countByModule(moduleName: string): number {
  return videos.filter((video) => video.module === moduleName).length;
}

/* -------------------------------------------------------------------------- */
/*  Popup pemutar video (portal ke document.body)                             */
/* -------------------------------------------------------------------------- */

function VideoModal({
  video,
  onClose,
}: {
  video: TutorialVideo;
  onClose: () => void;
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
      aria-label={video.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup"
        className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="w-full max-w-5xl">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-2xl">
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>

        <div className="mt-4 text-center">
          <p className="text-[10px] font-bold uppercase tracking-wide text-blue-300">
            {video.module}
          </p>
          <p className="mt-1 text-sm font-semibold text-white sm:text-base">
            {video.title}
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* -------------------------------------------------------------------------- */
/*  Kartu video (minimalis)                                                   */
/* -------------------------------------------------------------------------- */

function VideoCard({
  video,
  onPlay,
}: {
  video: TutorialVideo;
  onPlay: (video: TutorialVideo) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      aria-label={`${config.playLabel}: ${video.title}`}
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
    >
      {/* Thumbnail dari YouTube */}
      <span
        className="relative block aspect-video w-full bg-slate-900"
        style={{
          backgroundImage: `url(https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <span className="absolute inset-0 bg-slate-950/25 transition-colors duration-200 group-hover:bg-slate-950/10" />
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </span>

        {video.duration && (
          <span className="absolute bottom-2.5 right-2.5 rounded-md bg-black/70 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
            {video.duration}
          </span>
        )}
      </span>

      {/* Keterangan */}
      <span className="flex flex-1 flex-col p-5">
        <span className="inline-flex max-w-full items-center self-start rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
          <span className="truncate">{video.module}</span>
        </span>
        <span className="mt-3 block text-base font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
          {video.title}
        </span>
        <span className="mt-1.5 line-clamp-2 block text-[13px] leading-relaxed text-slate-500">
          {video.description}
        </span>
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Halaman video tutorial                                                    */
/* -------------------------------------------------------------------------- */

export function VideoTutorial() {
  const { openDemo } = useDemoModal();
  const [activeModule, setActiveModule] = useState<string>(ALL_MODULES);
  const [playing, setPlaying] = useState<TutorialVideo | null>(null);

  const filtered = videos.filter(
    (video) => activeModule === ALL_MODULES || video.module === activeModule
  );

  const countText = config.countText
    .replace("{shown}", String(filtered.length))
    .replace("{total}", String(videos.length));

  return (
    <main className="w-full bg-[#f8fbff]">
      <style>{`
        @keyframes myerp-video-in {
          from { opacity: 0; transform: translate3d(0, 10px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .myerp-video-grid {
          animation: myerp-video-in 380ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .myerp-video-grid { animation: none; }
        }
      `}</style>

      {/* Header */}
      <section className="w-full">
        <div className="mx-auto max-w-[1180px] px-4 pb-8 pt-28 text-center sm:px-6 sm:pb-10 sm:pt-32 lg:px-8 lg:pt-36">
          <h1 className="mx-auto max-w-3xl text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {config.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {config.description}
          </p>
        </div>
      </section>

      {/* Filter, daftar video, dan banner ajakan */}
      <section className="mx-auto max-w-[1180px] px-4 pb-20 pt-2 sm:px-6 lg:px-8">
        {videos.length > 0 ? (
          <>
            {/* Chip filter modul + jumlah video */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {modules.length > 1 ? (
                <div
                  className="flex min-w-0 gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]"
                  role="tablist"
                  aria-label={config.filterAriaLabel}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeModule === ALL_MODULES}
                    onClick={() => setActiveModule(ALL_MODULES)}
                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1 text-[11px] font-semibold transition-colors ${
                      activeModule === ALL_MODULES
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                    }`}
                  >
                    {config.allModulesLabel}
                    <span
                      className={`ml-1.5 ${
                        activeModule === ALL_MODULES
                          ? "text-blue-100"
                          : "text-slate-400"
                      }`}
                    >
                      {videos.length}
                    </span>
                  </button>

                  {modules.map((moduleName) => {
                    const isActive = activeModule === moduleName;
                    return (
                      <button
                        key={moduleName}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveModule(moduleName)}
                        className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1 text-[11px] font-semibold transition-colors ${
                          isActive
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                        }`}
                      >
                        {moduleName}
                        <span
                          className={`ml-1.5 ${
                            isActive ? "text-blue-100" : "text-slate-400"
                          }`}
                        >
                          {countByModule(moduleName)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <span />
              )}

              <p
                className="shrink-0 text-[11px] font-semibold text-slate-500"
                aria-live="polite"
              >
                {countText}
              </p>
            </div>

            {/* Grid video */}
            <div
              key={activeModule}
              className="myerp-video-grid mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((video) => (
                <VideoCard key={video.id} video={video} onPlay={setPlaying} />
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <Video className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-base font-extrabold text-slate-900">
              {config.emptyTitle}
            </h2>
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500">
              {config.emptyText}
            </p>
          </div>
        )}

        {/* Banner ajakan diskusi (sama seperti di halaman lain) */}
        <section className="mt-14 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-base font-extrabold tracking-tight text-[#0B132B] sm:text-lg">
              {config.ctaTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500">{config.ctaText}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={openDemo}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-700"
            >
              {config.ctaButton}
            </button>
          </div>
        </section>
      </section>

      {playing && (
        <VideoModal video={playing} onClose={() => setPlaying(null)} />
      )}
    </main>
  );
}