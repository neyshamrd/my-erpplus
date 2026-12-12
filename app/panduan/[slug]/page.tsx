import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import {
  ARTIKEL_DATA,
  getArtikelBySlug,
  getAdjacentArtikel,
} from "@/lib/content/artikel";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import ScrollReadingProgress from "@/components/scroll-reading-progress";
import CopyArticleLinkButton from "@/components/copy-article-link-button";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

function formatTanggalIndo(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(parsed);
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

  return {
    title: `${article.title} — MyERP Plus`,
    description: article.excerpt,
  };
}

async function ArticleDetailContent({
  params,
}: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = getArtikelBySlug(slug);

  if (!article) {
    notFound();
  }

  const { prev, next } = getAdjacentArtikel(article.slug);
  const relatedArticles = ARTIKEL_DATA.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 3);

  return (
    <article className="mx-auto w-full max-w-4xl px-5 sm:px-8 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/panduan"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Panduan &amp; Artikel
        </Link>

        <CopyArticleLinkButton path={`/panduan/${article.slug}`} />
      </div>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-lg bg-blue-600 px-3.5 py-1.5 font-semibold text-white">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {formatTanggalIndo(article.publishedAt)}
          </span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {article.readingTime}
          </span>
        </div>

        <h1 className="mt-5 text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          {article.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          {article.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-slate-200/80 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
              ME
            </span>
            <span className="text-sm font-medium text-slate-700">
              {article.author}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <img
          src={article.coverImage}
          alt={article.title}
          className="aspect-16/9 w-full object-cover"
        />
      </div>

      <section
        aria-label="Ringkasan poin utama"
        className="mt-10 rounded-2xl border border-blue-100 bg-blue-50/60 p-7 sm:p-9"
      >
        <h2 className="text-sm font-bold tracking-wide text-blue-950 uppercase">
          Ringkasan Poin Utama
        </h2>
        <ul className="mt-4 space-y-3.5">
          {article.keyTakeaways.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 space-y-10 rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs sm:p-9 lg:p-11">
        {article.sections.map((sec, sIdx) => (
          <section key={sIdx} className="space-y-4">
            {sec.heading && (
              <h2 className="pt-1 text-xl font-bold tracking-tight text-slate-900">
                {sec.heading}
              </h2>
            )}

            {sec.paragraphs.map((para, pIdx) => (
              <p
                key={pIdx}
                className="text-sm leading-7 text-slate-700 sm:text-base sm:leading-8"
              >
                {para}
              </p>
            ))}

            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="mt-4 space-y-4">
                {sec.bullets.map((b, bIdx) => (
                  <li
                    key={bIdx}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 p-5 sm:p-6"
                  >
                    {b.title && (
                      <h3 className="text-sm font-bold text-slate-900 sm:text-[15px]">
                        {b.title}
                      </h3>
                    )}
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {b.description}
                    </p>
                  </li>
                ))}
              </ul>
            )}

            {sec.callout && (
              <div className="mt-6 rounded-xl border-l-4 border-blue-600 bg-blue-50/40 p-5 sm:p-6">
                <p className="text-sm font-bold text-slate-900">
                  {sec.callout.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {sec.callout.content}
                </p>
              </div>
            )}
          </section>
        ))}

        <div className="mt-10 flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center">
          <div>
            <span className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Pilar Pendekatan MyERP Plus
            </span>
            <p className="mt-1 text-base font-bold text-slate-900">
              {article.relatedSolutionPillar}
            </p>
          </div>

          <Link
            href="/mengapa-myerpplus"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Pelajari Integritas Proses
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <nav
        aria-label="Navigasi artikel"
        className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/panduan/${prev.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-blue-300 hover:shadow-xs"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 group-hover:text-blue-600">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Artikel Sebelumnya
            </span>
            <span className="mt-2.5 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-blue-600">
              {prev.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`/panduan/${next.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all hover:border-blue-300 hover:shadow-xs sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 group-hover:text-blue-600 sm:justify-end">
              Artikel Berikutnya
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-2.5 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-blue-600">
              {next.title}
            </span>
          </Link>
        ) : (
          <div />
        )}
      </nav>

      <section aria-label="Artikel lainnya" className="mt-16">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-blue-600" aria-hidden="true" />
          <h2 className="text-lg font-bold text-slate-900">
            Artikel &amp; Panduan Lainnya
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-7 md:grid-cols-3">
          {relatedArticles.map((item) => (
            <Link
              key={item.id}
              href={`/panduan/${item.slug}`}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-blue-200 hover:shadow-xs"
            >
              <div>
                <img
                  src={item.coverImage}
                  alt={item.title}
                  className="aspect-16/9 w-full object-cover"
                />
                <div className="p-5">
                  <span className="text-[11px] font-semibold text-blue-600">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-blue-600">
                    {item.title}
                  </h3>
                </div>
              </div>
              <div className="border-t border-slate-100 px-5 py-3 text-[11px] text-slate-500">
                {item.readingTime}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}

export default function ArticleDetailPage({
  params,
}: ArticleDetailPageProps) {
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