import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function PanduanNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/60">
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Artikel atau Panduan Tidak Ditemukan
        </h1>
        <p className="mt-2.5 max-w-md text-sm text-slate-600">
          Tautan artikel yang kamu buka mungkin sudah dipindahkan atau tidak tersedia.
        </p>
        <Link
          href="/panduan"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#005FB1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004c91]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Daftar Panduan &amp; Artikel
        </Link>
      </main>
      <Footer />
    </div>
  );
}