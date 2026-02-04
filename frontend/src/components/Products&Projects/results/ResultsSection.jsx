import { useEffect, useRef, useState } from "react";

const statsData = [
  { id: 1, icon: "📈", value: 40, suffix: "%", label: "Efficiency", sub: "Boosted steel plant throughput" },
  { id: 2, icon: "⏱️", value: 0, suffix: "", label: "Downtime", sub: "16 months continuous operation" },
  { id: 3, icon: "⚡", value: 20, suffix: "%", label: "Energy Savings", sub: "Smart motor + optimized control system" },
  { id: 4, icon: "🏗️", value: 100, suffix: "+", label: "Installations", sub: "Across India's major industries" },
];

export default function ResultsSection() {
  const [started, setStarted] = useState(false);
  const sectionRef = useRef(null);
  const [counts, setCounts] = useState(statsData.map(() => 0));

  // Run animation on scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);

          statsData.forEach((stat, index) => {
            let start = 0;
            const end = stat.value;
            const duration = 1500;
            const increment = end / (duration / 16);

            const counter = setInterval(() => {
              start += increment;
              if (start >= end) {
                start = end;
                clearInterval(counter);
              }
              setCounts((prev) => {
                const updated = [...prev];
                updated[index] = Math.floor(start);
                return updated;
              });
            }, 16);
          });
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
  }, [started]);

  return (
    <section ref={sectionRef} className="py-16 w-full bg-white text-center">
      <h2 className="text-4xl font-bold text-black">Proven Industrial Results</h2>
      <p className="text-gray-600 mt-2">
        Real performance improvements delivered through precision-engineered lifting systems.
      </p>

      <div className="mt-12 flex justify-center">
        <div className="flex items-center">
          {statsData.map((stat, index) => (
            <div key={stat.id} className="flex items-center">
              {index !== 0 && (
                <div className="w-0.5 h-7 bg-gray-700/80 -sm mx-1" aria-hidden="true" />
              )}

              <div className="px-2 md:px-6 text-center">
                <div className="text-orange-600 text-xl md:text-2xl mb-2">{stat.icon}</div>

                <div className="text-3xl md:text-5xl font-extrabold text-orange-600">
                  {counts[index]}
                  {stat.suffix}
                </div>

                <p className="text-sm font-semibold text-gray-900 mt-2">{stat.label}</p>
                <p className="text-xs text-gray-500 mt-2">{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
