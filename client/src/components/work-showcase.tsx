const projects = [
  {
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    title: "Brand Identity Design",
    description: "Complete brand overhaul for tech startup",
    alt: "Creative agency workspace"
  },
  {
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    title: "Commercial Photography",
    description: "Product photography for e-commerce brand",
    alt: "Professional photography setup"
  },
  {
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    title: "Marketing Campaign",
    description: "Integrated campaign for hospitality client",
    alt: "Brand design mockups"
  },
  {
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    title: "Video Production",
    description: "Corporate storytelling video series",
    alt: "Video production behind the scenes"
  },
  {
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    title: "Visual Identity",
    description: "Restaurant chain rebrand project",
    alt: "Brand guidelines development"
  },
  {
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    title: "Content Strategy",
    description: "Social media campaign for fashion brand",
    alt: "Photography equipment setup"
  }
];

export default function WorkShowcase() {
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
    <section id="work" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-gradient">Work</span>
          </h2>
          <p className="text-xl text-werket-gray max-w-3xl mx-auto">
            Showcasing bespoke brand identities, video production, photography, and marketing campaigns.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="scroll-reveal hover-lift group cursor-pointer"
              data-testid={`project-card-${index}`}
            >
              <img 
                src={project.image} 
                alt={project.alt}
                className="w-full h-64 object-cover rounded-2xl mb-4 group-hover:scale-105 transition-transform duration-300"
                data-testid={`project-image-${index}`}
              />
              <h3 className="text-xl font-semibold mb-2 text-werket-gray">{project.title}</h3>
              <p className="text-werket-gray">{project.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 scroll-reveal">
          <button
            onClick={() => scrollToSection("contact")}
            className="bg-werket-purple text-white px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all duration-200 hover-lift"
            data-testid="button-start-project"
          >
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
