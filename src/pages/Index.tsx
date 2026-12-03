import CustomCursor from "@/components/CustomCursor";
import ProgressBar from "@/components/ProgressBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CaseList from "@/components/CaseList";
import AlsoSection from "@/components/AlsoSection";
import MarqueeSection from "@/components/MarqueeSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <CustomCursor />
      <ProgressBar />
      <Navbar />
      <HeroSection />
      <MarqueeSection />
      <CaseList />
      <MarqueeSection variant="lines" />
      <AlsoSection />
      <ContactSection />
      <Footer />
    </>
  );
};

export default Index;
