import { MengapaMyerpPlusPage } from "@/components/mengapa-myerp-plus";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Mengapa MyERP Plus",
  description:
    "Alasan perusahaan memilih MyERP Plus: akses real-time berbasis cloud, antarmuka ramah pengguna, dan kustomisasi sesuai kebutuhan.",
};

export default function Page() {
  return (
    <>
    <Navbar />
    <MengapaMyerpPlusPage locale="id" />
    <Footer />
    </>
  );
}