"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  Clock,
  Download,
  FileText,
  GitBranch,
  Maximize2,
  Play,
  Video,
  X,
} from "lucide-react";
import { getSiteConfig } from "@/lib/content-data";
import { CtaBanner } from "./cta-banner";
import type { Locale } from "@/lib/i18n";

/* -------------------------------------------------------------------------- */
/*  Tipe data                                                                 */
/* -------------------------------------------------------------------------- */

type FlowStep = {
  tag: string;
  title: string;
  description: string;
};

type FlowModule = {
  id: string;
  tab: string;
  title: string;
  subtitle: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  steps: FlowStep[];
};

type FlowConfig = {
  badge?: string;
  title: string;
  subtitle: string;
  downloadLabel: string;
  downloadHref: string;
  moduleBadge: string;
  tablistLabel: string;
  closeLabel: string;
  modules: FlowModule[];
};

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
  /** Jika true, video belum aktif diputar dan menampilkan label "Segera" / "Coming Soon" */
  comingSoon?: boolean;
};

type TutorialVideo = {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  module: string;
  duration?: string;
  comingSoon: boolean;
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

type DokumenConfig = {
  metaTitle?: string;
  metaDescription?: string;
  title: string;
  description: string;
  categoryTablistLabel: string;
  allResourcesLabel: string;
  flowchartTabLabel: string;
  videoTabLabel: string;
  documentCaption: string;
  flowchartTitle: string;
  flowchartDescription: string;
  zoomLabel: string;
  zoomAriaLabel: string;
  diagramDownloadLabel: string;
  stepsTitle: string;
  stepsDescription: string;
};

type DocsSectionFilter = "all" | "flowchart" | "video";

type DokumenPageProps = {
  locale?: Locale;
};

const ALL_MODULES = "__all__";

/* -------------------------------------------------------------------------- */
/*  Utilitas YouTube                                                          */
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

      const match = url.pathname.match(
        /^\/(?:embed|shorts|live|v)\/([\w-]{11})/
      );
      if (match) return match[1];
    }
  } catch {
    // Link tidak valid: abaikan video ini
  }

  return null;
}

function buildVideos(videoConfig: VideoTutorialConfig): TutorialVideo[] {
  return (videoConfig.items ?? []).flatMap((item): TutorialVideo[] => {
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
        comingSoon: Boolean(item.comingSoon),
      },
    ];
  });
}

function countByModule(videos: TutorialVideo[], moduleName: string): number {
  return videos.filter((video) => video.module === moduleName).length;
}

/* -------------------------------------------------------------------------- */
/*  Overlay dasar popup (portal ke document.body)                             */
/* -------------------------------------------------------------------------- */

