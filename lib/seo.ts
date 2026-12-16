import type { Metadata } from "next";
import { localizePath, stripLocalePrefix, type Locale } from "./i18n";

export const SITE_NAME = "MyERP Plus";
export const DEFAULT_OG_IMAGE = "/og/default.jpg";

export const OG_IMAGE_MAP: Record<string, string> = {
  "/": "/og/default.jpg",
  "/modul/aset": "/og/modul-aset.jpg",
  "/modul/finansial": "/og/modul-finansial.jpg",
  "/modul/inventaris": "/og/modul-inventaris.jpg",
  "/modul/manufaktur": "/og/modul-manufaktur.jpg",
  "/modul/pembelian": "/og/modul-pembelian.jpg",
  "/modul/penjualan": "/og/modul-penjualan.jpg",
  "/solusi/distribusi": "/og/solusi-distribusi.jpg",
  "/solusi/jasa": "/og/solusi-jasa.jpg",
  "/solusi/manufaktur": "/og/solusi-manufaktur.jpg",
  "/panduan": "/og/resource-artikel.jpg",
  "/dokumen": "/og/resource-dokumen.jpg",
  "/faq": "/og/resource-faq.jpg",
  "/hubungi-kami": "/og/resource-kontak.jpg",
  "/mengapa-myerpplus": "/og/resource-mengapa-myerpplus.jpg",
  "/pelanggan": "/og/resource-pelanggan.jpg",
  "/studi-kasus": "/og/resource-studi-kasus.jpg",
  "/tentang-myerpplus": "/og/resource-tentang.jpg",
};

export function resolveOgImage(path: string, customImage?: string): string {
  if (customImage && customImage.trim().length > 0) {
    return customImage;
  }

  const basePath = stripLocalePrefix(path);
  if (OG_IMAGE_MAP[basePath]) {
    return OG_IMAGE_MAP[basePath];
  }

  const prefixMatch = Object.keys(OG_IMAGE_MAP).find(
    (key) => key !== "/" && basePath.startsWith(`${key}/`)
  );
  if (prefixMatch) {
    return OG_IMAGE_MAP[prefixMatch];
  }

  return DEFAULT_OG_IMAGE;
}

export interface BuildPageMetadataOptions {
  path: string;
  locale?: Locale;
  title: string;
  description: string;
  absoluteTitle?: boolean;
  ogType?: "website" | "article";
  image?: string;
  imageAlt?: string;
}

export function buildPageMetadata({
  path,
  locale = "id",
  title,
  description,
  absoluteTitle = false,
  ogType = "website",
  image,
  imageAlt,
}: BuildPageMetadataOptions): Metadata {
  const basePath = stripLocalePrefix(path);
  const idPath = localizePath(basePath, "id");
  const enPath = localizePath(basePath, "en");
  const canonical = locale === "en" ? enPath : idPath;
  const ogImage = resolveOgImage(basePath, image);
  const ogLocale = locale === "en" ? "en_US" : "id_ID";
  const alternateLocale = locale === "en" ? ["id_ID"] : ["en_US"];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages: {
        id: idPath,
        en: enPath,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: ogLocale,
      alternateLocale,
      type: ogType,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: imageAlt || title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
