import { DokumenPage } from "@/components/dokumen-page";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";

export const metadata: Metadata = {
  title: "Dokumen",
  description: "Pelajari MyERP Plus Lebih mudah dalam satu halaman",
};

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">
      <Navbar />
      <div className="flex-1">
        <DokumenPage locale="en" />
      </div>
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}