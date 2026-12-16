import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { ModulDetail } from "@/components/modul-detail";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { CtaBanner } from "@/components/cta-banner";
import { getSiteConfig } from "@/lib/content-data";
import { buildPageMetadata } from "@/lib/seo";

const detail = getSiteConfig("en").modulDetail.items.finansial;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/modul/finansial",
    locale: "en",
    title: `${detail.title} - MyERP Plus`,
    description: detail.description,
    absoluteTitle: true,
  });
}

export default function FinansialPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">
      {/* Navbar, tetap sama */}
      <Navbar />

      {/* Isi halaman modul */}
      <div className="flex-1">
        <ModulDetail slug="finansial" locale="en"/>
      </div>

      <CtaBanner locale="en" />

      {/* Footer, tetap sama */}
      <Footer />

      {/* Tombol WhatsApp dan back to top, tetap sama */}
      <FloatingWhatsApp />
    </div>
  );
}