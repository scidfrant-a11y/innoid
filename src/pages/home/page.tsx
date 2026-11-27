import Navbar from "@/pages/home/components/Navbar";
import Hero from "@/pages/home/components/Hero";
import ServiceGrid from "@/pages/home/components/ServiceGrid";
import ProcessSection from "@/pages/home/components/ProcessSection";
import DocumentSection from "@/pages/home/components/DocumentSection";
import FaqSection from "@/pages/home/components/FaqSection";
import Footer from "@/pages/home/components/Footer";

export default function Home() {
  return (
    <main className="min-w-[320px] bg-background-50 text-foreground-950">
      <Navbar />
      <Hero />
      <ServiceGrid />
      <ProcessSection />
      <DocumentSection />
      <FaqSection />
      <Footer />
    </main>
  );
}