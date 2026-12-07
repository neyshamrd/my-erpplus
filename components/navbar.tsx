"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MyErpLogo } from "./myerp-logo";
import { siteConfig } from "@/lib/content-data";
import * as Lucide from "lucide-react";

// Helper warna icon saja agar class Tailwind tidak terhapus saat build
const getIconColorClass = (colorName?: string) => {
  if (!colorName) return "text-slate-500";
  if (colorName.startsWith("text-")) return colorName;

  switch (colorName) {
    case "emerald":
      return "text-emerald-600";
    case "indigo":
      return "text-indigo-600";
    case "amber":
      return "text-amber-600";
    case "cyan":
      return "text-cyan-600";
    case "purple":
      return "text-purple-600";
    case "blue":
      return "text-blue-600";
    case "teal":
      return "text-teal-600";
    case "rose":
      return "text-rose-600";
    default:
      return "text-slate-500";
  }
};

// Render icon Lucide berdasarkan nama string
const Icon = ({ name, className }: { name: string; className?: string }) => {
  // @ts-ignore
  const Comp = (Lucide as any)[name];
  return Comp ? (
    <Comp className={className} />
  ) : (
    <Lucide.Box className={className} />
  );
};

const normalizePath = (href?: string) => {
  if (!href) return "";
  const clean = href.split("#")[0].split("?")[0];
  if (!clean) return "";
  return clean === "/" ? "/" : clean.replace(/\/+$/, "");
};

