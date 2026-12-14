export type Locale = "id" | "en";

export const DEFAULT_LOCALE: Locale = "id";
export const LOCALE_COOKIE = "myerp_locale";

export type LocalizedText = {
  id: string;
  en?: string;
};

/**
 * Picks the localized string for the active locale, falling back safely to `id`
 * whenever `en` is missing or empty.
 */
export function pickLocale(
  value: LocalizedText | string,
  locale: Locale
): string {
  if (typeof value === "string") return value;
  if (locale === "en" && value.en && value.en.trim().length > 0) {
    return value.en;
  }
  return value.id;
}

/**
 * Determines the locale from a URL pathname (`/en` or `/en/...` -> `"en"`, otherwise `"id"`).
 */
export function getLocaleFromPathname(pathname?: string | null): Locale {
  if (!pathname) return DEFAULT_LOCALE;
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return "en";
  }
  return DEFAULT_LOCALE;
}

/**
 * Strips the `/en` locale prefix from a pathname so root-relative routes can be compared or re-localized.
 */
export function stripLocalePrefix(pathname?: string | null): string {
  if (!pathname) return "/";
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (normalized === "/en" || normalized === "/en/") {
    return "/";
  }
  if (normalized.startsWith("/en/")) {
    return normalized.slice(3) || "/";
  }
  return normalized;
}

/**
 * Converts a route path to the target locale URL (`id` without prefix, `en` with `/en` prefix).
 */
export function localizePath(path: string, locale: Locale): string {
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("mailto:") ||
    path.startsWith("tel:") ||
    path.startsWith("#")
  ) {
    return path;
  }

  const base = stripLocalePrefix(path);
  if (locale === "en") {
    return base === "/" ? "/en" : `/en${base}`;
  }
  return base;
}
