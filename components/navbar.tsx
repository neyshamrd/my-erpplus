"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MyErpLogo } from "./myerp-logo";
import { siteConfig } from "@/lib/content-data";
import * as Lucide from "lucide-react";
import { useDemoModal } from "./demo-modal";

// Helper warna agar class Tailwind tidak terhapus saat build
const getColorClasses = (colorName?: string) => {
  if (colorName?.startsWith("text-")) {
    return {
      bg: "bg-slate-50",
      text: colorName,
    };
  }

  switch (colorName) {
    case "emerald":
      return { bg: "bg-emerald-50", text: "text-emerald-600" };
    case "indigo":
      return { bg: "bg-indigo-50", text: "text-indigo-600" };
    case "amber":
      return { bg: "bg-amber-50", text: "text-amber-600" };
    case "cyan":
      return { bg: "bg-cyan-50", text: "text-cyan-600" };
    case "purple":
      return { bg: "bg-purple-50", text: "text-purple-600" };
    case "blue":
      return { bg: "bg-blue-50", text: "text-blue-600" };
    case "teal":
      return { bg: "bg-teal-50", text: "text-teal-600" };
    case "rose":
      return { bg: "bg-rose-50", text: "text-rose-600" };
    default:
      return { bg: "bg-slate-100", text: "text-slate-600" };
  }
};

// Render icon Lucide berdasarkan nama string
const Icon = ({ name, className }: { name: string; className?: string }) => {
  // @ts-ignore
  const Comp = (Lucide as any)[name];
  return Comp ? <Comp className={className} /> : <Lucide.Box className={className} />;
};

