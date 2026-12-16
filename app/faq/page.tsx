import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FaqPage } from "@/components/faq";
import { siteConfig } from "@/lib/content-data";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/faq",
    locale: "id",
    title: siteConfig.faq.metaTitle,
    description: siteConfig.faq.metaDescription,
  });
}

// Data terstruktur FAQ agar pertanyaan dapat tampil sebagai rich result di Google
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: siteConfig.faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Faq() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <div className="flex-1">
        <FaqPage locale="id" />
      </div>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}