function ModalOverlay({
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
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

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
/*  Popup diagram flowchart                                                   */
/* -------------------------------------------------------------------------- */

function DiagramLightbox({
  module: mod,
  closeLabel,
  onClose,
}: {
  module: FlowModule;
  closeLabel: string;
  onClose: () => void;
}) {
  return (
    <ModalOverlay onClose={onClose} label={mod.title} closeLabel={closeLabel}>
      <div className="flex max-h-full w-full max-w-6xl flex-col">
        <p className="mb-3 pr-12 text-sm font-bold text-white">{mod.title}</p>
        <div className="overflow-auto rounded-xl bg-white shadow-2xl">
          <Image
            src={mod.image}
            alt={mod.alt}
            width={mod.width}
            height={mod.height}
            sizes="(min-width: 1024px) 1100px, 100vw"
            className="h-auto w-[1100px] max-w-none sm:w-full sm:min-w-[900px]"
          />
        </div>
      </div>
    </ModalOverlay>
  );
}

/* -------------------------------------------------------------------------- */
/*  Popup pemutar video                                                       */
/* -------------------------------------------------------------------------- */

function VideoModal({
  video,
  closeLabel,
  onClose,
}: {
  video: TutorialVideo;
  closeLabel: string;
  onClose: () => void;
}) {
  return (
    <ModalOverlay onClose={onClose} label={video.title} closeLabel={closeLabel}>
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
          <p className="text-[10px] font-bold uppercase tracking-wide text-[#7cbcf5]">
            {video.module}
          </p>
          <p className="mt-1 text-sm font-semibold text-white sm:text-base">
            {video.title}
          </p>
        </div>
      </div>
    </ModalOverlay>
  );
}

/* -------------------------------------------------------------------------- */
/*  Kartu video tutorial                                                        */
/* -------------------------------------------------------------------------- */

function VideoCard({
  video,
  locale,
  playLabel,
  onPlay,
}: {
  video: TutorialVideo;
  locale: Locale;
  playLabel: string;
  onPlay: (video: TutorialVideo) => void;
}) {
  const comingSoonLabel = locale === "en" ? "Coming Soon" : "Segera";
  const thumbnailUrl = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;

  if (video.comingSoon) {
    return (
      <div
        aria-disabled="true"
        className="flex h-full w-full cursor-not-allowed select-none flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left opacity-95"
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
              <span>{comingSoonLabel}</span>
            </span>
          </div>

          {video.duration && (
            <span className="absolute bottom-2.5 right-2.5 z-10 rounded-md bg-black/70 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white/90">
              {video.duration}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <span className="inline-flex max-w-full items-center self-start rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
            <span className="truncate">{video.module}</span>
          </span>

          <h3 className="mt-3 text-base font-extrabold leading-snug tracking-tight text-slate-800">
            {video.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-500">
            {video.description}
          </p>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      aria-label={`${playLabel}: ${video.title}`}
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#005FB1]/40 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005FB1]/40"
    >
      <span
        className="relative block aspect-video w-full bg-slate-900"
        style={{
          backgroundImage: `url(${thumbnailUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <span className="absolute inset-0 bg-slate-950/25 transition-colors duration-200 group-hover:bg-slate-950/10" />
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#005FB1] text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </span>

        {video.duration && (
          <span className="absolute bottom-2.5 right-2.5 rounded-md bg-black/70 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
            {video.duration}
          </span>
        )}
      </span>

      <span className="flex flex-1 flex-col p-5">
        <span className="inline-flex max-w-full items-center self-start rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
          <span className="truncate">{video.module}</span>
        </span>
        <span className="mt-3 block text-base font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#004c91]">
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
/*  Halaman terpadu Docs (/dokumen)                                          */
/* -------------------------------------------------------------------------- */

export function DokumenPage({ locale = "id" }: DokumenPageProps) {
  const config = getSiteConfig(locale) as unknown as {
    dokumen: DokumenConfig;
    flowchart: FlowConfig;
    videoTutorial: VideoTutorialConfig;
    trial?: { formUrl?: string };
  };

  const docsConfig = config.dokumen;
  const flow = config.flowchart;
  const flowModules = useMemo(() => (flow.modules ?? []) as FlowModule[], [flow]);
  const videoConfig = config.videoTutorial;

  const videos = useMemo(() => buildVideos(videoConfig), [videoConfig]);
  const videoModules = useMemo(
    () => Array.from(new Set(videos.map((video) => video.module))),
    [videos]
  );

  const [sectionFilter, setSectionFilter] = useState<DocsSectionFilter>("all");
  const [activeFlowId, setActiveFlowId] = useState<string>(
    flowModules[0]?.id ?? ""
  );
  const [zoomOpen, setZoomOpen] = useState<boolean>(false);
  const [activeVideoModule, setActiveVideoModule] =
    useState<string>(ALL_MODULES);
  const [playing, setPlaying] = useState<TutorialVideo | null>(null);

  useEffect(() => {
    if (!flowModules.some((item) => item.id === activeFlowId)) {
      setActiveFlowId(flowModules[0]?.id ?? "");
    }
  }, [flowModules, activeFlowId]);

  useEffect(() => {
    if (
      activeVideoModule !== ALL_MODULES &&
      !videoModules.includes(activeVideoModule)
    ) {
      setActiveVideoModule(ALL_MODULES);
    }
  }, [videoModules, activeVideoModule]);

  const activeFlow =
    flowModules.find((item) => item.id === activeFlowId) ?? flowModules[0];

  const showFlowchart =
    (sectionFilter === "all" || sectionFilter === "flowchart") &&
    Boolean(activeFlow);
  const showVideo = sectionFilter === "all" || sectionFilter === "video";

  const filteredVideos = videos.filter(
    (video) =>
      activeVideoModule === ALL_MODULES || video.module === activeVideoModule
  );

  const countText = videoConfig.countText
    .replace("{shown}", String(filteredVideos.length))
    .replace("{total}", String(videos.length));

  const primaryCtaHref =
    config.trial?.formUrl ?? (locale === "en" ? "/en/demo" : "/demo");

  return (
    <main className="w-full bg-[#f8f9fd]">
      <style>{`
        @keyframes myerp-docs-in {
          from { opacity: 0; transform: translate3d(0, 10px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .myerp-docs-fade {
          animation: myerp-docs-in 380ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .myerp-docs-fade { animation: none; }
        }
      `}</style>

      {/* Header Docs */}
      <section className="w-full">
        <div className="mx-auto max-w-[1180px] px-4 pb-8 pt-24 text-center sm:px-6 sm:pb-10 sm:pt-28 lg:px-8 lg:pt-32">
          <h1 className="mx-auto max-w-3xl text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {docsConfig.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {docsConfig.description}
          </p>

          {/* Switcher kategori dokumen */}
          <div
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-2"
            role="tablist"
            aria-label={docsConfig.categoryTablistLabel}
          >
            <button
              type="button"
              role="tab"
              aria-selected={sectionFilter === "all"}
              onClick={() => setSectionFilter("all")}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                sectionFilter === "all"
                  ? "border-[#005FB1] bg-[#005FB1] text-white shadow-xs"
                  : "border-slate-200 bg-white text-slate-600 hover:border-[#005FB1]/40 hover:text-[#004c91]"
              }`}
            >
              {docsConfig.allResourcesLabel}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sectionFilter === "flowchart"}
              onClick={() => setSectionFilter("flowchart")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                sectionFilter === "flowchart"
                  ? "border-[#005FB1] bg-[#005FB1] text-white shadow-xs"
                  : "border-slate-200 bg-white text-slate-600 hover:border-[#005FB1]/40 hover:text-[#004c91]"
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>{docsConfig.flowchartTabLabel}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sectionFilter === "video"}
              onClick={() => setSectionFilter("video")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                sectionFilter === "video"
                  ? "border-[#005FB1] bg-[#005FB1] text-white shadow-xs"
                  : "border-slate-200 bg-white text-slate-600 hover:border-[#005FB1]/40 hover:text-[#004c91]"
              }`}
            >
              <Video className="h-3.5 w-3.5" />
              <span>{docsConfig.videoTabLabel}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1180px] space-y-14 px-4 pb-20 pt-2 sm:px-6 lg:px-8">
        {/* Bagian 1: Dokumen Lengkap & Flowchart Modul */}
        {showFlowchart && activeFlow && (
          <div className="myerp-docs-fade space-y-10">
            {/* Kartu dokumen lengkap */}
            <section className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_4px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#005FB1]/[0.06] text-[#005FB1]">
                  <FileText className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {docsConfig.documentCaption}
                  </p>
                  <h2 className="mt-1 text-base font-extrabold leading-snug tracking-tight text-slate-900 sm:text-lg">
                    {flow.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {flow.subtitle}
                  </p>
                </div>
              </div>

              <a
                href={flow.downloadHref}
                download
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#005FB1] px-5 py-3 text-xs font-bold text-white shadow-[0_10px_24px_-8px_rgba(0,95,177,0.6)] transition-all duration-200 hover:bg-[#004c91]"
              >
                <Download className="h-4 w-4" />
                {flow.downloadLabel}
              </a>
            </section>

            {/* Flowchart per modul */}
            <section>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                {docsConfig.flowchartTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {docsConfig.flowchartDescription}
              </p>

              {/* Tab modul flowchart */}
              <div
                className="mt-5 flex gap-2 overflow-x-auto pb-3 [scrollbar-width:thin]"
                role="tablist"
                aria-label={flow.tablistLabel}
              >
                {flowModules.map((item) => {
                  const isActive = item.id === activeFlow.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFlowId(item.id)}
                      className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-[11px] font-semibold transition-colors ${
                        isActive
                          ? "border-[#005FB1] bg-[#005FB1] text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:border-[#005FB1]/40 hover:text-[#004c91]"
                      }`}
                    >
                      {item.tab}
                    </button>
                  );
                })}
              </div>

              {/* Panel diagram flowchart */}
              <div
                key={activeFlow.id}
                className="mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_4px_rgba(15,23,42,0.04)]"
              >
                <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
                  <div className="min-w-0">
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                      {flow.moduleBadge}
                    </span>
                    <h3 className="mt-2 text-base font-extrabold leading-snug tracking-tight text-slate-900 sm:text-lg">
                      {activeFlow.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      {activeFlow.subtitle}
                    </p>
                  </div>

                  <a
                    href={activeFlow.image}
                    download
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-[#005FB1]/40 hover:text-[#004c91]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {docsConfig.diagramDownloadLabel}
                  </a>
                </div>

                <div className="bg-slate-50/70 p-4 sm:p-6">
                  <button
                    type="button"
                    onClick={() => setZoomOpen(true)}
                    aria-label={docsConfig.zoomAriaLabel}
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    <Image
                      src={activeFlow.image}
                      alt={activeFlow.alt}
                      width={activeFlow.width}
                      height={activeFlow.height}
                      sizes="(min-width: 1180px) 1100px, 100vw"
                      className="h-auto w-full"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white opacity-90 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                      {docsConfig.zoomLabel}
                    </span>
                  </button>
                </div>
              </div>

              {/* Tahapan alur */}
              <div className="mt-8">
                <h3 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                  {docsConfig.stepsTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {docsConfig.stepsDescription}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {activeFlow.steps.map((step, index) => (
                    <div
                      key={`${activeFlow.id}-${step.tag}-${index}`}
                      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#005FB1]/40 hover:shadow-md"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white font-mono text-[11px] font-bold text-slate-600 transition-colors group-hover:border-[#005FB1]/40 group-hover:text-[#005FB1]">
                          {index + 1}
                        </span>
                        <span className="inline-flex max-w-[75%] items-center rounded-md bg-[#005FB1]/[0.06] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#005FB1]">
                          <span className="truncate">{step.tag}</span>
                        </span>
                      </div>
                      <h4 className="mt-3 text-sm font-bold leading-snug text-slate-900">
                        {step.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Bagian 2: Video Tutorial */}
        {showVideo && (
          <section className="myerp-docs-fade">
            <div className="mb-5">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                {videoConfig.title}
              </h2>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                {videoConfig.description}
              </p>
            </div>

            {videos.length > 0 ? (
              <>
                {/* Chip filter modul + jumlah video */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  {videoModules.length > 1 ? (
                    <div
                      className="flex min-w-0 gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]"
                      role="tablist"
                      aria-label={videoConfig.filterAriaLabel}
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeVideoModule === ALL_MODULES}
                        onClick={() => setActiveVideoModule(ALL_MODULES)}
                        className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1 text-[11px] font-semibold transition-colors ${
                          activeVideoModule === ALL_MODULES
                            ? "border-[#005FB1] bg-[#005FB1] text-white"
                            : "border-slate-200 bg-white text-slate-600 hover:border-[#005FB1]/40 hover:text-[#004c91]"
                        }`}
                      >
                        {videoConfig.allModulesLabel}
                        <span
                          className={`ml-1.5 ${
                            activeVideoModule === ALL_MODULES
                              ? "text-[#d8ecfd]"
                              : "text-slate-400"
                          }`}
                        >
                          {videos.length}
                        </span>
                      </button>

                      {videoModules.map((moduleName) => {
                        const isActive = activeVideoModule === moduleName;
                        return (
                          <button
                            key={moduleName}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveVideoModule(moduleName)}
                            className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1 text-[11px] font-semibold transition-colors ${
                              isActive
                                ? "border-[#005FB1] bg-[#005FB1] text-white"
                                : "border-slate-200 bg-white text-slate-600 hover:border-[#005FB1]/40 hover:text-[#004c91]"
                            }`}
                          >
                            {moduleName}
                            <span
                              className={`ml-1.5 ${
                                isActive ? "text-[#d8ecfd]" : "text-slate-400"
                              }`}
                            >
                              {countByModule(videos, moduleName)}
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
                  key={activeVideoModule}
                  className="myerp-docs-fade mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {filteredVideos.map((video) => (
                    <VideoCard
                      key={video.id}
                      video={video}
                      locale={locale}
                      playLabel={videoConfig.playLabel}
                      onPlay={(selected) => {
                        if (!selected.comingSoon) setPlaying(selected);
                      }}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <Video className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-slate-900">
                  {videoConfig.emptyTitle}
                </h3>
                <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500">
                  {videoConfig.emptyText}
                </p>
              </div>
            )}
          </section>
        )}
      </div>

      {/* Banner ajakan diskusi */}
      <CtaBanner
        locale={locale}
        title={videoConfig.ctaTitle}
        description={videoConfig.ctaText}
        primaryLabel={videoConfig.ctaButton}
        primaryHref={primaryCtaHref}
        showExtraActions={false}
      />

      {zoomOpen && activeFlow && (
        <DiagramLightbox
          module={activeFlow}
          closeLabel={flow.closeLabel}
          onClose={() => setZoomOpen(false)}
        />
      )}

      {playing && !playing.comingSoon && (
        <VideoModal
          video={playing}
          closeLabel={flow.closeLabel}
          onClose={() => setPlaying(null)}
        />
      )}
    </main>
  );
}