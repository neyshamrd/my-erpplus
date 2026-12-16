import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { HargaKalkulator } from "@/components/harga-kalkulator";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { getSiteConfig } from "@/lib/content-data";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const enHarga = getSiteConfig("en").harga;
  return buildPageMetadata({
    path: "/harga",
    locale: "en",
    title: "Licensing & Pricing",
    description: enHarga.subtitle,
    absoluteTitle: true,
  });
}

export default function HargaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">
      <Navbar/>

      <main className="flex-1">
        <HargaKalkulator locale="en" />
      </main>

      <Footer locale="en" />

      <FloatingWhatsApp />
    </div>
  );
}