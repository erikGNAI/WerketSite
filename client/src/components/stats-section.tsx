import { useEffect, useState, useRef } from "react";

interface StatItem {
  value: number;
  label: string;
  suffix?: string;
}

const stats: StatItem[] = [
  { value: 20, label: "Years Experience" },
  { value: 200, label: "Projects Completed", suffix: "+" },
  { value: 6, label: "Countries Served" },
  { value: 150, label: "Happy Clients", suffix: "+" },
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
    <section ref={sectionRef} className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="scroll-reveal">
              <div 
                className="text-4xl md:text-5xl font-bold text-werket-purple mb-2"
                data-testid={`stat-value-${index}`}
              >
                {animatedValues[index]}{stat.suffix || ''}
              </div>
              <p className="text-werket-gray font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
