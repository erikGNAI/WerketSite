import { Users, SquareArrowOutUpLeft, TrendingUp } from "lucide-react";

const approaches = [
  {
    icon: Users,
    title: "Collaborative Process",
    description: "Working closely with clients to shape vision and ensure every project reflects your unique brand identity and goals."
  },
  {
    icon: SquareArrowOutUpLeft,
    title: "Scalable Teams",
    description: "From small shoots to national rollouts, we adapt our team size and expertise to match your project requirements."
  },
  {
    icon: TrendingUp,
    title: "Measurable Impact",
    description: "Focus on clarity, storytelling, and measurable impact that drives real results for your business growth."
  }
];

export default function ApproachSection() {
  return (
    <section className="py-24 bg-gradient-to-r from-werket-purple to-werket-gray text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Approach</h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Collaborative process working closely with clients to shape vision through scalable teams and measurable impact.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {approaches.map((approach, index) => {
            const IconComponent = approach.icon;
            return (
              <div 
                key={index}
                className="scroll-reveal text-center p-8"
                data-testid={`approach-${index}`}
              >
                <div className="w-20 h-20 bg-werket-yellow rounded-full flex items-center justify-center mx-auto mb-6">
                  <IconComponent className="text-werket-gray" size={48} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{approach.title}</h3>
                <p className="text-gray-200 leading-relaxed">
                  {approach.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
