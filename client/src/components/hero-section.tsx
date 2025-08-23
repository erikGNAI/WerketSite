import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 80;
      const targetPosition = element.offsetTop - navHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-werket-yellow rounded-full"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-werket-yellow transform rotate-45"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-werket-yellow rounded-full"></div>
        <div className="absolute bottom-32 right-1/3 w-8 h-8 bg-werket-yellow transform rotate-45"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="scroll-reveal">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            <span className="block">Innovate</span>
            <span className="text-werket-yellow">Your Brand</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto font-light">
            Creative branding agency with in-house production. We werk with businesses ready to take it to the next level.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection("services")}
              className="bg-werket-yellow text-werket-gray px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all duration-200 hover-lift"
              data-testid="button-explore-services"
            >
              Explore Our Services
            </button>
            <button
              onClick={() => scrollToSection("work")}
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-werket-purple transition-all duration-200"
              data-testid="button-view-work"
            >
              View Our Work
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white" size={32} />
      </div>
    </section>
  );
}
