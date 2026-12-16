import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { KontakSection } from "@/components/kontak-section";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { getSiteConfig } from "@/lib/content-data";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const enKontak = getSiteConfig("en").kontak;
  return buildPageMetadata({
    path: "/hubungi-kami",
    locale: "en",
    title: "Contact Us & Visit Our Office",
    description: enKontak.subtitle,
    absoluteTitle: true,
  });
}

export default function KontakPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">
      <Navbar />

      <main className="flex-1">
        <KontakSection locale="en" />
      </main>

      <Footer />

      <FloatingWhatsApp />
    </div>
  );
}
