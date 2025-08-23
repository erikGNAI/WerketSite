import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import StatsSection from "@/components/stats-section";
import ServicesSection from "@/components/services-section";
import WorkShowcase from "@/components/work-showcase";
import AboutSection from "@/components/about-section";
import ApproachSection from "@/components/approach-section";
import TestimonialsSection from "@/components/testimonials-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Scroll reveal animation
    const revealOnScroll = () => {
      const reveals = document.querySelectorAll('.scroll-reveal');
      
      reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
          reveal.classList.add('revealed');
        }
      });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    return () => window.removeEventListener('scroll', revealOnScroll);
  }, []);

  return (
    <div className="font-inter bg-white text-werket-gray">
      <Navigation />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <WorkShowcase />
      <AboutSection />
      <ApproachSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
