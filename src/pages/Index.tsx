import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TodaysSpecial from "@/components/TodaysSpecial";
import TestimonialsSection from "@/components/TestimonialsSection";
import ChefSection from "@/components/ChefSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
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
      <FooterSection />
    </div>
  );
};

export default Index;
