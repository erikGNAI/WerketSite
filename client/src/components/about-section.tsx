import { Lightbulb, Handshake, Eye, BookOpen } from "lucide-react";

const values = [
  { icon: Lightbulb, label: "Innovation" },
  { icon: Handshake, label: "Relationships" },
  { icon: Eye, label: "Aesthetic Media" },
  { icon: BookOpen, label: "Storytelling" }
];

export default function AboutSection() {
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
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="scroll-reveal">
            <img 
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Creative team collaboration" 
              className="rounded-2xl shadow-2xl"
              data-testid="about-image"
            />
          </div>
          <div className="scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Where Quality Visuals Meet <span className="text-gradient">Effective Branding</span>
            </h2>
            <p className="text-lg text-werket-gray mb-6 leading-relaxed">
              With an extensive track record spanning two decades, Werket Creative Agency has been at the forefront of content creation for renowned brands across the globe.
            </p>
            <p className="text-lg text-werket-gray mb-8 leading-relaxed">
              From Australia and Germany to the Netherlands, Mexico, Canada, and the United States, our expertise knows no boundaries. We pride ourselves in our ability to think outside the box, pushing the boundaries of conventional creativity.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <div 
                    key={index}
                    className="text-center p-4 bg-gray-50 rounded-xl"
                    data-testid={`value-${index}`}
                  >
                    <IconComponent className="text-werket-purple mx-auto mb-2" size={48} />
                    <h4 className="font-semibold text-werket-gray">{value.label}</h4>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => scrollToSection("contact")}
              className="bg-werket-yellow text-werket-gray px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all duration-200 hover-lift inline-block"
              data-testid="button-learn-more"
            >
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
