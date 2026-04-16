import { Navbar } from "@/components/organisms/navbar";
import { HeroSection } from "@/components/organisms/hero-section";
import { AboutUs } from "@/components/organisms/about-us";
import { DivisiKami } from "@/components/organisms/divisi-kami";
import { PortfolioShowcase } from "@/components/organisms/portfolio-showcase";
import { Testimonial } from "@/components/organisms/testimonial";
import { Footer } from "@/components/organisms/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-nexora-teal/30 overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutUs />
      <DivisiKami />
      <PortfolioShowcase />
      <Testimonial />
      <Footer />
    </main>
  );
}
