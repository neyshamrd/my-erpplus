import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { SolusiDetail } from "@/components/solusi-detail";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { siteConfig } from "@/lib/content-data";
import { CtaBanner } from "@/components/cta-banner";

const detail = siteConfig.solusiDetail.items.distribusi;

export const metadata: Metadata = {
  // "absolute" mengabaikan template di layout.tsx, jadi judul tidak pernah dobel
  title: { absolute: `${detail.title} - MyERP Plus` },
  description: detail.description,
};

export default function SolusiDistribusiPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">
      <Navbar />

      <div className="flex-1">
        <SolusiDetail slug="distribusi" locale="en"/>
      </div>
      <CtaBanner locale="en"/>
      <Footer />

      <FloatingWhatsApp />
    </div>
  );
}