export function Navbar() {
  const pathname = normalizePath(usePathname());

  // -1 = semua tertutup, >=0 = dropdown desktop terbuka, -2 = menu mobile terbuka
  const [open, setOpen] = useState<number>(-1);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeAll = () => setOpen(-1);
  const isMobileOpen = open === -2;

  // Jangan nyalakan indikator aktif pada landing page ("/")
  const isRouteActive = (href?: string) => {
    if (!pathname || pathname === "/") return false;
    const target = normalizePath(href);
    if (!target || target === "/") return false;
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  // Logo SVG minimalis
  const BrandLogo = (
    <Link
      href="/"
      onClick={closeAll}
      className="group flex shrink-0 items-center py-1"
    >
      <MyErpLogo className="h-4.5 w-auto transition-transform duration-150 group-hover:scale-[1.02] sm:h-5" />
    </Link>
  );

  // Navigasi desktop (tampil mulai lg)
  const desktopNav = (
    <nav
      aria-label="Main navigation"
      className="hidden h-full items-center gap-5 text-[13px] font-bold text-slate-700 lg:flex xl:gap-6"
    >
      {siteConfig.nav.mainNav.map((item, idx) => {
        const hasDropdown = Array.isArray(item.items) && item.items.length > 0;
        const isOpen = open === idx;
        const hasActiveChild =
          hasDropdown && item.items!.some((sub) => isRouteActive(sub.href));
        const isItemActive = isRouteActive(item.href) || hasActiveChild;
        const isTwoColumnDropdown =
          Boolean(item.sectionTitle) || (item.items?.length ?? 0) > 3;
        const useRowFirstGrid =
          !item.sectionTitle && (item.items?.length ?? 0) > 3;

        return (
          <div
            key={item.title}
            className="relative flex h-full items-center"
            onMouseEnter={() => hasDropdown && setOpen(idx)}
            onMouseLeave={() => hasDropdown && setOpen(-1)}
          >
            {hasDropdown ? (
              <Link
                href={item.href || "#"}
                onClick={closeAll}
                aria-current={isRouteActive(item.href) ? "page" : undefined}
                className={`flex h-full items-center gap-1 whitespace-nowrap px-0.5 transition-colors duration-150 ${
                  isItemActive
                    ? "font-extrabold text-blue-600"
                    : isOpen
                    ? "text-blue-600"
                    : "text-slate-700 hover:text-blue-600"
                }`}
              >
                <span>{item.title}</span>
                <Lucide.ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isItemActive || isOpen
                      ? "text-blue-600"
                      : "text-slate-400"
                  } ${isOpen ? "rotate-180" : ""}`}
                />
              </Link>
            ) : (
              <Link
                href={item.href || "#"}
                onClick={closeAll}
                aria-current={isItemActive ? "page" : undefined}
                className={`flex h-full items-center whitespace-nowrap px-0.5 transition-colors duration-150 ${
                  isItemActive
                    ? "font-extrabold text-blue-600"
                    : "text-slate-700 hover:text-blue-600"
                }`}
              >
                <span>{item.title}</span>
              </Link>
            )}

            {hasDropdown && (
              <div
                className={`z-35 absolute left-0 top-full origin-top-left pt-1 transition-all duration-200 ${
                  isOpen
                    ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                    : "pointer-events-none -translate-y-1.5 scale-95 opacity-0"
                }`}
              >
                {/* Ukuran kotak dropdown */}
                <div
                  className={`rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-xl shadow-slate-900/10 backdrop-blur-xl ${
                    item.sectionTitle
                      ? "w-[620px]"
                      : isTwoColumnDropdown
                      ? "w-[620px]"
                      : "w-[400px]"
                  }`}
                  role="menu"
                  aria-label={item.title}
                >
                  {item.sectionTitle && (
                    <div className="mb-2 px-2.5 text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                      {item.sectionTitle}
                    </div>
                  )}

                  <div
                    className={`grid gap-1 ${
                      item.sectionTitle
                        ? "grid-flow-col grid-cols-2 grid-rows-6"
                        : useRowFirstGrid
                        ? "grid-cols-2"
                        : "grid-cols-1"
                    }`}
                  >
                    {item.items!.map((sub) => {
                      const iconColor = getIconColorClass(sub.color);
                      const hasDescription =
                        "description" in sub && Boolean(sub.description);
                      const isSubActive = isRouteActive(sub.href);

                      return (
                        <Link
                          key={sub.title}
                          href={sub.href}
                          onClick={closeAll}
                          aria-current={isSubActive ? "page" : undefined}
                          className={`group flex gap-3.5 rounded-xl transition-colors duration-150 ${
                            isSubActive
                              ? "bg-blue-50/60"
                              : "hover:bg-blue-50/50"
                          } ${
                            hasDescription
                              ? "items-start px-3 py-2.5"
                              : "items-center px-3 py-2"
                          }`}
                        >
                          {/* Warna hanya pada icon, tanpa latar belakang */}
                          <Icon
                            name={sub.iconName}
                            className={`h-4 w-4 shrink-0 stroke-[2.1] transition-transform duration-150 group-hover:scale-105 ${
                              isSubActive ? "text-blue-600" : iconColor
                            } ${hasDescription ? "mt-0.5" : ""}`}
                          />

                          {/* Judul dan deskripsi */}
                          <div className="flex min-w-0 flex-1 flex-col">
                            <span
                              className={`text-[12.5px] font-bold leading-snug transition-colors ${
                                isSubActive
                                  ? "font-extrabold text-blue-600"
                                  : "text-slate-800 group-hover:text-blue-600"
                              }`}
                            >
                              {sub.title}
                            </span>
                            {hasDescription && (
                              <span
                                className={`mt-0.5 text-[11px] font-medium leading-relaxed ${
                                  isSubActive
                                    ? "text-blue-700/80"
                                    : "text-slate-500"
                                }`}
                              >
                                {sub.description as string}
                              </span>
                            )}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );

  // Menu mobile: panel dropdown di bawah navbar
  const mobileMenu = (
    <div
      className={`absolute left-0 right-0 top-full overflow-y-auto border-b border-slate-200/80 bg-[#faf8ff]/95 shadow-lg backdrop-blur-xl transition-all duration-200 lg:hidden ${
        isMobileOpen
          ? "visible max-h-[calc(100dvh-3.5rem)] opacity-100"
          : "invisible max-h-0 opacity-0"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        {siteConfig.nav.mainNav.map((item) => {
          const hasDropdown = Array.isArray(item.items) && item.items.length > 0;
          const isItemActive = isRouteActive(item.href);

          if (!hasDropdown) {
            return (
              <div
                key={item.title}
                className="border-b border-slate-100/80 py-2.5"
              >
                <Link
                  href={item.href || "#"}
                  onClick={closeAll}
                  aria-current={isItemActive ? "page" : undefined}
                  className={`block rounded-lg px-2 py-1 text-sm font-bold transition-colors ${
                    isItemActive
                      ? "font-extrabold text-blue-600"
                      : "text-slate-800 hover:text-blue-600"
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
                href={item.href || "#"}
                onClick={closeAll}
                className={`mb-1.5 block text-[10.5px] font-bold uppercase tracking-wider transition-colors ${
                  isItemActive
                    ? "text-blue-600"
                    : "text-slate-400 hover:text-blue-600"
                }`}
              >
                {item.sectionTitle || item.title}
              </Link>
              <ul className="flex flex-col gap-0.5">
                {item.items!.map((sub) => {
                  const isSubActive = isRouteActive(sub.href);
                  return (
                    <li key={sub.title}>
                      <Link
                        href={sub.href}
                        onClick={closeAll}
                        aria-current={isSubActive ? "page" : undefined}
                        className={`block rounded-lg py-1.5 pl-2 pr-2 text-[13px] font-bold transition-colors ${
                          isSubActive
                            ? "font-extrabold text-blue-600"
                            : "text-slate-700 hover:text-blue-600"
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
      className={`fixed left-0 right-0 top-0 z-50 h-14 transition-all duration-300 ${
        scrolled
          ? "shadow-xs border-b border-slate-200/80 bg-[#faf8ff]/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent backdrop-blur-[2px]"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {BrandLogo}

        {desktopNav}

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={siteConfig.trial.formUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeAll}
            className="shadow-xs inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-bold text-white transition-colors duration-150 hover:bg-blue-700"
          >
            <span>{siteConfig.nav.ctaButton.text}</span>
            <Lucide.ArrowRight className="h-3.5 w-3.5 stroke-[2.3]" />
          </a>

          <button
            type="button"
            className="flex h-10 min-h-[44px] w-10 min-w-[44px] cursor-pointer items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-blue-50/60 hover:text-blue-600 active:bg-blue-100 lg:hidden"
            onClick={() => setOpen(isMobileOpen ? -1 : -2)}
            aria-label={
              isMobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? (
              <Lucide.X className="h-5 w-5" />
            ) : (
              <Lucide.Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenu}
    </header>
  );
}