import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { DemoModalProvider } from "@/components/demo-modal";
import { VideoModalProvider } from "@/components/video-modal";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HtmlLangSync } from "@/components/html-lang-sync";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

// Alamat dasar website untuk membuat link gambar pratinjau yang lengkap.
// Urutan: NEXT_PUBLIC_SITE_URL (jika diisi) -> alamat produksi Vercel -> localhost
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const siteTitle = "MyERP Plus - Kendali Operasional Bisnis di Satu Layar ERP";
const siteDescription =
  "Solusi ERP cloud untuk bisnis, manufaktur, dan distributor di Indonesia.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MyERP Plus - Kendali Operasional Bisnis di Satu Layar ERP",
    template: "%s - MyERP Plus",
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    siteName: "MyERP Plus",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og/default.jpg",
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og/default.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} font-sans h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <HtmlLangSync />
        <ScrollReveal />
        <DemoModalProvider>
          <VideoModalProvider>{children}</VideoModalProvider>
        </DemoModalProvider>
      </body>
    </html>
  );
}