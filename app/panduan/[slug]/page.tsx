import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ARTIKEL_DATA, getArtikelBySlug } from "@/lib/content/artikel";
import { buildPageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import ScrollReadingProgress from "@/components/scroll-reading-progress";
import { ArticleDetailView } from "@/components/article-detail-view";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTIKEL_DATA.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArtikelBySlug(slug);

  if (!article) {
    return {
      title: "Artikel Tidak Ditemukan — MyERP Plus",
    };
  }

  return buildPageMetadata({
    path: `/panduan/${article.slug}`,
    locale: "id",
    title: `${article.title} — MyERP Plus`,
    description: article.excerpt,
    absoluteTitle: true,
    ogType: "article",
    image: article.coverImage,
    imageAlt: article.coverAlt || article.title,
  });
}

async function ArticleDetailContent({ params }: ArticleDetailPageProps) {
  const { slug } = await params;
  return (
    <ArticleDetailView slug={slug} locale="id" baseDetailPath="/panduan" />
  );
}

export default function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/60">
      <ScrollReadingProgress />
      <Navbar />

      <main className="flex-1 py-16 sm:py-20 lg:py-24">
        <Suspense
          fallback={
            <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
              <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200" />
              <div className="mt-6 h-12 w-3/4 animate-pulse rounded-xl bg-slate-200" />
              <div className="mt-6 aspect-16/9 w-full animate-pulse rounded-2xl bg-slate-200" />
            </div>
          }
        >
          <ArticleDetailContent params={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
