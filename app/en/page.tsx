import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { TrustSection } from "@/components/trust-section";
import { WorkflowIntegritas } from "@/components/workflow-integritas";
import { ModulSection } from "@/components/modul";
import { IndustrySolutions } from "@/components/industry-solutions";
import { TestimoniSection } from "@/components/testimoni";
import { CtaBanner } from "@/components/cta-banner";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/",
    locale: "en",
    title: "MyERP Plus - Complete Business Operational Control in One ERP",
    description:
      "Cloud ERP solution for businesses, manufacturers, and distributors in Indonesia.",
    absoluteTitle: true,
  });
}


export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#005FB1]/15 selection:text-[#002d57] font-sans antialiased">

      {/* 2. Main Sticky Navigation Bar */}
      <Navbar />

      {/* 3. Hero Section (Split Screen: High-Converting Copy + Floating UI Mockups) */}
      <main className="flex-1">
        <HeroSection locale="en" />

        {/* 4. Trust Bar / Enterprise Social Proof Section */}
        <TrustSection locale="en" />

        {/* 5. Features Section (Fitur Lengkap MyERP Plus) */}
        <IndustrySolutions locale="en" />

        {/* 6. Solusi Berbagai Industri (Industry Solutions Section) */}
        <ModulSection locale="en" /> 
          {/* 7. Testimoni Klien Section */}
          <WorkflowIntegritas locale="en" />

        {/* 7. Pertanyaan yang Sering Diajukan (FAQ Section) */}
        <TestimoniSection locale="en" />

        {/* 8. Pre-Footer High-Converting CTA Banner */}
        <CtaBanner locale="en" />

        {/* 9. Dynamic Scroll-Triggered Full-Width Trust-Badge Banner */}
      </main>

      {/* 10. Comprehensive Footer with Multi-Column Nav, Offices, and Trust Badges */}
      <Footer locale="en" />

      {/* 11. Persistent Floating WhatsApp Conversion Trigger */}
      <FloatingWhatsApp locale="en" />
    </div>
  );
}