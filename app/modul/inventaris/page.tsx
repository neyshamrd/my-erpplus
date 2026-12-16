import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { ModulDetail } from "@/components/modul-detail";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { siteConfig } from "@/lib/content-data";
import { CtaBanner } from "@/components/cta-banner";
import { buildPageMetadata } from "@/lib/seo";

const detail = siteConfig.modulDetail.items.inventaris;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/modul/inventaris",
    locale: "id",
    title: `${detail.title} - MyERP Plus`,
    description: detail.description,
    absoluteTitle: true,
  });
}

export default function InventarisPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">
      <Navbar />
      <div className="flex-1">
        <ModulDetail slug="inventaris" locale="id" />
      </div>
      <CtaBanner/>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
