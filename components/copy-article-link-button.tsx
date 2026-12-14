"use client";

import React, { useState } from "react";
import { Share2, Check } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n";

interface CopyArticleLinkButtonProps {
  path: string;
  locale?: Locale;
}

const UI_TEXT: Record<
  Locale,
  {
    copyLabel: string;
    copiedLabel: string;
  }
> = {
  id: {
    copyLabel: "Salin Tautan",
    copiedLabel: "Tautan Tersalin",
  },
  en: {
    copyLabel: "Copy Link",
    copiedLabel: "Link Copied",
  },
};

function resolveLocalizedPath(path: string, locale: Locale): string {
  if (!path) return localizePath("/", locale);
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return localizePath(path, locale);
}

export default function CopyArticleLinkButton({
  path,
  locale = "id",
}: CopyArticleLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  const t = UI_TEXT[locale];

  const handleCopy = async () => {
    if (typeof window === "undefined") return;
    const localized = resolveLocalizedPath(path, locale);
    const fullUrl =
      localized.startsWith("http://") || localized.startsWith("https://")
        ? localized
        : `${window.location.origin}${localized}`;

    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Abaikan jika clipboard tidak didukung
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          {t.copiedLabel}
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
          {t.copyLabel}
        </>
      )}
    </button>
  );
}