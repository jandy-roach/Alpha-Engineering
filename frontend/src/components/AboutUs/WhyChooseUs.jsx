import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wrench, BrickWall, ShieldCheck, Cpu, Factory } from 'lucide-react';

const features = [
  {
    icon: <Wrench className="w-8 h-8 text-purple-500" />,
    title: "Tailored To Your Requirements",
    desc: "Every crane we deliver is customized to your capacity, workflow, and facility layout—ensuring seamless integration and smooth operation."
  },
  {
    icon: <BrickWall className="w-8 h-8 text-orange-600" />,
    title: "Built To Last",
    desc: "With heavy-duty construction and premium components, our cranes ensure dependable performance with minimal maintenance."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-blue-500" />,
    title: "Safety-Driven Innovation",
    desc: "Smart features like VFDs, remote controls, and collision tech ensure protection keeping every operation controlled and secure."
  },
  {
    icon: <Cpu className="w-8 h-8 text-yellow-600" />,
    title: "Smart Control Systems",
    desc: "Equipped with advanced control processors for smoother motion, faster response, and precise load handling."
  },
  {
    icon: <Factory className="w-8 h-8 text-purple-600" />,
    title: "Industrial Grade Build",
    desc: "Designed for rugged industrial environments with high durability and stable performance under heavy duty usage."
  }
];

const WhyChooseUs = () => {
  const duration = 35; // Slightly slower for smoother read
  const sectionRef = useRef(null);
  useEffect(() => {
    // GSAP removed - no-op
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section ref={sectionRef} className="relative py-24 bg-gray-50 overflow-hidden">
      {/* 1. Header Section - Kept INSIDE the container to stay centered */}
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-gray-600 font-semibold mb-2"
            variants={itemVariants}
          >
            Why Choose <span className="text-orange-500">Us ?</span>
          </motion.h3>

          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-800"
            variants={itemVariants}
          >
            WHY CHOOSE <span className="text-orange-500">OUR</span> CRANE ?
          </motion.h2>

          <motion.p 
            className="text-gray-500 mt-4 text-sm"
            variants={itemVariants}
          >
            Experience the perfect combination of engineering excellence, durability, and unmatched support.
          </motion.p>
        </motion.div>
      </div>

      {/* 2. Scroll Section - Moved OUTSIDE the container to go Full Width */}
      <div className="relative w-full overflow-hidden pb-4">
        <div
          className="scroll-track"
          style={{ animationDuration: `${duration}s` }}
        >
          {/* Triple the array to ensure no gaps on wide screens */}
          {[...features, ...features, ...features].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl border border-gray-100
                shadow-[8px_8px_0px_rgba(249,115,22,0.95)]
                min-w-[300px] max-w-[300px] h-[300px]
                flex-shrink-0"
            >
              <div className="bg-gray-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                {feature.icon}
              </div>

              <h3 className="text-lg font-bold mb-2 text-gray-800">
                {feature.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Inline CSS */}
      <style>{`
        .scroll-track {
          display: flex;
          /* Reduced gap slightly to look tighter */
          gap: 1.5rem; 
          
          /* IMPORTANT: Ensures width is based on content, not screen size */
          width: max-content; 
          
          align-items: center;
          padding-block: 1rem; /* Space for shadow not to get cut off */
          
          animation-name: scroll-left;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        .scroll-track:hover {
          animation-play-state: paused;
        }

        /* Logic: Move -33.33% because we have 3 sets of items now */
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }

        @media (max-width: 640px) {
          .scroll-track { gap: 1rem; }
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUs;