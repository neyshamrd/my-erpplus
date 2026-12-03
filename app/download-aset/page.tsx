import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DownloadAset } from "@/components/download-aset";
import { siteConfig } from "@/lib/content-data";

export const metadata: Metadata = {
  title: siteConfig.downloadAset.metaTitle,
  description: siteConfig.downloadAset.metaDescription,
};

export default function DownloadAsetPage() {
  return (
    <>
      <Navbar />
      <DownloadAset />
      <Footer />
    </>
  );
}