import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { SolusiDetail } from "@/components/solusi-detail";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { getSiteConfig } from "@/lib/content-data";
import { CtaBanner } from "@/components/cta-banner";
import { buildPageMetadata } from "@/lib/seo";

const detail = getSiteConfig("en").solusiDetail.items.manufaktur;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/solusi/manufaktur",
    locale: "en",
    title: `${detail.title} - MyERP Plus`,
    description: detail.description,
    absoluteTitle: true,
  });
}

export default function SolusiManufakturPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">
      <Navbar />

      <div className="flex-1">
        <SolusiDetail slug="manufaktur" locale="en" />
      </div>
      <CtaBanner locale="en"/>
      <Footer />

      <FloatingWhatsApp />
    </div>
  );
}