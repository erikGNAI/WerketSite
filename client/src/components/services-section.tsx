import { Palette, Video, Rocket, Check } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Creative Branding",
    description: "Build brand identities that are clear, memorable, and trusted. We develop messaging, tone of voice, and visual guidelines that align with your audience and market goals.",
    features: [
      "Logo & Style Systems",
      "Brand Strategy",
      "Visual Guidelines",
      "Brand Collateral"
    ]
  },
  {
    icon: Video,
    title: "Content Production",
    description: "End-to-end photo, film, and design production. High-quality photography and video storytelling that captures people, places, and purpose.",
    features: [
      "Photography",
      "Video Production",
      "Graphic Design",
      "Multi-site Campaigns"
    ]
  },
  {
    icon: Rocket,
    title: "Integrated Campaigns",
    description: "Bring together strategy, design, and production into one workflow. We manage complex projects with consistent delivery and quality.",
    features: [
      "Campaign Strategy",
      "Multi-channel Content",
      "Project Management",
      "Performance Tracking"
    ]
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What We <span className="text-gradient">Do</span>
          </h2>
          <p className="text-xl text-werket-gray max-w-3xl mx-auto">
            Not quite an agency. Not quite a production house. We offer a full creative service to innovate your business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index}
                className="scroll-reveal hover-lift bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
                data-testid={`service-card-${index}`}
              >
                <div className={`w-16 h-16 ${index === 1 ? 'bg-werket-yellow/20' : 'bg-werket-purple/10'} rounded-full flex items-center justify-center mb-6`}>
                  <IconComponent className="text-werket-purple" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-werket-gray">{service.title}</h3>
                <p className="text-werket-gray mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 text-werket-gray">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="text-werket-purple mr-3" size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
