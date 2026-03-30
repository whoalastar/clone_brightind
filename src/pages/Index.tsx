import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ExecutiveSummary from "@/components/ExecutiveSummary";
import OpportunitySection from "@/components/OpportunitySection";
import DecisionGapSection from "@/components/DecisionGapSection";
import ApproachSection from "@/components/ApproachSection";
import ServicesSection from "@/components/ServicesSection";
import MethodologySection from "@/components/MethodologySection";
import DeliverablesSection from "@/components/DeliverablesSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ClientsSection from "@/components/ClientsSection";
import ClosingSection from "@/components/ClosingSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ExecutiveSummary />
      <OpportunitySection />
      <DecisionGapSection />
      <ApproachSection />
      <ServicesSection />
      <MethodologySection />
      <DeliverablesSection />
      <WhyChooseUsSection />
      <ClientsSection />
      <ClosingSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