export function Navbar() {
  // -1 = semua tertutup, >=0 = dropdown desktop terbuka, -2 = menu mobile terbuka
  const [open, setOpen] = useState<number>(-1);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const { openDemo } = useDemoModal();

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

  // Logo SVG minimalis
  const BrandLogo = (
    <Link
      href="/"
      onClick={closeAll}
      className="flex items-center py-1 group shrink-0"
    >
      <MyErpLogo className="h-4.5 sm:h-5 w-auto transition-transform duration-150 group-hover:scale-[1.02]" />
    </Link>
  );

  // Navigasi desktop (tampil mulai md/lg)
  const desktopNav = (
    <nav
      aria-label="Main navigation"
      className="hidden h-full items-center gap-5 xl:gap-6 text-[13px] font-semibold text-slate-600 lg:flex"
    >
      {siteConfig.nav.mainNav.map((item, idx) => {
        const hasDropdown = Array.isArray(item.items) && item.items.length > 0;
        const isOpen = open === idx;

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
                className={`flex items-center gap-1 py-1.5 rounded-lg whitespace-nowrap transition-colors duration-150 ${
                  isOpen
                    ? "text-slate-900"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>{item.title}</span>
                <Lucide.ChevronDown
                  className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-slate-700" : ""
                  }`}
                />
              </Link>
            ) : (
              <Link
                href={item.href || "#"}
                className="flex items-center py-1.5 rounded-lg whitespace-nowrap text-slate-600 hover:text-slate-900 transition-colors duration-150"
              >
                {item.title}
              </Link>
            )}

            {hasDropdown && (
              <div
                className={`absolute left-0 top-full pt-1 z-35 transition-all duration-200 origin-top-left ${
                  isOpen
                    ? "opacity-100 scale-100 pointer-events-auto translate-y-0"
                    : "opacity-0 scale-95 pointer-events-none -translate-y-1.5"
                }`}
              >
                {/* Ukuran kotak dropdown */}
                <div
                  className={`bg-white/95 backdrop-blur-xl shadow-xl shadow-slate-900/10 rounded-2xl border border-slate-200/80 p-3 ${
                    item.sectionTitle
                      ? "w-[620px]"
                      : item.items!.length > 3
                      ? "w-[600px]"
                      : "w-[440px]"
                  }`}
                  role="menu"
                  aria-label={item.title}
                >
                  {item.sectionTitle && (
                    <div className="text-[10.5px] font-semibold tracking-wider text-slate-400 uppercase mb-2 px-2.5">
                      {item.sectionTitle}
                    </div>
                  )}

                  <div
                    className={`grid gap-0.5 ${
                      item.sectionTitle
                        ? "grid-flow-col grid-rows-6 grid-cols-2"
                        : item.items!.length > 3
                        ? "grid-cols-2"
                        : "grid-cols-1"
                    }`}
                  >
                    {item.items!.map((sub) => {
                      const colors = getColorClasses(sub.color);

                      return (
                        <Link
                          key={sub.title}
                          href={sub.href}
                          onClick={closeAll}
                          className={`group flex items-center gap-3 rounded-xl hover:bg-slate-50/90 transition-colors duration-150 ${
                            "description" in sub && sub.description ? "p-2.5" : "px-2.5 py-2"
                          }`}
                        >
                          {/* Kotak ikon minimalis */}
                          <div
                            className={`flex items-center justify-center shrink-0 h-8 w-8 rounded-lg ${colors.bg} ${colors.text} transition-transform duration-150 group-hover:scale-105`}
                          >
                            <Icon name={sub.iconName} className="h-4 w-4 stroke-[2]" />
                          </div>

                          {/* Judul dan deskripsi */}
                          <div className="flex flex-col min-w-0 flex-1">
                            <span className="text-[12.5px] font-semibold leading-snug text-slate-800 group-hover:text-blue-600 transition-colors">
                              {sub.title}
                            </span>
                            {"description" in sub && sub.description && (
                              <span className="mt-0.5 text-[11px] leading-snug text-slate-500">
                                {sub.description}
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
      className={`lg:hidden absolute left-0 right-0 top-full bg-[#faf8ff]/95 backdrop-blur-xl border-b border-slate-200/80 shadow-lg overflow-y-auto transition-all duration-200 ${
        isMobileOpen
          ? "opacity-100 visible max-h-[calc(100dvh-3.5rem)]"
          : "opacity-0 invisible max-h-0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        {siteConfig.nav.mainNav.map((item) => {
          const hasDropdown = Array.isArray(item.items) && item.items.length > 0;

          if (!hasDropdown) {
            return (
              <div key={item.title} className="py-2.5 border-b border-slate-100/80">
                <Link
                  href={item.href || "#"}
                  onClick={closeAll}
                  className="block text-sm font-medium text-slate-800 hover:text-blue-600 transition-colors"
                >
                  {item.title}
                </Link>
              </div>
            );
          }

          return (
            <div key={item.title} className="py-2.5 border-b border-slate-100/80 last:border-b-0">
              <Link
                href={item.href || "#"}
                onClick={closeAll}
                className="block text-[10.5px] font-semibold tracking-wider text-slate-400 uppercase mb-1.5 hover:text-blue-600 transition-colors"
              >
                {item.sectionTitle || item.title}
              </Link>
              <ul className="flex flex-col">
                {item.items!.map((sub) => (
                  <li key={sub.title}>
                    <Link
                      href={sub.href}
                      onClick={closeAll}
                      className="block py-1.5 pl-2 text-[13px] text-slate-700 hover:text-blue-600 transition-colors"
                    >
                      {sub.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-14 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-[#faf8ff]/90 backdrop-blur-md shadow-xs"
          : "border-b border-transparent bg-transparent backdrop-blur-[2px]"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {BrandLogo}

        {desktopNav}

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              closeAll();
              openDemo();
            }}
            className="cursor-pointer inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold whitespace-nowrap px-3.5 py-2 rounded-lg shadow-xs transition-colors duration-150"
          >
            <span>{siteConfig.nav.ctaButton.text}</span>
            <Lucide.ArrowRight className="h-3.5 w-3.5 stroke-[2.2]" />
          </button>

          <button
            type="button"
            className="cursor-pointer lg:hidden flex h-10 w-10 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 active:bg-slate-200 transition-colors"
            onClick={() => setOpen(isMobileOpen ? -1 : -2)}
            aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <Lucide.X className="h-5 w-5" /> : <Lucide.Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenu}
    </header>
  );
}