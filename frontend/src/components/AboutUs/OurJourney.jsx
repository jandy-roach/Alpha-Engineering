import React, { useRef, useEffect } from 'react';
import { motion, animate, useInView } from 'framer-motion';

const milestones = [
  { year: '1989', title: 'Incorporated', desc: 'in Pune' },
  { year: '1995', title: 'Listed on', desc: 'NSE & BSE' },
  { year: '1998', title: 'First major project', desc: "for world's largest " },
  { year: '2007-2014', title: 'Gained scale', desc: 'across power, cement, and steel' },
  { year: '2021-2023', title: 'Bulk acquisitions', desc: '50+ crawler cranes deployed' },
  { year: '2023', title: 'Ranked 6th', desc: 'globally in IC Index' },
  { year: '2024', title: 'Ranked 4th', desc: 'largest crane rental company' },
  { year: '2025', title: 'Expansion', desc: 'to Riyadh, Saudi Arabia' },
];

const OurJourney = () => {
  const scrollContainerRef = useRef(null);
  const isInView = useInView(scrollContainerRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (scrollContainerRef.current && isInView) {
      const element = scrollContainerRef.current;
      const maxScroll = element.scrollWidth - element.clientWidth;

      const controls = animate(0, maxScroll, {
        duration: 12,
        ease: "linear",
        delay: 1,
        onUpdate: (value) => {
          element.scrollLeft = value;
        },
      });

      return () => controls.stop();
    }
  }, [isInView]);

  return (
    <>
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}
      </style>

      {/* Journey Section */}
      <section className="bg-black py-12 md:py-16 flex flex-col items-center justify-center min-h-[400px] md:min-h-[500px] overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10 md:mb-20"
          >
            <h6 className="text-xs font-bold text-gray-400 tracking-[0.3em] uppercase mb-2">Milestones</h6>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">Journey</span>
            </h2>
          </motion.div>

          {/* ========================== HORIZONTAL VIEW (All Screens) ========================== */}
          <div className="relative w-full">
            <div 
              ref={scrollContainerRef}
              className="overflow-x-auto no-scrollbar pb-12 md:pb-16 pt-6 md:pt-8"
            >
              {/* Container with fixed width items */}
              <div className="min-w-max px-4 md:px-6 relative flex items-center justify-between gap-0">
                
                {/* Background Gray Line */}
                <div className="absolute top-1/2 left-0 w-full h-0.5 md:h-1 bg-gray-800 -translate-y-1/2" />

                {/* Animated White Line */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 12, ease: "linear" }}
                  className="absolute top-1/2 left-0 h-0.5 md:h-1 bg-white -translate-y-1/2 z-10"
                />

                {/* Milestones Items */}
                {milestones.map((item, index) => {
                  const isEven = index % 2 === 0;
                  return (
                    <div key={index} className="relative flex-shrink-0 w-44 md:w-56 h-[180px] md:h-[240px] flex flex-col justify-center items-center group">
                      
                      {/* TOP SECTION (Even Index) */}
                      {isEven && (
                        <>
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.5, duration: 0.4 }}
                            className="absolute bottom-[55%] left-1/2 -translate-x-1/2 text-left w-36 md:w-44"
                          >
                            <h3 className="text-lg md:text-2xl font-bold text-white mb-0.5">{item.year}</h3>
                            <p className="text-[10px] md:text-xs text-gray-300 font-semibold leading-tight">{item.title}</p>
                            <p className="text-[10px] md:text-xs text-gray-500 mt-0.5">{item.desc}</p>
                          </motion.div>
                          <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: "40px" }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.5, duration: 0.8 }}
                            className="absolute bottom-[50%] left-1/2 -translate-x-1/2 w-[1px] border-l border-dashed border-gray-600 md:h-[50px]"
                          />
                        </>
                      )}

                      {/* CENTRAL DOT */}
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.5, type: "spring", stiffness: 300, duration: 0.3 }}
                        className="relative z-20 w-3 h-3 md:w-4 md:h-4 bg-red-600 rounded-full border-2 border-black shadow-[0_0_10px_rgba(220,38,38,1)]"
                      />

                      {/* BOTTOM SECTION (Odd Index) */}
                      {!isEven && (
                        <>
                          <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: "40px" }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.5, duration: 0.8 }}
                            className="absolute top-[50%] left-1/2 -translate-x-1/2 w-[1px] border-l border-dashed border-gray-600 md:h-[50px]"
                          />
                          <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.5, duration: 0.4 }}
                            className="absolute top-[55%] left-1/2 -translate-x-1/2 text-left w-36 md:w-44"
                          >
                            <h3 className="text-lg md:text-2xl font-bold text-white mb-0.5">{item.year}</h3>
                            <p className="text-[10px] md:text-xs text-gray-300 font-semibold leading-tight">{item.title}</p>
                            <p className="text-[10px] md:text-xs text-gray-500 mt-0.5">{item.desc}</p>
                          </motion.div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Strip */}
      <div className="bg-white py-3 md:py-4 border-y border-gray-200 overflow-hidden flex">
        <motion.div
          className="flex whitespace-nowrap text-gray-500 font-medium uppercase tracking-wider text-xs md:text-sm"
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-6 md:mx-8">
              Mobile Cranes — Crawler Cranes — Tower Cranes
            </span>
          ))}
        </motion.div>
      </div>
    </>
  );
};

export default OurJourney;