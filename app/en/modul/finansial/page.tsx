import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { ModulDetail } from "@/components/modul-detail";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { CtaBanner } from "@/components/cta-banner";

export const metadata: Metadata = {
  title: "Finansial & Akuntansi - MyERP Plus",
  description:
    "General Ledger otomatis, laporan keuangan real-time, dan kepatuhan pajak Indonesia dalam satu modul MyERP Plus.",
};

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