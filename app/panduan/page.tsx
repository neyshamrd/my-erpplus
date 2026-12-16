import type { Metadata } from "next";
import { siteConfig } from "@/lib/content-data";
import { buildPageMetadata } from "@/lib/seo";
import {
  ARTIKEL_DATA,
  ARTIKEL_CATEGORIES,
} from "@/lib/content/artikel";
import { Navbar }from "@/components/navbar";
import { Footer } from "@/components/footer";
import PanduanArtikelView from "@/components/panduan-artikel-view";

const articlesConfig = (
  siteConfig as typeof siteConfig & {
    articles?: {
      metaTitle?: string;
      metaDescription?: string;
      heading?: string;
      searchPlaceholder?: string;
      categories?: readonly (typeof ARTIKEL_CATEGORIES)[number][];
      items?: typeof ARTIKEL_DATA;
    };
  }
).articles;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/panduan",
    locale: "id",
    title: articlesConfig?.metaTitle ?? "Panduan & Artikel — MyERP Plus",
    description:
      articlesConfig?.metaDescription ??
      "Wawasan operasional bisnis, integritas proses, manajemen stok, dan keuangan terintegrasi bersama MyERP Plus.",
    absoluteTitle: true,
  });
}

export default function PanduanPage() {
  const items = articlesConfig?.items ?? ARTIKEL_DATA;
  const categories = articlesConfig?.categories ?? ARTIKEL_CATEGORIES;
  const heading = articlesConfig?.heading ?? "Seluruh Panduan & Artikel";
  const searchPlaceholder =
    articlesConfig?.searchPlaceholder ??
    "Cari panduan, artikel, atau topik operasional...";

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/60">
      <Navbar />

      <main className="flex-1 py-4 sm:py-6">
        <PanduanArtikelView
          articles={items}
          categories={categories}
          heading={heading}
          searchPlaceholder={searchPlaceholder}
          baseDetailPath="/panduan"
        />
      </main>

      <Footer />
    </div>
  );
}