import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import werketLogo from "@assets/Werket logo (150dpi)-01_1755914433796.png";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateActiveNav = () => {
      const sections = document.querySelectorAll('section[id]');
      let current = '';
      
      sections.forEach(section => {
        const sectionElement = section as HTMLElement;
        const sectionTop = sectionElement.offsetTop - 100;
        const sectionHeight = sectionElement.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute('id') || '';
        }
      });
      
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateActiveNav);
    return () => window.removeEventListener('scroll', updateActiveNav);
  }, []);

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
    setIsMenuOpen(false);
  };

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src={werketLogo} 
              alt="Werket Creative Logo" 
              className="h-6 sm:h-8 w-auto"
              data-testid="logo-werket"
            />
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-werket-gray hover:text-werket-purple transition-colors duration-200 font-medium ${
                    activeSection === link.id ? 'text-werket-purple' : ''
                  }`}
                  data-testid={`nav-link-${link.id}`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-werket-purple text-white px-4 sm:px-6 py-2 rounded-full hover:bg-werket-yellow hover:text-black transition-all duration-200 font-medium text-sm sm:text-base"
                data-testid="nav-contact-button"
              >
                Contact
              </button>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-werket-gray hover:text-werket-purple focus:outline-none"
              data-testid="mobile-menu-toggle"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <div className={`fixed top-0 right-0 h-full w-72 sm:w-80 bg-white shadow-2xl md:hidden transform transition-transform duration-300 ${
        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col p-4 sm:p-6">
          <div className="flex justify-between items-center mb-6 sm:mb-8">
            <img 
              src={werketLogo} 
              alt="Werket Creative Logo" 
              className="h-6 sm:h-8 w-auto"
            />
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="text-werket-gray hover:text-werket-purple"
              data-testid="mobile-menu-close"
            >
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col space-y-4 sm:space-y-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-werket-gray hover:text-werket-purple transition-colors duration-200 font-medium text-base sm:text-lg text-left"
                data-testid={`mobile-nav-link-${link.id}`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-werket-purple text-white px-6 py-3 rounded-full hover:bg-werket-yellow hover:text-black transition-all duration-200 font-medium text-center text-sm sm:text-base"
              data-testid="mobile-nav-contact-button"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
