import { ChevronDown, Play } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function HeroSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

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

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-werket-purple">
      {/* Video Background */}
      <div className="absolute inset-0">
        {!isVideoPlaying ? (
          <div className="relative w-full h-full">
            {/* Video Thumbnail/Poster */}
            <img 
              src="https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
              alt="Werket Creative Showreel"
              className="w-full h-full object-cover"
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-werket-purple/60"></div>
            
            {/* Play Button Overlay */}
            <motion.div 
              className="absolute inset-0 flex items-center justify-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.button
                onClick={handleVideoPlay}
                className="w-24 h-24 bg-werket-yellow rounded-full flex items-center justify-center text-black hover:bg-yellow-400 transition-all duration-300 group"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-play-showreel"
              >
                <Play size={32} className="ml-1 group-hover:scale-110 transition-transform duration-300" />
              </motion.button>
            </motion.div>
          </div>
        ) : (
          <video 
            className="w-full h-full object-cover"
            controls
            autoPlay
            playsInline
          >
            <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Geometric floating elements inspired by logo */}
        <motion.div 
          className="absolute top-20 left-10 w-8 h-8 bg-werket-yellow transform rotate-45"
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
        <motion.div 
          className="absolute top-40 right-20 w-12 h-4 bg-werket-purple transform skew-x-12"
          animate={{ 
            skewX: [12, -12, 12],
            y: [0, -10, 0]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-32 left-1/4 w-6 h-6 bg-werket-gray"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          animate={{ 
            rotate: [0, 120, 240, 360]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-20 w-16 h-2 bg-werket-yellow"
          animate={{ 
            scaleX: [1, 1.5, 1],
            opacity: [0.7, 1, 0.7]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      {/* Content Overlay */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <motion.h1 
              className="text-4xl sm:text-6xl md:text-8xl font-black text-white mb-6 leading-none relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <motion.span 
                className="block text-werket-yellow relative"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                WERKET
                {/* Mobile-optimized geometric shapes */}
                <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-4 h-4 sm:w-8 sm:h-8 bg-werket-purple transform rotate-45"></div>
                <div className="absolute top-1/2 -left-3 sm:-left-6 w-2 h-6 sm:w-4 sm:h-12 bg-werket-yellow transform -skew-x-12"></div>
              </motion.span>
              <motion.span 
                className="block relative"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                CREATIVE
                {/* Mobile-responsive geometric elements */}
                <div className="absolute top-0 right-0 w-3 h-3 sm:w-6 sm:h-6 bg-werket-gray transform rotate-12"></div>
                <div className="absolute -bottom-1 left-1/4 w-8 h-2 sm:w-12 sm:h-3 bg-werket-purple"></div>
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 sm:mb-12 max-w-2xl mx-auto font-light px-4 sm:px-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Where <span className="text-werket-yellow font-semibold">bold ideas</span> meet 
              <span className="text-werket-purple font-semibold"> flawless execution</span>
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4 sm:px-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <motion.button
                onClick={() => scrollToSection("work")}
                className="bg-werket-yellow text-black px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-yellow-400 transition-all duration-300 w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-see-our-work"
              >
                See Our Work
              </motion.button>
              <motion.button
                onClick={() => scrollToSection("contact")}
                className="border-2 border-white text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white hover:text-werket-purple transition-all duration-300 w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-start-project"
              >
                Start a Project
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Animated Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ 
          y: [0, 10, 0]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <ChevronDown className="text-werket-yellow" size={40} />
      </motion.div>
    </section>
  );
}
