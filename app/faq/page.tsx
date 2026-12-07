import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FaqPage } from "@/components/faq";
import { siteConfig } from "@/lib/content-data";

export const metadata: Metadata = {
  title: siteConfig.faq.metaTitle,
  description: siteConfig.faq.metaDescription,
};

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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <FaqPage />
      <Footer />
    </>
  );
}