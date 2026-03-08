import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TodaysSpecial from "@/components/TodaysSpecial";
import TestimonialsSection from "@/components/TestimonialsSection";
import ChefSection from "@/components/ChefSection";
import CTABanner from "@/components/CTABanner";
import FooterSection from "@/components/FooterSection";
import ScrollToTop from "@/components/ScrollToTop";

const Index = () => {
  return (
    <div className="min-h-screen bg-background scroll-smooth">
      <Navbar />
      <HeroSection />
      <div id="about">
        <AboutSection />
      </div>
      <TodaysSpecial />
      <TestimonialsSection />
      <div id="chefs">
        <ChefSection />
      </div>
      <CTABanner />
      <FooterSection />
      <ScrollToTop />
    </div>
  );
};

export default Index;
