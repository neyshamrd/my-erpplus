"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as LucideIcons from "lucide-react";
import { ArrowRight, Box, ChevronDown, Menu, X } from "lucide-react";
import { MyErpLogo } from "./myerp-logo";
import { LanguageSwitcher } from "./language-switcher";
import { getSiteConfig } from "@/lib/content-data";
import {
  getLocaleFromPathname,
  localizePath,
  stripLocalePrefix,
  type Locale,
} from "@/lib/i18n";

/* -------------------------------------------------------------------------- */
/*  TIPE DATA NAVIGASI (mengikuti siteConfig.nav.mainNav)                      */
/* -------------------------------------------------------------------------- */

type NavSubItem = {
  title: string;
  href: string;
  description?: string;
  iconName?: string;
  color?: string;
  /** Opsional: item ikut menyala jika alamat halaman diawali teks ini (contoh "/studi-kasus/") */
  activePrefix?: string;
};

type NavMainItem = {
  title: string;
  href?: string;
  sectionTitle?: string;
  items?: NavSubItem[];
};

/* -------------------------------------------------------------------------- */
/*  PENGELOMPOKAN BAGIAN DI DALAM MENU                                         */
/* -------------------------------------------------------------------------- */

type GroupConfig = {
  label: string;
  /** Nama ikon Lucide untuk label di sidebar (tanpa warna) */
  iconName?: string;
  /** Alamat yang dicocokkan persis, ditampilkan sesuai urutan di sini */
  hrefs?: string[];
  /** Awalan alamat: semua item yang alamatnya diawali teks ini ikut masuk kelompok */
  prefixes?: string[];
};

const MENU_GROUPS_BY_LOCALE: Record<Locale, Record<string, GroupConfig[]>> = {
  id: {
    Resource: [
      {
        label: "Panduan & Literasi",
        iconName: "BookOpen",
        hrefs: ["/panduan", "/dokumen", "/faq"],
      },
      {
        label: "Pelanggan",
        iconName: "Users",
        hrefs: ["/pelanggan/"],
        prefixes: ["/studi-kasus/"],
      },
      {
        label: "Tentang MyERP Plus",
        iconName: "Building2",
        hrefs: ["/tentang-myerpplus", "/mengapa-myerpplus", "/hubungi-kami"],
      },
    ],
  },
  en: {
    Resources: [
      {
        label: "Guides & Literacy",
        iconName: "BookOpen",
        hrefs: ["/panduan", "/dokumen", "/faq"],
      },
      {
        label: "Customers",
        iconName: "Users",
        hrefs: ["/pelanggan/"],
        prefixes: ["/studi-kasus/"],
      },
      {
        label: "About MyERP Plus",
        iconName: "Building2",
        hrefs: ["/tentang-myerpplus", "/mengapa-myerpplus", "/hubungi-kami"],
      },
    ],
  },
};

const MENUS_WITH_HEADINGS_BY_LOCALE: Record<Locale, string[]> = {
  id: ["Resource"],
  en: ["Resources"],
};

/* -------------------------------------------------------------------------- */
/*  TEKS PENDAMPING DI BAGIAN BAWAH SIDEBAR (opsional per menu)                */
/* -------------------------------------------------------------------------- */

type MenuMeta = {
  caption?: string;
  footerLabel?: string;
  /** Ikon label sidebar untuk menu yang hanya punya satu bagian */
  iconName?: string;
};

const MENU_META_BY_LOCALE: Record<Locale, Record<string, MenuMeta>> = {
  id: {
    "Modul ERP": {
      caption:
        "Modul terintegrasi untuk keuangan, produksi, pembelian, penjualan, inventaris, dan aset tetap.",
      footerLabel: "Lihat semua modul",
      iconName: "LayoutGrid",
    },
    "Solusi Industri": {
      caption: "Solusi untuk industri manufaktur, distribusi, dan jasa.",
      footerLabel: "Lihat semua solusi",
      iconName: "Layers",
    },
    Resource: {
      caption:
        "Panduan, dokumen, pelanggan, studi kasus, serta informasi dan kontak MyERP Plus.",
      footerLabel: "Lihat semua resource",
    },
  },
  en: {
    "ERP Modules": {
      caption:
        "Integrated modules for finance, production, purchasing, sales, inventory, and fixed assets.",
      footerLabel: "View all modules",
      iconName: "LayoutGrid",
    },
    "Industry Solutions": {
      caption: "Solutions for manufacturing, distribution, and services.",
      footerLabel: "View all solutions",
      iconName: "Layers",
    },
    Resources: {
      caption:
        "Guides, docs, customers, case studies, and MyERP Plus info & contact.",
      footerLabel: "View all resources",
    },
  },
};

