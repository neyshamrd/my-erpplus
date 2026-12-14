import type { Metadata } from "next";
import { siteConfig } from "@/lib/content-data";
import { ARTIKEL_DATA, ARTIKEL_CATEGORIES } from "@/lib/content/artikel";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import PanduanArtikelView from "@/components/panduan-artikel-view";

const articlesConfig = (
  siteConfig as typeof siteConfig & {
    articles?: {
      items?: typeof ARTIKEL_DATA;
      categories?: readonly (typeof ARTIKEL_CATEGORIES)[number][];
    };
  }
).articles;

export const metadata: Metadata = {
  title: "Guides & Articles — MyERP Plus",
  description:
    "Operational insights, business process integrity, inventory control, and integrated financial management with MyERP Plus.",
  alternates: {
    canonical: "/en/panduan",
    languages: {
      id: "/panduan",
      en: "/en/panduan",
    },
  },
};

export default function EnglishPanduanPage() {
  const items = articlesConfig?.items ?? ARTIKEL_DATA;
  const categories = articlesConfig?.categories ?? ARTIKEL_CATEGORIES;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/60">
      <Navbar />

      <main className="flex-1 py-4 sm:py-6">
        <PanduanArtikelView
          articles={items}
          categories={categories}
          heading="All Guides & Articles"
          searchPlaceholder="Search guides, articles, or operational topics..."
          baseDetailPath="/en/panduan"
          locale="en"
        />
      </main>

      <Footer />
    </div>
  );
}
