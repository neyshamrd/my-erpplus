import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PelangganList } from "@/components/pelanggan-list";
import { siteConfig } from "@/lib/content-data";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/pelanggan",
    locale: "id",
    title: siteConfig.pelangganList.metaTitle,
    description: siteConfig.pelangganList.metaDescription,
  });
}

export default function PelangganPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">
      <Navbar />
      <div className="flex-1">
        <PelangganList locale="id" />
      </div>
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}