type MegaGroup = {
  id: string;
  label: string;
  iconName?: string;
  heading: string;
  items: NavSubItem[];
};

function buildGroups(item: NavMainItem, locale: Locale): MegaGroup[] {
  const items = item.items ?? [];
  const menuMeta = MENU_META_BY_LOCALE[locale];
  const menuGroups = MENU_GROUPS_BY_LOCALE[locale];

  const singleGroup: MegaGroup[] = [
    {
      id: "group-0",
      label: item.title,
      iconName: menuMeta[item.title]?.iconName,
      heading: item.sectionTitle || item.title,
      items,
    },
  ];

  const config = menuGroups[item.title];
  if (!config) return singleGroup;

  const used = new Set<string>();
  const groups: MegaGroup[] = [];

  config.forEach((group, index) => {
    const matched: NavSubItem[] = [];

    // 1. Alamat yang dicocokkan persis (setelah strip /en), sesuai urutan di konfigurasi
    group.hrefs?.forEach((href) => {
      const targetHref = stripLocalePrefix(href);
      const found = items.find(
        (sub) => stripLocalePrefix(sub.href) === targetHref
      );
      if (found && !used.has(found.href)) {
        matched.push(found);
        used.add(found.href);
      }
    });

    // 2. Alamat yang diawali salah satu `prefixes`, sesuai urutan di data
    if (group.prefixes && group.prefixes.length > 0) {
      items.forEach((sub) => {
        if (used.has(sub.href)) return;
        const subPath = stripLocalePrefix(sub.href);
        const isMatch = group.prefixes?.some((prefix) =>
          subPath.startsWith(stripLocalePrefix(prefix))
        );
        if (isMatch) {
          matched.push(sub);
          used.add(sub.href);
        }
      });
    }

    if (matched.length > 0) {
      groups.push({
        id: `group-${index}`,
        label: group.label,
        iconName: group.iconName,
        heading: group.label,
        items: matched,
      });
    }
  });

  // Item baru yang belum terdaftar di konfigurasi tetap tampil
  const rest = items.filter((sub) => !used.has(sub.href));
  if (rest.length > 0) {
    const otherLabel = locale === "en" ? "Other" : "Lainnya";
    groups.push({
      id: "group-other",
      label: otherLabel,
      heading: otherLabel,
      items: rest,
    });
  }

  return groups.length > 0 ? groups : singleGroup;
}

const normalizePath = (href?: string) => {
  if (!href) return "";
  const withoutHash = href.split("#")[0] ?? "";
  const clean = withoutHash.split("?")[0] ?? "";
  if (!clean) return "";
  const stripped = stripLocalePrefix(clean);
  return stripped === "/" ? "/" : stripped.replace(/\/+$/, "");
};

/* -------------------------------------------------------------------------- */
/*  IKON TANPA WARNA (monokrom)                                                */
/* -------------------------------------------------------------------------- */

const SHOW_SIDEBAR_ICONS = true;
const SHOW_ITEM_ICONS = true;

type IconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

const iconRegistry = LucideIcons as unknown as Record<
  string,
  IconComponent | undefined
>;

function NavIcon({ name, className }: { name?: string; className?: string }) {
  const Comp = name ? iconRegistry[name] : undefined;
  if (!Comp) return <Box className={className} aria-hidden="true" />;
  return <Comp className={className} aria-hidden="true" />;
}

/* -------------------------------------------------------------------------- */
/*  PANEL MEGA MENU (sidebar kategori + konten yang bisa digulir)              */
/* -------------------------------------------------------------------------- */

