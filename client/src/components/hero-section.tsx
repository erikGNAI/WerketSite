import { ChevronDown, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useRef } from "react";
import showreelVideo from "@assets/Showreel V2_1758180594907.mp4";

export default function HeroSection() {
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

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
    <section id="home" className="relative min-h-screen overflow-hidden bg-white">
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
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex flex-col items-center"
          >
            {/* Title Above Video */}
            <motion.h1 
              className="text-4xl sm:text-6xl md:text-8xl font-black text-werket-purple mb-8 sm:mb-12 leading-none relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <motion.span 
                className="block relative"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                WERKET
                {/* Mobile-optimized geometric shapes */}
                <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-4 h-4 sm:w-8 sm:h-8 bg-werket-yellow transform rotate-45"></div>
                <div className="absolute top-1/2 -left-3 sm:-left-6 w-2 h-6 sm:w-4 sm:h-12 bg-werket-purple transform -skew-x-12"></div>
              </motion.span>
              <motion.span 
                className="block relative"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                CREATIVE
                {/* Mobile-responsive geometric elements */}
                <div className="absolute top-0 right-0 w-3 h-3 sm:w-6 sm:h-6 bg-werket-yellow transform rotate-12"></div>
                <div className="absolute -bottom-1 left-1/4 w-8 h-2 sm:w-12 sm:h-3 bg-werket-yellow"></div>
              </motion.span>
            </motion.h1>
            
            {/* Video Frame */}
            <motion.div
              className="w-full max-w-4xl mb-8 sm:mb-12"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-lg border-4 border-werket-purple shadow-2xl">
                <video 
                  ref={videoRef}
                  src={showreelVideo}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  playsInline
                  controls
                  data-testid="hero-showreel-video"
                />
                
                {/* Sound Toggle Button */}
                <motion.button
                  onClick={toggleMute}
                  className="absolute bottom-4 right-4 w-12 h-12 bg-werket-purple/90 hover:bg-werket-yellow hover:text-black text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 shadow-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  data-testid="video-sound-toggle"
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </motion.button>
              </div>
            </motion.div>
            
            {/* Tagline Below Video */}
            <motion.p 
              className="text-lg sm:text-xl md:text-2xl text-werket-gray mb-8 sm:mb-12 max-w-2xl mx-auto font-light px-4 sm:px-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Where <span className="text-werket-yellow bg-black px-2 py-1 relative inline-block font-semibold">bold ideas</span> meet 
              <span className="text-black font-semibold"> flawless execution</span>
            </motion.p>
            
            {/* Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4 sm:px-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <motion.button
                onClick={() => scrollToSection("work")}
                className="bg-werket-purple text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-werket-yellow hover:text-black transition-all duration-300 w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-see-our-work"
              >
                See Our Work
              </motion.button>
              <motion.button
                onClick={() => scrollToSection("contact")}
                className="border-2 border-werket-purple text-werket-purple px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-werket-yellow hover:text-werket-purple hover:border-werket-yellow transition-all duration-300 w-full sm:w-auto"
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
        <ChevronDown className="text-werket-purple" size={40} />
      </motion.div>
    </section>
  );
}
