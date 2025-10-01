import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Zap, Camera, Video } from "lucide-react";
import qcdImage from "@assets/Screenshot 2025-10-01 at 15.52.55_1759304343590.png";
import loobcoImage from "@assets/Screenshot 2025-10-01 at 17.40.42_1759304503213.png";
import guardianNetImage from "@assets/Screenshot 2025-10-01 at 17.42.57_1759304620708.png";

const projects = [
  {
    image: qcdImage,
    title: "QCD Rebrand",
    category: "BRANDING",
    description: "Complete brand identity for dance academy",
    tags: ["Photos", "Videos", "Design", "Web"],
    color: "werket-purple"
  },
  {
    image: loobcoImage,
    title: "Loobco",
    category: "INTEGRATED",
    description: "RAW. REAL. READY. - Coconut Oil Personal Lubricant",
    tags: ["Product Photography", "Web Design", "Video", "Packaging"],
    color: "werket-purple"
  },
  {
    image: guardianNetImage,
    title: "GuardianNet",
    category: "BRANDING",
    description: "Childcare AI Safety and Compliance",
    tags: ["Branding", "Web Design"],
    color: "werket-purple"
  },
  {
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
    title: "Tech Startup Rebrand",
    category: "BRANDING",
    description: "Complete visual identity transformation",
    tags: ["Logo Design", "Brand Guidelines", "Digital Assets"],
    color: "werket-purple"
  },
  {
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
    title: "Product Photography",
    category: "PRODUCTION",
    description: "High-impact commercial imagery",
    tags: ["Product Shoots", "Lifestyle", "E-commerce"],
    color: "werket-yellow"
  },
  {
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
    title: "Hospitality Campaign",
    category: "INTEGRATED",
    description: "Multi-channel brand experience",
    tags: ["Campaign Strategy", "Content Creation", "Digital Marketing"],
    color: "werket-purple"
  },
  {
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
    title: "Brand Storytelling",
    category: "VIDEO",
    description: "Cinematic brand narratives",
    tags: ["Video Production", "Motion Graphics", "Sound Design"],
    color: "werket-yellow"
  },
  {
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
    title: "Restaurant Chain Identity",
    category: "BRANDING",
    description: "Cohesive brand ecosystem",
    tags: ["Visual Identity", "Packaging", "Interior Graphics"],
    color: "werket-purple"
  },
  {
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
    title: "Fashion Content Series",
    category: "PRODUCTION",
    description: "Editorial and commercial content",
    tags: ["Fashion Photography", "Social Content", "Art Direction"],
    color: "werket-yellow"
  }
];

const sellingPoints = [
  {
    icon: Zap,
    title: "LIGHTNING FAST",
    description: "From concept to delivery in record time"
  },
  {
    icon: Camera,
    title: "STUDIO READY",
    description: "In-house production capabilities"
  },
  {
    icon: Video,
    title: "FULL SPECTRUM",
    description: "Branding to video production"
  }
];

export default function WorkShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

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
    <section id="work" className="py-24 bg-white text-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl font-black mb-8 text-werket-purple">
            OUR <span className="text-werket-yellow bg-black px-4 py-2 relative inline-block">WERK</span>
          </h2>
          <p className="text-xl text-werket-gray max-w-3xl mx-auto">
            Bold visuals that don't just look good—they <span className="text-werket-purple font-semibold">perform</span>
          </p>
        </motion.div>

        {/* Selling Points Banner */}
        <motion.div 
          className="grid md:grid-cols-3 gap-8 mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {sellingPoints.map((point, index) => {
            const IconComponent = point.icon;
            return (
              <motion.div 
                key={index}
                className="text-center p-6 bg-werket-gray/10 rounded-2xl backdrop-blur-sm border border-werket-purple/20"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(128, 122, 255, 0.1)" }}
                transition={{ duration: 0.3 }}
              >
                <IconComponent className="text-werket-yellow mx-auto mb-4" size={48} />
                <h3 className="text-lg font-bold mb-2 text-werket-yellow">{point.title}</h3>
                <p className="text-werket-gray">{point.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Main Carousel */}
        <div 
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.7 }}
              >
                <img 
                  src={projects[currentIndex].image}
                  alt={projects[currentIndex].title}
                  className="w-full h-full object-cover object-top"
                />
                
                {/* Semi-transparent Overlay for Text Readability */}
                <div className="absolute inset-0 bg-black/40"></div>
                
                {/* Content Overlay */}
                <motion.div 
                  className="absolute bottom-0 left-0 right-0 p-8 md:p-12"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <div className="max-w-2xl">
                    <motion.span 
                      className={`inline-block px-4 py-2 rounded-full text-sm font-bold mb-4 bg-${projects[currentIndex].color} text-${projects[currentIndex].color === 'werket-yellow' ? 'black' : 'white'} border border-${projects[currentIndex].color}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.5 }}
                    >
                      {projects[currentIndex].category}
                    </motion.span>
                    
                    <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                      {projects[currentIndex].title}
                    </h3>
                    
                    <p className="text-xl text-white/90 mb-6">
                      {projects[currentIndex].description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {projects[currentIndex].tags.map((tag, tagIndex) => (
                        <span 
                          key={tagIndex}
                          className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-werket-purple/50 transition-all duration-300"
            data-testid="carousel-prev"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-werket-purple/50 transition-all duration-300"
            data-testid="carousel-next"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-3">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-werket-yellow scale-125' 
                  : 'bg-gray-600 hover:bg-gray-400'
              }`}
              data-testid={`carousel-dot-${index}`}
            />
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-werket-purple">
            Ready to create something <span className="text-werket-yellow bg-black px-2 py-1 relative inline-block">extraordinary</span>?
          </h3>
          <motion.button
            onClick={() => scrollToSection("contact")}
            className="bg-werket-purple text-white px-12 py-4 rounded-full font-bold text-lg hover:bg-werket-yellow hover:text-black transition-all duration-300 shadow-2xl"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 25px 50px rgba(128, 122, 255, 0.4)" 
            }}
            whileTap={{ scale: 0.95 }}
            data-testid="button-start-project"
          >
            Let's Talk
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