type MegaPanelProps = {
  item: NavMainItem;
  locale: Locale;
  visible: boolean;
  checkSubActive: (sub: NavSubItem) => boolean;
  onNavigate: () => void;
};

function MegaPanel({
  item,
  locale,
  visible,
  checkSubActive,
  onNavigate,
}: MegaPanelProps) {
  const groups = useMemo(() => buildGroups(item, locale), [item, locale]);
  const meta = MENU_META_BY_LOCALE[locale][item.title];
  const isMulti = groups.length > 1;
  const showHeadings = MENUS_WITH_HEADINGS_BY_LOCALE[locale].includes(
    item.title
  );

  const [activeId, setActiveId] = useState<string>(groups[0]?.id ?? "");
  const [spacer, setSpacer] = useState<number>(0);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const lockRef = useRef<boolean>(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isMulti) {
      setSpacer(0);
      return;
    }

    const compute = () => {
      const container = scrollRef.current;
      const lastGroup = groups[groups.length - 1];
      if (!container || !lastGroup) return;
      const lastSection = sectionRefs.current[lastGroup.id];
      if (!lastSection) return;
      const next = Math.max(
        0,
        container.clientHeight - lastSection.offsetHeight - 48
      );
      setSpacer((prev) => (prev === next ? prev : next));
    };

    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, [groups, isMulti]);

  useEffect(() => {
    if (visible) return;
    const timer = setTimeout(() => {
      scrollRef.current?.scrollTo({ top: 0 });
      setActiveId(groups[0]?.id ?? "");
    }, 220);
    return () => clearTimeout(timer);
  }, [visible, groups]);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleScroll = () => {
    if (!isMulti || lockRef.current || rafRef.current !== null) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const container = scrollRef.current;
      if (!container) return;

      let current = groups[0]?.id ?? "";
      const atBottom =
        container.scrollTop + container.clientHeight >=
        container.scrollHeight - 2;

      if (atBottom) {
        current = groups[groups.length - 1]?.id ?? current;
      } else {
        groups.forEach((group) => {
          const el = sectionRefs.current[group.id];
          if (el && el.offsetTop - 40 <= container.scrollTop) {
            current = group.id;
          }
        });
      }

      setActiveId((prev) => (prev === current ? prev : current));
    });
  };

  const scrollToGroup = (id: string) => {
    const container = scrollRef.current;
    const section = sectionRefs.current[id];
    if (!container || !section) return;

    setActiveId(id);

    lockRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      lockRef.current = false;
    }, 700);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    container.scrollTo({
      top: Math.max(0, section.offsetTop - 24),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const categoryAriaLabel =
    locale === "en" ? `Category ${item.title}` : `Kategori ${item.title}`;
  const defaultFooterLabel =
    locale === "en" ? `View all ${item.title}` : `Lihat semua ${item.title}`;

  return (
    <div
      aria-hidden={!visible}
      className={`absolute left-0 right-0 top-full z-10 border-b border-slate-300 bg-white shadow-lg shadow-slate-900/5 transition-all duration-200 ${
        visible
          ? "visible translate-y-0 opacity-100"
          : "pointer-events-none invisible -translate-y-1.5 opacity-0"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[292px_minmax(0,1fr)]">
          <aside
            aria-label={categoryAriaLabel}
            className="flex flex-col bg-slate-50 px-4 pb-5 pt-6"
          >
            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              {item.title}
            </p>

            <ul className="flex flex-col">
              {groups.map((group) => {
                const isActive = group.id === activeId;
                return (
                  <li key={group.id}>
                    <button
                      type="button"
                      onClick={() => scrollToGroup(group.id)}
                      aria-current={isActive ? "true" : undefined}
                      className={`group/label flex w-full cursor-pointer items-center gap-2.5 border-l-2 py-2.5 pl-3 pr-2 text-left text-[13px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/50 ${
                        isActive
                          ? "border-[#005FB1] font-bold text-slate-900"
                          : "border-transparent font-semibold text-slate-600 hover:border-slate-300 hover:text-slate-900"
                      }`}
                    >
                      {SHOW_SIDEBAR_ICONS && (
                        <NavIcon
                          name={group.iconName}
                          className={`h-4 w-4 shrink-0 stroke-[1.75] transition-colors ${
                            isActive
                              ? "text-slate-900"
                              : "text-slate-400 group-hover/label:text-slate-700"
                          }`}
                        />
                      )}
                      <span>{group.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto pt-6">
              <div className="border-t border-slate-300 pt-4">
                {meta?.caption && (
                  <p className="mb-2 px-1 text-[11px] leading-relaxed text-slate-500">
                    {meta.caption}
                  </p>
                )}
                <Link
                  href={localizePath(item.href || "#", locale)}
                  onClick={onNavigate}
                  className="group/link inline-flex items-center gap-1.5 px-1 text-xs font-bold text-slate-900 underline decoration-slate-400 underline-offset-4 transition-colors hover:text-[#005FB1] hover:decoration-[#005FB1]"
                >
                  <span>{meta?.footerLabel ?? defaultFooterLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#005FB1] transition-transform duration-150 group-hover/link:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </aside>

          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className={`myerp-mega-scroll relative overflow-y-auto px-6 pb-6 pt-6 xl:px-10 ${
              isMulti
                ? "h-[min(460px,calc(100dvh-5.5rem))]"
                : "max-h-[min(460px,calc(100dvh-5.5rem))]"
            }`}
          >
            {groups.map((group, groupIndex) => (
              <section
                key={group.id}
                ref={(el) => {
                  sectionRefs.current[group.id] = el;
                }}
                aria-label={showHeadings ? undefined : group.heading}
                aria-labelledby={
                  showHeadings ? `mega-${group.id}-heading` : undefined
                }
                className={
                  groupIndex < groups.length - 1
                    ? showHeadings
                      ? "mb-9"
                      : "mb-8"
                    : ""
                }
              >
                {showHeadings && (
                  <div className="mb-4 flex items-center gap-4">
                    <h3
                      id={`mega-${group.id}-heading`}
                      className="shrink-0 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500"
                    >
                      {group.heading}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-slate-300"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 gap-x-8 gap-y-5 lg:grid-cols-2 xl:grid-cols-3">
                  {group.items.map((sub) => {
                    const isSubActive = checkSubActive(sub);
                    return (
                      <Link
                        key={sub.href + sub.title}
                        href={localizePath(sub.href, locale)}
                        onClick={onNavigate}
                        aria-current={isSubActive ? "page" : undefined}
                        className="group flex items-start gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005FB1]/40"
                      >
                        {SHOW_ITEM_ICONS && (
                          <NavIcon
                            name={sub.iconName}
                            className={`mt-0.5 h-4 w-4 shrink-0 stroke-[1.75] transition-colors ${
                              isSubActive
                                ? "text-slate-900"
                                : "text-slate-400 group-hover:text-slate-900"
                            }`}
                          />
                        )}
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block text-[13px] font-bold leading-snug transition-colors ${
                              isSubActive
                                ? "text-[#005FB1]"
                                : "text-slate-900 group-hover:text-[#005FB1]"
                            }`}
                          >
                            {sub.title}
                          </span>
                          {sub.description && (
                            <span
                              className={`mt-1 block text-[12.5px] leading-relaxed ${
                                isSubActive ? "text-[#004c91]/80" : "text-slate-600"
                              }`}
                            >
                              {sub.description}
                            </span>
                          )}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}

            {isMulti && spacer > 0 && (
              <div aria-hidden="true" style={{ height: spacer }} />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none sticky bottom-0 -mb-6 h-8 bg-gradient-to-t from-white to-transparent"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  NAVBAR                                                                      */
/* -------------------------------------------------------------------------- */

export function Navbar() {
  const rawPathname = usePathname();
  const locale = getLocaleFromPathname(rawPathname);
  const config = getSiteConfig(locale);
  const mainNav = useMemo(
    () => config.nav.mainNav as unknown as NavMainItem[],
    [config]
  );
  const pathname = normalizePath(rawPathname);

  // -1 = semua tertutup, >=0 = mega menu desktop terbuka, -2 = menu mobile terbuka
  const [open, setOpen] = useState<number>(-1);
  const [panelIdx, setPanelIdx] = useState<number>(0);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tutup menu saat rute berubah
  useEffect(() => {
    setOpen(-1);
  }, [rawPathname]);

  useEffect(() => {
    if (open >= 0 && open < mainNav.length) {
      setPanelIdx(open);
    }
  }, [open, mainNav.length]);

  useEffect(() => {
    if (open === -1) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const closeAll = () => setOpen(-1);
  const closeDesktopOnly = () => setOpen((prev) => (prev >= 0 ? -1 : prev));
  const isMobileOpen = open === -2;
  const isDesktopOpen = open >= 0;

  const isRouteActive = (href?: string) => {
    if (!pathname || pathname === "/") return false;
    const target = normalizePath(href);
    if (!target || target === "/") return false;
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  const isSubItemActive = (sub: NavSubItem) => {
    if (isRouteActive(sub.href)) return true;
    if (!sub.activePrefix || !pathname || pathname === "/") return false;
    const prefix = normalizePath(sub.activePrefix);
    if (!prefix || prefix === "/") return false;
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  };

  const safePanelIdx =
    mainNav.length === 0
      ? 0
      : Math.min(Math.max(0, open >= 0 ? open : panelIdx), mainNav.length - 1);
  const panelItem = mainNav[safePanelIdx];
  const hasPanel = Boolean(
    panelItem && panelItem.items && panelItem.items.length > 0
  );

  const ctaHref = localizePath(config.nav.ctaButton.href || "/demo", locale);

  const BrandLogo = (
    <Link
      href={localizePath("/", locale)}
      onClick={closeAll}
      onMouseEnter={closeDesktopOnly}
      className="group flex shrink-0 items-center py-1"
    >
      <MyErpLogo className="h-4.5 w-auto transition-transform duration-150 group-hover:scale-[1.02] sm:h-5" />
    </Link>
  );

  const desktopNav = (
    <nav
      aria-label="Main navigation"
      className="hidden h-full items-center gap-5 text-[13px] font-bold text-slate-700 lg:absolute lg:left-1/2 lg:top-0 lg:flex lg:-translate-x-1/2 xl:gap-6"
    >
      {mainNav.map((item, idx) => {
        const subItems = item.items ?? [];
        const hasDropdown = subItems.length > 0;
        const isOpen = open === idx;
        const hasActiveChild =
          hasDropdown && subItems.some((sub) => isSubItemActive(sub));
        const isItemActive = isRouteActive(item.href) || hasActiveChild;

        return (
          <div
            key={item.title}
            className="relative flex h-full items-center"
            onMouseEnter={() => setOpen(hasDropdown ? idx : -1)}
            onFocus={() => setOpen(hasDropdown ? idx : -1)}
          >
            {hasDropdown ? (
              <Link
                href={localizePath(item.href || "#", locale)}
                onClick={closeAll}
                aria-haspopup="true"
                aria-expanded={isOpen}
                aria-current={isRouteActive(item.href) ? "page" : undefined}
                className={`flex h-full items-center gap-1 whitespace-nowrap px-0.5 transition-colors duration-150 ${
                  isItemActive
                    ? "font-extrabold text-[#005FB1]"
                    : isOpen
                    ? "text-[#005FB1]"
                    : "text-slate-700 hover:text-[#005FB1]"
                }`}
              >
                <span>{item.title}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isItemActive || isOpen ? "text-[#005FB1]" : "text-slate-400"
                  } ${isOpen ? "rotate-180" : ""}`}
                />
              </Link>
            ) : (
              <Link
                href={localizePath(item.href || "#", locale)}
                onClick={closeAll}
                aria-current={isItemActive ? "page" : undefined}
                className={`flex h-full items-center whitespace-nowrap px-0.5 transition-colors duration-150 ${
                  isItemActive
                    ? "font-extrabold text-[#005FB1]"
                    : "text-slate-700 hover:text-[#005FB1]"
                }`}
              >
                <span>{item.title}</span>
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );

  const mobileMenu = (
    <div
      className={`absolute left-0 right-0 top-full overflow-y-auto border-b border-slate-200/80 bg-[#faf8ff]/95 shadow-lg backdrop-blur-xl transition-all duration-200 lg:hidden ${
        isMobileOpen
          ? "visible max-h-[calc(100dvh-3.5rem)] opacity-100"
          : "invisible max-h-0 opacity-0"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        {mainNav.map((item) => {
          const subItems = item.items ?? [];
          const hasDropdown = subItems.length > 0;
          const isItemActive = isRouteActive(item.href);

          if (!hasDropdown) {
            return (
              <div
                key={item.title}
                className="border-b border-slate-100/80 py-2.5"
              >
                <Link
                  href={localizePath(item.href || "#", locale)}
                  onClick={closeAll}
                  aria-current={isItemActive ? "page" : undefined}
                  className={`block rounded-lg px-2 py-1 text-sm font-bold transition-colors ${
                    isItemActive
                      ? "font-extrabold text-[#005FB1]"
                      : "text-slate-800 hover:text-[#005FB1]"
                  }`}
                >
                  {item.title}
                </Link>
              </div>
            );
          }

          return (
            <div
              key={item.title}
              className="border-b border-slate-100/80 py-2.5 last:border-b-0"
            >
              <Link
                href={localizePath(item.href || "#", locale)}
                onClick={closeAll}
                className={`mb-1.5 block text-[10.5px] font-bold uppercase tracking-wider transition-colors ${
                  isItemActive
                    ? "text-[#005FB1]"
                    : "text-slate-400 hover:text-[#005FB1]"
                }`}
              >
                {item.sectionTitle || item.title}
              </Link>
              <ul className="flex flex-col gap-0.5">
                {subItems.map((sub) => {
                  const isSubActive = isSubItemActive(sub);
                  return (
                    <li key={sub.title}>
                      <Link
                        href={localizePath(sub.href, locale)}
                        onClick={closeAll}
                        aria-current={isSubActive ? "page" : undefined}
                        className={`block rounded-lg py-1.5 pl-2 pr-2 text-[13px] font-bold transition-colors ${
                          isSubActive
                            ? "font-extrabold text-[#005FB1]"
                            : "text-slate-700 hover:text-[#005FB1]"
                        }`}
                      >
                        {sub.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <header
      onMouseLeave={closeDesktopOnly}
      className={`fixed left-0 right-0 top-0 z-50 h-14 transition-all duration-300 ${
        isDesktopOpen
          ? "shadow-xs border-b border-slate-200/80 bg-white"
          : scrolled
          ? "shadow-xs border-b border-slate-200/80 bg-[#faf8ff]/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent backdrop-blur-[2px]"
      }`}
    >
      <style>{`
        .myerp-mega-scroll {
          scrollbar-width: thin;
          scrollbar-color: #cbd5e1 transparent;
        }
        .myerp-mega-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .myerp-mega-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .myerp-mega-scroll::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 9999px;
        }
        .myerp-mega-scroll::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {BrandLogo}

        {desktopNav}

        <div className="hidden lg:block">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 right-0 top-full h-screen bg-slate-900/10 backdrop-blur-[1px] transition-opacity duration-200 ${
              isDesktopOpen && hasPanel ? "opacity-100" : "opacity-0"
            }`}
          />
          {hasPanel && panelItem && (
            <MegaPanel
              key={safePanelIdx}
              item={panelItem}
              locale={locale}
              visible={isDesktopOpen}
              checkSubActive={isSubItemActive}
              onNavigate={closeAll}
            />
          )}
        </div>

        <div
          className="flex shrink-0 items-center gap-2.5"
          onMouseEnter={closeDesktopOnly}
        >
          <LanguageSwitcher onSwitch={closeAll} />

          <Link
            href={ctaHref}
            onClick={closeAll}
            className="shadow-xs inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#005FB1] px-3.5 py-2 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#004c91]"
          >
            <span>{config.nav.ctaButton.text}</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[2.3]" />
          </Link>

          <button
            type="button"
            className="flex h-10 min-h-[44px] w-10 min-w-[44px] cursor-pointer items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-[#005FB1]/[0.06] hover:text-[#005FB1] active:bg-[#005FB1]/10 lg:hidden"
            onClick={() => setOpen(isMobileOpen ? -1 : -2)}
            aria-label={
              isMobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenu}
    </header>
  );
}