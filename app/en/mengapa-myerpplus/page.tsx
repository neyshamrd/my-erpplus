import type { Metadata } from "next";
import { MengapaMyerpPlusPage } from "@/components/mengapa-myerp-plus";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/mengapa-myerpplus",
    locale: "en",
    title: "Why MyERP Plus",
    description:
      "Why businesses choose MyERP Plus: real-time cloud access, user-friendly interface, and tailored customization.",
  });
}

export default function EnglishMengapaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">
      <Navbar />
      <div className="flex-1">
        <MengapaMyerpPlusPage locale="en"/>
      </div>
      <Footer />
    </div>
  );
}
