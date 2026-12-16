import { TentangPerusahaanPage } from "@/components/tentang-myerpplus";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Metadata } from "next";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/tentang-myerpplus",
    locale: "id",
    title: "Tentang MyERP Plus",
    description:
      "Kenali MyERP Plus: visi, misi, keunggulan, cakupan modul, dan tim di balik sistem ERP terintegrasi untuk bisnis Anda.",
  });
}

export default function Page() {
    return (
        <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">
            <Navbar />
            <div className="flex-1">
                <TentangPerusahaanPage locale="id"/>
            </div>
            <FloatingWhatsApp />
            <Footer />
        </div>
    )
}