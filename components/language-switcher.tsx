"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  getLocaleFromPathname,
  LOCALE_COOKIE,
  localizePath,
  type Locale,
} from "@/lib/i18n";

interface LanguageSwitcherProps {
  onSwitch?: () => void;
}

export function LanguageSwitcher({ onSwitch }: LanguageSwitcherProps) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const currentLocale = getLocaleFromPathname(pathname);

  const handleSelect = (nextLocale: Locale) => {
    if (nextLocale === currentLocale) {
      onSwitch?.();
      return;
    }

    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    onSwitch?.();
    router.push(localizePath(pathname, nextLocale));
  };

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-lg border border-slate-200/90 bg-slate-100/80 p-0.5 text-[11px] font-bold"
    >
      <button
        type="button"
        onClick={() => handleSelect("id")}
        aria-pressed={currentLocale === "id"}
        className={`cursor-pointer rounded-md px-2 py-1 transition-colors ${
          currentLocale === "id"
            ? "bg-white text-[#005FB1] shadow-xs"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => handleSelect("en")}
        aria-pressed={currentLocale === "en"}
        className={`cursor-pointer rounded-md px-2 py-1 transition-colors ${
          currentLocale === "en"
            ? "bg-white text-[#005FB1] shadow-xs"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        EN
      </button>
    </div>
  );
}
