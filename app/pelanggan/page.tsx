import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PelangganList } from "@/components/pelanggan-list";
import { siteConfig } from "@/lib/content-data";

export const metadata: Metadata = {
  title: siteConfig.pelangganList.metaTitle,
  description: siteConfig.pelangganList.metaDescription,
};

export default function PelangganPage() {
  return (
    <>
      <Navbar />
      <PelangganList />
      <Footer />
    </>
  );
}