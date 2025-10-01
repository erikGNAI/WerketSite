import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Zap, Users, Globe, Trophy } from "lucide-react";

interface StatItem {
  value: number;
  label: string;
  suffix?: string;
  icon: any;
  color: string;
}

const stats: StatItem[] = [
  { value: 20, label: "Years of Innovation", suffix: "+", icon: Zap, color: "werket-yellow" },
  { value: 200, label: "Projects Delivered", suffix: "+", icon: Trophy, color: "werket-purple" },
  { value: 6, label: "Countries Conquered", icon: Globe, color: "werket-yellow" },
  { value: 27, label: "Brands Transformed", icon: Users, color: "werket-purple" },
];

export default function StatsSection() {
  const [animatedValues, setAnimatedValues] = useState<number[]>(new Array(stats.length).fill(0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            
            stats.forEach((stat, index) => {
              const duration = 2000;
              const increment = stat.value / (duration / 16);
              let current = 0;
              
              const updateCounter = () => {
                current += increment;
                if (current < stat.value) {
                  setAnimatedValues(prev => {
                    const newValues = [...prev];
                    newValues[index] = Math.floor(current);
                    return newValues;
                  });
                  requestAnimationFrame(updateCounter);
                } else {
                  setAnimatedValues(prev => {
                    const newValues = [...prev];
                    newValues[index] = stat.value;
                    return newValues;
                  });
                }
              };
              
              setTimeout(() => updateCounter(), index * 200);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-24 bg-white text-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <motion.div 
          className="absolute top-10 left-1/4 w-20 h-20 bg-werket-yellow rounded-full"
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.7, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-10 right-1/4 w-16 h-16 bg-werket-yellow"
          animate={{
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-werket-purple">
            NUMBERS THAT <span className="text-werket-yellow bg-black px-4 py-2 relative inline-block">SPEAK</span>
          </h2>
          <p className="text-xl text-werket-gray max-w-2xl mx-auto">
            Two decades of creative excellence, measured in impact
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div 
                key={index} 
                className="text-center group"
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.2,
                  ease: "easeOut"
                }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="relative bg-gray-50 backdrop-blur-sm rounded-3xl p-8 border border-werket-purple/20 hover:border-werket-yellow/40 transition-all duration-300"
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: "rgba(128, 122, 255, 0.05)"
                  }}
                >
                  {/* Floating Icon */}
                  <motion.div 
                    className={`w-16 h-16 ${
                      stat.color === 'werket-yellow' 
                        ? 'bg-werket-yellow' 
                        : 'bg-werket-purple'
                    } rounded-2xl flex items-center justify-center mx-auto mb-6`}
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <IconComponent 
                      className={stat.color === 'werket-yellow' ? 'text-black' : 'text-white'} 
                      size={32} 
                    />
                  </motion.div>

                  <motion.div 
                    className={`text-5xl md:text-6xl font-black mb-3 ${
                      stat.color === 'werket-yellow' ? 'text-werket-yellow bg-black px-3 py-1 inline-block' : 'text-werket-purple'
                    }`}
                    data-testid={`stat-value-${index}`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: index * 0.2 + 0.5,
                      type: "spring",
                      stiffness: 200
                    }}
                  >
                    {animatedValues[index]}{stat.suffix || ''}
                  </motion.div>
                  
                  <p className="text-werket-gray font-bold text-lg leading-tight">
                    {stat.label}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-xl text-werket-gray mb-6">
            Ready to become our next <span className="text-werket-yellow bg-black px-2 py-1 relative inline-block font-semibold">success story</span>?
          </p>
          <motion.button
            className="bg-werket-purple text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-werket-yellow hover:text-black transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Join Our Success Stories
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
