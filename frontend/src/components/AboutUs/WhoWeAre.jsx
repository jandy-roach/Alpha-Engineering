import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import bgImage from "../../assets/how-crane-work.jpg";

const AlphaEngineeringHero = () => {
  const sectionRef = useRef(null);

  // Animations removed (GSAP) — component renders statically

  return (
    <div ref={sectionRef} className="relative w-full min-h-screen bg-neutral-900 font-['Inter'] overflow-x-hidden">
      
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }}
        ></div>

        {/* Darker overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/70"></div>
        
        {/* Additional gradient overlay for text area */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
      </div>

      {/* Main Hero Content */}
      <main className="relative z-10 flex flex-col justify-center min-h-[calc(100vh-100px)] px-6 md:px-16 pb-20">
        
        {/* HEADINGS: The specific "stair-step" layout - NO typing, just pop-up */}
        <div className="flex flex-col mb-12 select-none">
          {/* ALPHA - Orange, Top Left - POP-UP ANIMATION */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
            className="mt-32 text-[#E86C1F] font-bold text-4xl md:text-5xl leading-none tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          >
            ALPHA
          </motion.h1>
          
          {/* ENGINEERING - White, Below and Indented - POP-UP ANIMATION WITH DELAY */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-white font-bold text-6xl md:text-5xl leading-none tracking-tight pl-12 md:pl-32 mt-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          >
            ENGINEERING
          </motion.h1>
        </div>

        {/* CONTENT BODY: Aligned with the indented "ENGINEERING" text */}
        <div className="pl-2 md:pl-32 max-w-4xl">
          
          {/* Subtitle Label - POP-UP ANIMATION */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-white text-base font-mono tracking-[0.3em] uppercase mb-8 opacity-90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
          >
            Who Are We?
          </motion.h2>

          {/* Text Blocks - All pop-up, no typing */}
          <div className="space-y-6 text-gray-200 text-base md:text-lg font-light leading-relaxed max-w-3xl drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            
            {/* PARAGRAPH 1 - POP-UP */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.45 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              For over a decade, <span className="text-[#E86C1F] font-bold">Alpha</span> <span className="text-white font-bold">Engineering</span> has stood as a trusted partner in providing high-quality cranes, lifting solutions, and construction support equipment. With a strong focus on safety, precision, and reliability, we support businesses across various industries in completing their projects efficiently and successfully.
            </motion.p>

            {/* PARAGRAPH 2 - POP-UP WITH DELAY */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              Every machine we offer is carefully selected, thoroughly inspected, and maintained to meet the highest performance standards. Our dedication goes beyond just delivering equipment, we ensure that each client receives the right solution for their specific project needs.
            </motion.p>

            {/* PARAGRAPH 3 - POP-UP WITH MORE DELAY */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.75 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              Backed by a skilled team and responsive service, Alpha Engineering is committed to offering durable machinery, expert guidance, and long-term value. Our goal is to build lasting relationships through honesty, quality, and consistent support, helping our clients execute their work with confidence and peace of mind.
            </motion.p>
          </div>
        </div>

      </main>
    </div>
  );
};

export default AlphaEngineeringHero;