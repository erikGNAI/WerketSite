import { Palette, Video, Rocket, Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Palette,
    title: "Creative Branding",
    subtitle: "IDENTITY THAT STICKS",
    description: "Build brand identities that are clear, memorable, and trusted. We develop messaging, tone of voice, and visual guidelines that align with your audience and market goals.",
    features: [
      "Logo & Style Systems",
      "Brand Strategy",
      "Visual Guidelines", 
      "Brand Collateral"
    ],
    color: "werket-purple",
    bgPattern: "radial-gradient(circle at 20% 80%, rgba(128, 122, 255, 0.1) 0%, transparent 50%)"
  },
  {
    icon: Video,
    title: "Content Production",
    subtitle: "VISUALS THAT CONVERT",
    description: "End-to-end photo, film, and design production. High-quality photography and video storytelling that captures people, places, and purpose.",
    features: [
      "Photography",
      "Video Production",
      "Graphic Design",
      "Multi-site Campaigns"
    ],
    color: "werket-yellow",
    bgPattern: "radial-gradient(circle at 80% 20%, rgba(255, 238, 0, 0.1) 0%, transparent 50%)"
  },
  {
    icon: Rocket,
    title: "Integrated Campaigns",
    subtitle: "RESULTS THAT MATTER",
    description: "Bring together strategy, design, and production into one workflow. We manage complex projects with consistent delivery and quality.",
    features: [
      "Campaign Strategy",
      "Multi-channel Content",
      "Project Management",
      "Performance Tracking"
    ],
    color: "werket-purple",
    bgPattern: "radial-gradient(circle at 50% 50%, rgba(128, 122, 255, 0.1) 0%, transparent 50%)"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.9
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          className="absolute top-20 left-10 w-32 h-32 bg-werket-yellow/5 rounded-full"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-24 h-24 bg-werket-purple/5 rounded-full"
          animate={{ 
            y: [0, -20, 0],
            x: [0, 10, 0]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-5xl md:text-7xl font-black mb-6 text-werket-gray"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
          >
            WHAT WE <span className="text-gradient bg-gradient-to-r from-werket-purple to-werket-yellow bg-clip-text text-transparent">DO</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-werket-gray max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Not quite an agency. Not quite a production house. We're the <span className="font-bold text-werket-purple">creative force</span> your brand needs.
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div 
                key={index}
                variants={cardVariants}
                className="group relative"
                data-testid={`service-card-${index}`}
              >
                <motion.div 
                  className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100 overflow-hidden h-full"
                  style={{ background: service.bgPattern }}
                  whileHover={{ 
                    y: -10,
                    boxShadow: "0 25px 50px rgba(0, 0, 0, 0.1)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Floating Icon */}
                  <motion.div 
                    className={`w-20 h-20 bg-gradient-to-br ${
                      service.color === 'werket-yellow' 
                        ? 'from-werket-yellow to-yellow-300' 
                        : 'from-werket-purple to-purple-400'
                    } rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                    whileHover={{ 
                      rotate: [0, -10, 10, 0],
                      scale: 1.1
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <IconComponent 
                      className={service.color === 'werket-yellow' ? 'text-black' : 'text-white'} 
                      size={36} 
                    />
                  </motion.div>
                  
                  <motion.span 
                    className={`text-sm font-bold tracking-wider ${
                      service.color === 'werket-yellow' ? 'text-yellow-600' : 'text-werket-purple'
                    } mb-2 block`}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {service.subtitle}
                  </motion.span>
                  
                  <h3 className="text-2xl font-bold mb-4 text-werket-gray group-hover:text-black transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-werket-gray mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li 
                        key={featureIndex} 
                        className="flex items-center text-werket-gray"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + featureIndex * 0.1 }}
                      >
                        <Check className="text-werket-purple mr-3 flex-shrink-0" size={16} />
                        <span className="group-hover:text-black transition-colors duration-300">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Hover Arrow */}
                  <motion.div 
                    className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ x: -20 }}
                    whileHover={{ x: 0 }}
                  >
                    <span className="text-sm font-semibold text-werket-purple">Learn More</span>
                    <ArrowRight className="text-werket-purple" size={20} />
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-werket-gray">
            Ready to <span className="text-werket-purple">elevate</span> your brand?
          </h3>
          <motion.button
            className="bg-gradient-to-r from-werket-purple to-werket-yellow text-white px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 shadow-xl"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(128, 122, 255, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            data-testid="button-get-started"
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
