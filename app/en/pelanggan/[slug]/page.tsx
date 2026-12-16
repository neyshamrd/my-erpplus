import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfilKlienDetail } from "@/components/profil-klien-detail";
import { getSiteConfig } from "@/lib/content-data";
import { buildPageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

type PageProps = {
  params: Promise<{ slug: string }>;    // use slug
};

// Hanya field yang dipakai halaman ini (data aslinya punya field lain)
type ClientProfileSummary = {
  companyName: string;
  industry: string;
  headline?: string;
  aboutCompany?: string[];
};

const clientItems = getSiteConfig("en").clientProfiles.items as unknown as Record<
  string,
  ClientProfileSummary | undefined
>;

export function generateStaticParams() {
  return Object.keys(clientItems).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = clientItems[slug];

  if (!item) return {};

  return buildPageMetadata({
    path: `/pelanggan/${slug}`,
    locale: "en",
    title: `${item.companyName} (${item.industry}) - MyERP Plus`,
    description: item.aboutCompany?.[0] ?? item.headline ?? item.companyName,
    absoluteTitle: true,
  });
}

async function ProfilKlienContent({ params }: PageProps) {
  const { slug } = await params;

  if (!clientItems[slug]) notFound();

  return <ProfilKlienDetail slug={slug} locale="en"/>;
}

export default function ProfilKlienPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={<div className="min-h-[60vh] bg-[#f8fafc]" aria-hidden="true" />}
    >
      <Navbar />
      <ProfilKlienContent params={params} />
      <Footer />
    </Suspense>
  );
}