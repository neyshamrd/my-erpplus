import React from "react";
import Image from "next/image";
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
  getLocalizedArticle,
} from "@/lib/content/artikel";
import { localizePath, type Locale } from "@/lib/i18n";
import CopyArticleLinkButton from "@/components/copy-article-link-button";

interface ArticleDetailViewProps {
  slug: string;
  locale?: Locale;
  baseDetailPath?: string;
}

function formatArticleDate(isoDate: string, locale: Locale): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

function toLocalizedHref(href: string, locale: Locale): string {
  if (!href) return localizePath("/", locale);
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  ) {
    return href;
  }
  return localizePath(href, locale);
}

export function ArticleDetailView({
  slug,
  locale = "id",
  baseDetailPath = "/panduan",
}: ArticleDetailViewProps) {
  const article = getArtikelBySlug(slug);

  if (!article) {
    notFound();
  }

  const isEn = locale === "en";
  const loc = getLocalizedArticle(article, locale);
  const localizedDetailBase = toLocalizedHref(baseDetailPath, locale);
  const { prev, next } = getAdjacentArtikel(article.slug);
  const prevLoc = prev ? getLocalizedArticle(prev, locale) : null;
  const nextLoc = next ? getLocalizedArticle(next, locale) : null;
  const relatedArticles = ARTIKEL_DATA.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 3);

  const ui = {
    backLabel: isEn ? "Back to Guides & Articles" : "Kembali ke Panduan & Artikel",
    keyTakeawaysAria: isEn ? "Key takeaways" : "Ringkasan poin utama",
    keyTakeawaysTitle: isEn ? "Key Takeaways" : "Ringkasan Poin Utama",
    pillarEyebrow: isEn
      ? "MyERP Plus Approach Pillar"
      : "Pilar Pendekatan MyERP Plus",
    pillarCta: isEn
      ? "Explore Process Integrity"
      : "Pelajari Integritas Proses",
    navAria: isEn ? "Article navigation" : "Navigasi artikel",
    prevLabel: isEn ? "Previous Article" : "Artikel Sebelumnya",
    nextLabel: isEn ? "Next Article" : "Artikel Berikutnya",
    moreAria: isEn ? "More articles" : "Artikel lainnya",
    moreTitle: isEn ? "More Articles & Guides" : "Artikel & Panduan Lainnya",
  };

  return (
    <article className="mx-auto w-full max-w-4xl px-5 sm:px-8 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href={localizedDetailBase}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-[#005FB1]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {ui.backLabel}
        </Link>

        <CopyArticleLinkButton
          locale={locale}
          path={`${localizedDetailBase}/${article.slug}`}
        />
      </div>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-lg bg-[#005FB1] px-3.5 py-1.5 font-semibold text-white">
            {loc.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {formatArticleDate(article.publishedAt, locale)}
          </span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {loc.readingTime}
          </span>
        </div>

        <h1 className="mt-5 text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          {loc.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          {loc.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-slate-200/80 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#005FB1]/10 text-xs font-bold text-[#005FB1]">
              ME
            </span>
            <span className="text-sm font-medium text-slate-700">
              {loc.author}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {loc.tags.map((tag) => (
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

      <div className="relative mt-8 aspect-16/9 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <Image
          src={article.coverImage}
          alt={loc.coverAlt || loc.title}
          fill
          priority
          sizes="(min-width: 1024px) 896px, 100vw"
          className="object-cover"
        />
      </div>

      <section
        aria-label={ui.keyTakeawaysAria}
        className="mt-10 rounded-2xl border border-[#005FB1]/15 bg-[#005FB1]/[0.06] p-7 sm:p-9"
      >
        <h2 className="text-sm font-bold tracking-wide text-[#002344] uppercase">
          {ui.keyTakeawaysTitle}
        </h2>
        <ul className="mt-4 space-y-3.5">
          {loc.keyTakeaways.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#005FB1]"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 space-y-10 rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs sm:p-9 lg:p-11">
        {loc.sections.map((sec, sIdx) => (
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
              <div className="mt-6 rounded-xl border-l-4 border-[#005FB1] bg-[#005FB1]/[0.04] p-5 sm:p-6">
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
              {ui.pillarEyebrow}
            </span>
            <p className="mt-1 text-base font-bold text-slate-900">
              {loc.relatedSolutionPillar}
            </p>
          </div>

          <Link
            href={localizePath("/mengapa-myerpplus", locale)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#005FB1] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#004c91]"
          >
            {ui.pillarCta}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <nav
        aria-label={ui.navAria}
        className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2"
      >
        {prev && prevLoc ? (
          <Link
            href={`${localizedDetailBase}/${prev.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-[#005FB1]/40 hover:shadow-xs"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 group-hover:text-[#005FB1]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {ui.prevLabel}
            </span>
            <span className="mt-2.5 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-[#005FB1]">
              {prevLoc.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {next && nextLoc ? (
          <Link
            href={`${localizedDetailBase}/${next.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all hover:border-[#005FB1]/40 hover:shadow-xs sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 group-hover:text-[#005FB1] sm:justify-end">
              {ui.nextLabel}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-2.5 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-[#005FB1]">
              {nextLoc.title}
            </span>
          </Link>
        ) : (
          <div />
        )}
      </nav>

      <section aria-label={ui.moreAria} className="mt-16">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[#005FB1]" aria-hidden="true" />
          <h2 className="text-lg font-bold text-slate-900">{ui.moreTitle}</h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-7 md:grid-cols-3">
          {relatedArticles.map((item) => {
            const itemLoc = getLocalizedArticle(item, locale);
            return (
              <Link
                key={item.id}
                href={`${localizedDetailBase}/${item.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-[#005FB1]/25 hover:shadow-xs"
              >
                <div>
                  <div className="relative aspect-16/9 w-full overflow-hidden">
                    <Image
                      src={item.coverImage}
                      alt={itemLoc.coverAlt || itemLoc.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-semibold text-[#005FB1]">
                      {itemLoc.categoryLabel}
                    </span>
                    <h3 className="mt-1.5 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-[#005FB1]">
                      {itemLoc.title}
                    </h3>
                  </div>
                </div>
                <div className="border-t border-slate-100 px-5 py-3 text-[11px] text-slate-500">
                  {itemLoc.readingTime}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </article>
  );
}