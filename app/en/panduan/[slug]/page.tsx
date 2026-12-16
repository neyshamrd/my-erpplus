import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  ARTIKEL_DATA,
  getArtikelBySlug,
  getLocalizedArticle,
} from "@/lib/content/artikel";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import ScrollReadingProgress from "@/components/scroll-reading-progress";
import { ArticleDetailView } from "@/components/article-detail-view";
import { buildPageMetadata } from "@/lib/seo";

interface EnglishArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTIKEL_DATA.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: EnglishArticleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArtikelBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found — MyERP Plus",
    };
  }

  const loc = getLocalizedArticle(article, "en");

  return buildPageMetadata({
    path: `/panduan/${article.slug}`,
    locale: "en",
    title: `${loc.title} — MyERP Plus`,
    description: loc.excerpt,
    absoluteTitle: true,
    ogType: "article",
    image: article.coverImage,
    imageAlt: loc.coverAlt || loc.title,
  });
}

async function EnglishArticleDetailContent({
  params,
}: EnglishArticleDetailPageProps) {
  const { slug } = await params;
  return (
    <ArticleDetailView slug={slug} locale="en" baseDetailPath="/en/panduan" />
  );
}

export default function EnglishArticleDetailPage({
  params,
}: EnglishArticleDetailPageProps) {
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
          <EnglishArticleDetailContent params={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
