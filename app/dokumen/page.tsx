import { DokumenPage } from "@/components/dokumen-page";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dokumen",
  description: "Pelajari MyERP Plus Lebih mudah dalam satu halaman"
}

export default function Page() {
  return (
    <>
        <Navbar />
        <DokumenPage />
        <Footer />
    </>
  );
}