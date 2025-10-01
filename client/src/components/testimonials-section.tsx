import { Star } from "lucide-react";

const testimonials = [
  {
    text: "Werket completely transformed our brand identity. Their creative approach and attention to detail exceeded our expectations.",
    author: "Jane Smith",
    role: "CEO, TechStart",
    initials: "JS"
  },
  {
    text: "The video production quality was outstanding. Werket brought our story to life in ways we never imagined possible.",
    author: "Michael Johnson",
    role: "Marketing Director, Retail Co",
    initials: "MJ"
  },
  {
    text: "Professional, creative, and reliable. Werket delivered our integrated campaign on time and exceeded our ROI goals.",
    author: "Sarah Thompson",
    role: "Founder, Creative Studios",
    initials: "ST"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-xl text-werket-gray max-w-3xl mx-auto">
            Trusted by businesses worldwide to elevate their brand and deliver exceptional results.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="scroll-reveal bg-white p-8 rounded-2xl shadow-lg"
              data-testid={`testimonial-${index}`}
            >
              <div className="flex items-center mb-4">
                <div className="flex text-werket-purple">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>
              <p className="text-werket-gray italic mb-6">
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-werket-purple rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-semibold">{testimonial.initials}</span>
                </div>
                <div>
                  <p className="font-semibold text-werket-gray">{testimonial.author}</p>
                  <p className="text-sm text-werket-gray">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
