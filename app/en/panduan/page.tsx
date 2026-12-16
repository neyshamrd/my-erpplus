import type { Metadata } from "next";
import { getSiteConfig, siteConfig } from "@/lib/content-data";
import { buildPageMetadata } from "@/lib/seo";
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

export async function generateMetadata(): Promise<Metadata> {
  const enArticles = getSiteConfig("en").articles;
  return buildPageMetadata({
    path: "/panduan",
    locale: "en",
    title: enArticles?.metaTitle ?? "Guides & Articles — MyERP Plus",
    description:
      enArticles?.metaDescription ??
      "Operational insights, business process integrity, inventory control, and integrated financial management with MyERP Plus.",
    absoluteTitle: true,
  });
}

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
