import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { IngredientsSection } from "@/components/IngredientsSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { DosageSection } from "@/components/DosageSection";
import { ProductInfoSection } from "@/components/ProductInfoSection";
import { CTASection } from "@/components/CTASection";
import { FloatingButtons } from "@/components/FloatingButtons";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Nidra by Ayurnnath – Natural Stress Relief & Sleep Support" },
      { name: "description", content: "Nidra is a pure herbal nutraceutical by Ayurnnath for stress relief, better sleep and mental calmness. Ashwagandha, Brahmi, Tagara & more. MRP Rs.1299/- | Offer Rate Rs.900/-." },
      { property: "og:title", content: "Nidra by Ayurnnath – Sleep Better Naturally" },
      { property: "og:description", content: "Pure herbal stress relief & sleep support. GMP & ISO certified. Order now on WhatsApp." },
      { property: "og:type", content: "product" },
      { property: "og:image", content: "https://res.cloudinary.com/dqxrvtyii/image/upload/v1776332651/IMG-20260409-WA0048.jpg_sz8swd.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Nidra by Ayurnnath – Natural Sleep Support" },
      { name: "twitter:description", content: "Ayurvedic stress relief & sleep support tablets. Offer Rate Rs.900/- (MRP Rs.1299/-) for 30 veg tablets." },
      { name: "twitter:image", content: "https://res.cloudinary.com/dqxrvtyii/image/upload/v1776332651/IMG-20260409-WA0048.jpg_sz8swd.jpg" },
    ],
  }),
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <BenefitsSection />
        <IngredientsSection />
        <CertificationsSection />
        <DosageSection />
        <ProductInfoSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingButtons />
      <MobileStickyBar />
    </>
  );
}
