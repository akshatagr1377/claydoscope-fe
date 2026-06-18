import BackgroundAnimation from "./components/BackgroundAnimation";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhatIsThis from "./components/WhatIsThis";
import HowItWorks from "./components/HowItWorks";
import WhyPeopleLoveIt from "./components/WhyPeopleLoveIt";
import ProductShowcase from "./components/ProductShowcase";
import InstagramCTASection from "./components/InstagramCTASection";
import FinalCTA from "./components/FinalCTA";
import StickyMobileCTA from "./components/StickyMobileCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen">
      <BackgroundAnimation />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <WhatIsThis />
          <HowItWorks />
          <WhyPeopleLoveIt />
          <ProductShowcase />
          <InstagramCTASection />
          <FinalCTA />
        </main>
        <Footer />
        <StickyMobileCTA />
      </div>
    </div>
  );
}
