import { TentangPerusahaanPage } from "@/components/tentang-myerpplus";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Tentang MyERP Plus",
    description: 
     "Kenali MyERP Plus: visi, misi, keunggulan, cakupan modul, dan tim di balik sistem ERP terintegrasi untuk bisnis Anda.",
}

export default function Page() {
    return (
        <>
            <Navbar />
            <TentangPerusahaanPage />
            <Footer />
        </>
    )
}