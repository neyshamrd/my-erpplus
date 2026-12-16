import { DokumenPage } from "@/components/dokumen-page";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import type { Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/dokumen",
    locale: "id",
    title: "Dokumen",
    description: "Pelajari MyERP Plus Lebih mudah dalam satu halaman",
  });
}

type PageProps = {
  locale?: Locale;
};

export default function Page({ locale = "id" }: PageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">
      <Navbar />
      <div className="flex-1">
        <DokumenPage locale={locale} />
      </div>
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}