"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Lucide from "lucide-react";
import { MyErpLogo } from "./myerp-logo";
import { useDemoModal } from "./demo-modal";
import { getSiteConfig } from "@/lib/content-data";
import { getLocaleFromPathname, localizePath, type Locale } from "@/lib/i18n";

type FooterProps = {
  // Dipanggil saat "Jadwalkan Live Demo" diklik (opsional, fallback ke useDemoModal)
  onOpenDemo?: () => void;
  locale?: Locale;
};

type SocialLink = {
  title: string;
  href: string;
  iconName: string;
};

type IconComponent = React.ComponentType<{ className?: string }>;

// Render ikon Lucide berdasarkan nama; jika nama tidak ada di versi lucide, pakai ikon globe
const SocialIcon = ({ name, className }: { name: string; className?: string }) => {
  const icons = Lucide as unknown as Record<string, IconComponent | undefined>;
  const Comp = icons[name] ?? Lucide.Globe;
  return <Comp className={className} />;
};

export function Footer({ onOpenDemo, locale: propLocale }: FooterProps) {
  const pathname = usePathname();
  const locale = propLocale ?? getLocaleFromPathname(pathname);
  const currentSiteConfig = getSiteConfig(locale);
  const { openDemo } = useDemoModal();
  const data = currentSiteConfig.footer;
  const socials = data.social as SocialLink[];

  // Label tautan pelanggan: "{count}" diganti jumlah profil yang ada di clients-profile.ts
  const profileCount = Object.keys(currentSiteConfig.clientProfiles.items).length;
  const customersLabel = data.customersLink.label.replace(
    "{count}",
    String(profileCount)
  );

  const handleOpenDemo = () => {
    if (onOpenDemo) {
      onOpenDemo();
      return;
    }
    openDemo();
  };

  return (
    <footer className="w-full overflow-x-clip bg-[#0B132B] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Kolom utama */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-12 pt-14 lg:grid-cols-12 lg:gap-x-8">
          {/* Kolom brand: logo, deskripsi, alamat, media sosial */}
          <div className="col-span-2 max-w-sm lg:col-span-4">
            <Link
              href={localizePath("/", locale)}
              className="inline-flex rounded-xl bg-white px-4 py-2.5"
              aria-label="MyERP Plus"
            >
              <MyErpLogo className="h-7 w-auto" />
            </Link>

            <p className="mt-5 text-[13px] leading-relaxed text-slate-300">
              {data.descBefore}{" "}
              <span className="font-bold text-white">{data.descBrand}</span>{" "}
              {data.descAfter}
            </p>

            <p className="mt-5 text-[13px] leading-snug text-slate-300">
              <Link
                href={localizePath("/kontak", locale)}
                className="transition-colors hover:text-white"
                title={locale === "en" ? "Visit Our Office" : "Kunjungi Kantor Kami"}
              >
                {data.address}
              </Link>
            </p>

            {/* Media sosial */}
            <div className="mt-5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                {data.socialTitle}
              </p>
              <ul className="mt-2.5 flex items-center gap-2">
                {socials.map((social) => (
                  <li key={social.title}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.title}
                      title={social.title}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:text-white"
                    >
                      <SocialIcon name={social.iconName} className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Kolom tautan: Modul ERP, Solusi Industri, Resource */}
          {data.columns.map((col) => {
            const isResourceCol = col.title.trim().toLowerCase().startsWith("resource");

            return (
              <div key={col.title} className="col-span-1 lg:col-span-2">
                <h3 className="mb-4 text-[13px] font-bold uppercase tracking-wide text-white">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.title}>
                      <Link
                        href={localizePath(link.href, locale)}
                        className="text-[13px] text-slate-300 transition-colors hover:text-white"
                      >
                        {link.title}
                      </Link>
                    </li>
                  ))}
                  {isResourceCol && (
                    <li>
                      <Link
                        href={localizePath(data.customersLink.href, locale)}
                        className="text-[13px] font-semibold text-[#4ea3ef] transition-colors hover:text-[#7cbcf5]"
                      >
                        {customersLabel}
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
            );
          })}

          {/* Kolom Perusahaan & Lisensi */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="mb-4 text-[13px] font-bold uppercase tracking-wide text-white">
              {data.companyTitle}
            </h3>
            <ul className="space-y-2.5">
              {data.companyLinks.map((link) => (
                <li key={link.title}>
                  <Link
                    href={localizePath(link.href, locale)}
                    className="text-[13px] text-slate-300 transition-colors hover:text-white"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={handleOpenDemo}
                  className="cursor-pointer text-left text-[13px] font-semibold text-[#4ea3ef] transition-colors hover:text-[#7cbcf5]"
                >
                  {data.demoText}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Baris bawah */}
        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{data.copyright}</p>
          <p>{data.security}</p>
        </div>
      </div>
    </footer>
  );
}