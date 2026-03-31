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
  return (
    <div>
      <Navbar />
      <main>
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
      </main>
      <Footer />
    </div>
  );
};

export default Index;
