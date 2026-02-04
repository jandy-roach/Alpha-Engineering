import React from 'react';
import { motion } from 'framer-motion';

const QualityStatsSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
        staggerChildren: 0.08
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  const lineVariants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.65, 0, 0.35, 1]
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  const numberVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const accentBarVariants = {
    hidden: { height: 0 },
    visible: {
      height: "100%",
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  const stats = [
    {
      id: 1,
      number: '8+ Years',
      description: 'Experience in\nCrane Manufacturing',
      delay: 0
    },
    {
      id: 2,
      number: '80+ Clients',
      description: 'Served',
      delay: 0.15
    },
    {
      id: 3,
      number: '100+ Cranes',
      description: 'Installed',
      delay: 0.3
    }
  ];

  return (
    <section className="bg-[#f8f8f8] py-12 md:py-16 px-6 md:px-12 lg:px-20">
      <motion.div
        className="max-w-7xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px", amount: 0.3 }}
        variants={containerVariants}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-5 md:space-y-6">
            <motion.h2 
              variants={textVariants}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#f37a1f] leading-tight"
            >
              "Quality That Lifts.<br />Reliability That Lasts."
            </motion.h2>
            
            <motion.div 
              variants={lineVariants}
              className="h-0.5 bg-gray-400 w-40 origin-left"
            ></motion.div>
            
            <motion.p 
              variants={textVariants}
              className="text-[#333] text-base md:text-lg leading-relaxed"
            >
              With decades of expertise and uncompromising quality, we design and manufacture cranes that power India's leading industries.
            </motion.p>
          </div>

          {/* Right Stats Cards - Desktop */}
          <div className="hidden lg:block relative h-[380px]">
            {/* Card 1 - Left Middle (8+ Years) */}
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                scale: 1.05,
                boxShadow: "0 25px 30px -5px rgba(0, 0, 0, 0.25), 0 15px 15px -5px rgba(0, 0, 0, 0.15)",
                transition: { duration: 0.3 }
              }}
              className="absolute left-0 top-[40%] -translate-y-1/2 w-[170px] h-[145px] bg-[#0a1f3d] rounded-xl shadow-lg overflow-hidden cursor-pointer"
            >
              <motion.div 
                variants={accentBarVariants}
                className="absolute right-0 top-0 w-3 bg-[#f37a1f] rounded-r-xl"
              ></motion.div>
              <div className="px-5 py-6 h-full flex flex-col justify-center items-center text-center pr-8">
                <motion.div 
                  variants={numberVariants}
                  className="text-[#f37a1f] text-2xl font-bold mb-1"
                >
                  8+ Years
                </motion.div>
                <motion.div 
                  variants={textVariants}
                  className="text-white text-xs leading-relaxed"
                >
                  Experience in<br />Crane Manufacturing
                </motion.div>
              </div>
            </motion.div>

            {/* Card 2 - Top Right (80+ Clients) */}
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                scale: 1.05,
                boxShadow: "0 25px 30px -5px rgba(0, 0, 0, 0.25), 0 15px 15px -5px rgba(0, 0, 0, 0.15)",
                transition: { duration: 0.3 }
              }}
              className="absolute right-16 top-4 w-[170px] h-[145px] bg-[#0a1f3d] rounded-xl shadow-lg overflow-hidden cursor-pointer"
            >
              <motion.div 
                variants={accentBarVariants}
                className="absolute right-0 top-0 w-3 bg-[#f37a1f] rounded-r-xl"
              ></motion.div>
              <div className="px-5 py-6 h-full flex flex-col justify-center items-center text-center pr-8">
                <motion.div 
                  variants={numberVariants}
                  className="text-[#f37a1f] text-2xl font-bold mb-1"
                >
                  80+ Clients
                </motion.div>
                <motion.div 
                  variants={textVariants}
                  className="text-white text-xs leading-relaxed"
                >
                  Served
                </motion.div>
              </div>
            </motion.div>

            {/* Card 3 - Bottom Right (100+ Cranes) */}
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                scale: 1.05,
                boxShadow: "0 25px 30px -5px rgba(0, 0, 0, 0.25), 0 15px 15px -5px rgba(0, 0, 0, 0.15)",
                transition: { duration: 0.3 }
              }}
              className="absolute right-16 bottom-4 w-[170px] h-[145px] bg-[#0a1f3d] rounded-xl shadow-lg overflow-hidden cursor-pointer"
            >
              <motion.div 
                variants={accentBarVariants}
                className="absolute right-0 top-0 w-3 bg-[#f37a1f] rounded-r-xl"
              ></motion.div>
              <div className="px-5 py-6 h-full flex flex-col justify-center items-center text-center pr-8">
                <motion.div 
                  variants={numberVariants}
                  className="text-[#f37a1f] text-2xl font-bold mb-1"
                >
                  100+ Cranes
                </motion.div>
                <motion.div 
                  variants={textVariants}
                  className="text-white text-xs leading-relaxed"
                >
                  Installed
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Mobile Stats Cards - Stacked */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                variants={cardVariants}
                custom={index}
                whileHover={{ 
                  y: -8, 
                  scale: 1.03,
                  boxShadow: "0 25px 30px -5px rgba(0, 0, 0, 0.25), 0 15px 15px -5px rgba(0, 0, 0, 0.15)",
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.98 }}
                className="w-full h-[145px] bg-[#0a1f3d] rounded-xl shadow-lg overflow-hidden relative mx-auto max-w-xs cursor-pointer"
              >
                <motion.div 
                  variants={accentBarVariants}
                  className="absolute right-0 top-0 w-3 bg-[#f37a1f] rounded-r-xl"
                ></motion.div>
                <div className="px-5 py-6 h-full flex flex-col justify-center items-center text-center pr-8">
                  <motion.div 
                    variants={numberVariants}
                    className="text-[#f37a1f] text-2xl font-bold mb-1"
                  >
                    {stat.number}
                  </motion.div>
                  <motion.div 
                    variants={textVariants}
                    className="text-white text-xs leading-relaxed whitespace-pre-line"
                  >
                    {stat.description}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default QualityStatsSection;