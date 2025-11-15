'use client';
// import { assets } from "@/assets/assets";
// import About from "./components/About";
// import Header from "./components/Header";
// import Navbar from "./components/Navbar";
// import ImageSlider from "./components/Slider";
// import Slider from "./components/Slider";
// import Classes from "./components/Classes";
// import Pricing from "./components/Pricing";
import WorkingHours from "./components/WorkingHours";
import PricingSection from "./components/PricingSection";
import TestimonialsSection from "./components/Testimonials";
import ProgramsSection from "./components/ProgramsSection";
// import AboutUsSection from "./components/AboutusSection";
import AboutUsSection2 from "./components/AboutusSection2";
import HeroSection from "./components/HeroSection";
// import CoachesSection from "./components/CoachesSection";
import NavbarSection from "./components/NavSection";
import Footer from "./components/FooterSection";



export default function Home() {

  return (
    <>
      <NavbarSection />
      <HeroSection />
      <AboutUsSection2 />
      <ProgramsSection />
      <PricingSection />
      <WorkingHours />
      <TestimonialsSection /> 
      <Footer />
    </>
  );
}
