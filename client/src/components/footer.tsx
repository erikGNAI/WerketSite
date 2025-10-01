import { Instagram, Linkedin } from "lucide-react";
import werketLogo from "@assets/Werket logo (150dpi)-01_1755914433796.png";

export default function Footer() {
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
    <footer className="bg-werket-purple text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <img 
              src={werketLogo} 
              alt="Werket Creative Logo" 
              className="h-8 w-auto mb-6 filter brightness-0 invert"
              data-testid="footer-logo"
            />
            <p className="text-white/90 mb-6 max-w-md">
              Creative branding agency with in-house production. We innovate brands and produce bespoke visual media for businesses ready to take it to the next level.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-werket-yellow hover:text-black transition-colors"
                data-testid="footer-social-instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-werket-yellow hover:text-black transition-colors"
                data-testid="footer-social-linkedin"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-white/90">
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="hover:text-werket-yellow transition-colors text-left"
                  data-testid="footer-link-branding"
                >
                  Creative Branding
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="hover:text-werket-yellow transition-colors text-left"
                  data-testid="footer-link-production"
                >
                  Content Production
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="hover:text-werket-yellow transition-colors text-left"
                  data-testid="footer-link-campaigns"
                >
                  Integrated Campaigns
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="hover:text-werket-yellow transition-colors text-left"
                  data-testid="footer-link-photography"
                >
                  Photography
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="hover:text-werket-yellow transition-colors text-left"
                  data-testid="footer-link-video"
                >
                  Video Production
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-white/90">
              <li>
                <button 
                  onClick={() => scrollToSection("about")}
                  className="hover:text-werket-yellow transition-colors text-left"
                  data-testid="footer-link-about"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("work")}
                  className="hover:text-werket-yellow transition-colors text-left"
                  data-testid="footer-link-work"
                >
                  Our Work
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-werket-yellow transition-colors text-left"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-white/90">
            &copy; 2024 Werket Creative Agency. All rights reserved. Based in Melbourne, Australia.
          </p>
        </div>
      </div>
    </footer>
  );
}
