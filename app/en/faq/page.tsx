import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FaqPage } from "@/components/faq";
import { getSiteConfig } from "@/lib/content-data";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { buildPageMetadata } from "@/lib/seo";

const enFaq = getSiteConfig("en").faq;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/faq",
    locale: "en",
    title: enFaq.metaTitle,
    description: enFaq.metaDescription,
  });
}

// Data terstruktur FAQ agar pertanyaan dapat tampil sebagai rich result di Google
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: enFaq.items.map((item) => ({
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
        <FaqPage locale="en" />
      </div>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}