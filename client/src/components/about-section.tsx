import { Lightbulb, Handshake, Eye, BookOpen, Globe, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import werketVideo from "@assets/Werket Productions_1759304902215.mov";

const values = [
  { icon: Lightbulb, label: "Innovation", description: "Cutting-edge creative solutions" },
  { icon: Handshake, label: "Relationships", description: "Built on trust and collaboration" },
  { icon: Eye, label: "Aesthetic Media", description: "Visuals that captivate and convert" },
  { icon: BookOpen, label: "Storytelling", description: "Narratives that resonate" }
];

const stats = [
  { number: "20+", label: "Years Experience", icon: Globe },
  { number: "200+", label: "Projects Delivered", icon: Zap },
  { number: "6", label: "Countries Served", icon: Globe },
  { number: "150+", label: "Happy Clients", icon: Handshake }
];

export default function AboutSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoElement.play().catch((error) => {
              console.log("Video autoplay prevented:", error);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(videoElement);

    return () => {
      observer.disconnect();
    };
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
  };

  return (
    <section id="about" className="py-24 bg-white text-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <motion.div 
          className="absolute top-20 left-20 w-32 h-8 bg-werket-yellow/20 transform rotate-12"
          animate={{
            rotate: [12, -12, 12],
            scaleY: [1, 1.5, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-20 w-24 h-24 bg-werket-purple/20 transform rotate-45"
          style={{ clipPath: 'polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)' }}
          animate={{
            rotate: [45, 225, 45],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-black mb-6 sm:mb-8 relative text-werket-purple">
            WHERE <span className="text-werket-yellow bg-black px-4 py-2 relative inline-block">
              QUALITY
              <div className="absolute -top-4 -right-8 w-12 h-4 bg-werket-purple transform skew-x-12"></div>
            </span><br />
            MEETS <span className="text-werket-purple relative">
              CREATIVITY
              <div className="absolute bottom-0 left-0 w-16 h-3 bg-werket-yellow"></div>
              <div className="absolute -top-2 right-1/4 w-6 h-6 bg-werket-gray transform rotate-45"></div>
            </span>
            <div className="absolute -left-8 top-1/2 w-4 h-20 bg-werket-yellow transform -skew-y-12 -translate-y-1/2"></div>
          </h2>
          <p className="text-lg sm:text-xl text-werket-gray max-w-3xl mx-auto px-4 sm:px-0">
            Two decades of creating <span className="text-werket-yellow bg-black px-2 py-1 font-semibold inline-block">unforgettable brand experiences</span> across the globe
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center mb-16 sm:mb-20 px-4 sm:px-0">
          {/* Image with Overlay */}
          <motion.div 
            className="relative group"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-3xl">
              <video 
                ref={videoRef}
                src={werketVideo}
                className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ objectPosition: '50% 50%', transform: 'scale(1.5) translateY(0)' }}
                data-testid="about-video"
                loop
                muted
                playsInline
              />
              
              {/* Floating Elements */}
              <motion.div 
                className="absolute top-6 right-6 w-16 h-16 bg-gray-600 backdrop-blur-sm rounded-full flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Zap className="text-werket-yellow" size={24} />
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.p 
              className="text-base sm:text-lg text-werket-gray mb-6 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              From Australia and Germany to the Netherlands, Mexico, Canada, and the United States, our expertise knows no boundaries. We pride ourselves in our ability to think outside the box, pushing the boundaries of conventional creativity.
            </motion.p>
            
            <motion.p 
              className="text-lg text-werket-gray mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <span className="text-werket-yellow bg-black px-2 py-1 font-semibold inline-block">Werket is more than just a creative agency</span> — it's a harmonious blend of innovative strategies and stunning visual content that elevates your brand to new heights.
            </motion.p>
            
            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-6 mb-12">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <motion.div 
                    key={index}
                    className="text-center p-6 bg-gray-50 backdrop-blur-sm rounded-2xl border border-werket-purple/20 hover:border-werket-yellow/40 transition-all duration-300"
                    data-testid={`value-${index}`}
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: "rgba(128, 122, 255, 0.1)"
                    }}
                  >
                    <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-3">
                      <IconComponent className="text-werket-yellow" size={36} />
                    </div>
                    <h4 className="font-bold text-werket-purple mb-1">{value.label}</h4>
                    <p className="text-sm text-werket-gray">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>

            <motion.button
              onClick={() => scrollToSection("contact")}
              className="bg-werket-purple text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-werket-yellow hover:text-black transition-all duration-300 w-full sm:w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="button-learn-more"
            >
              Work With Us
            </motion.button>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div 
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div 
                key={index}
                className="text-center p-6 bg-gray-800 backdrop-blur-sm rounded-2xl border border-werket-purple/20"
                whileHover={{ 
                  scale: 1.05,
                  borderColor: "rgba(255, 238, 0, 0.4)"
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <IconComponent className="text-werket-yellow mx-auto mb-4" size={32} />
                <div className="text-3xl font-black text-werket-yellow mb-2">{stat.number}</div>
                <p className="text-white font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
