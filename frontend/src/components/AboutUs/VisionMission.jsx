import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Flag, Heart } from 'lucide-react'; // Icons

// Importing your assets
import visionCardImg from '../../assets/vision-card.jpg';   
import missionCardImg from '../../assets/mission-card.jpg';
import valuesCardImg from '../../assets/values-card.png';

const VisionMission = () => {
  // default active tab when nothing hovered
  const DEFAULT_TAB = 'vision';
  // State to track which card is currently expanded
  const [activeTab, setActiveTab] = useState(DEFAULT_TAB);

  const tabs = [
    {
      id: 'vision',
      title: 'Our Vision',
      subtitle: 'Future Focused',
      description: "To be the most trusted provider of reliable and innovative lifting solutions, setting global benchmarks in engineering excellence.",
      image: visionCardImg,
      icon: <Target className="w-6 h-6" />
    },
    {
      id: 'mission',
      title: 'Our Mission',
      subtitle: 'Daily Drive',
      description: "To deliver high-quality cranes backed by expert support and customer-first service, ensuring safety and efficiency in every lift.",
      image: missionCardImg,
      icon: <Flag className="w-6 h-6" />
    },
    {
      id: 'values',
      title: 'Our Values',
      subtitle: 'Core Principles',
      description: "Integrity, Quality, Innovation, and Customer Commitment guide everything we do. We build trust as strong as our steel.",
      image: valuesCardImg,
      icon: <Heart className="w-6 h-6" />
    }
  ];

  return (
    <section className="relative w-full min-h-screen bg-white flex items-center justify-center p-4 overflow-hidden">
      
      {/* --- Background Effects (Starry/Dot Pattern) --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-20" 
             style={{ 
               backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', 
               backgroundSize: '30px 30px' 
             }}>
        </div>
      </div>

      {/* --- Main Floating Container --- */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 bg-black rounded-3xl w-full max-w-6xl h-auto md:h-[700px] shadow-2xl overflow-hidden flex flex-col"
      >
        
        {/* Header Section */}
        <div className="px-6 py-6 sm:px-8 sm:py-8 md:px-12 md:py-10 bg-black z-20">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
             {/* Small animated logo or dot */}
             <div className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-red-600 animate-pulse" />
             <h6 className="text-xs sm:text-sm font-bold text-gray-400 tracking-widest uppercase">The Alpha Way</h6>
          </motion.div>
          
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mt-2" >
            Alpha <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">Engineering's</span>
          </h2>
        </div>

        {/* --- Expanding Cards Area --- */}
        <div className="flex-1 flex flex-col md:flex-row gap-2 p-4 sm:p-6 md:p-8 pt-2 md:pt-0 pb-6 sm:pb-8 md:pb-8 px-4 sm:px-6 md:px-12 min-h-auto md:min-h-[500px]">
          {tabs.map((tab) => (
            <motion.div
              key={tab.id}
              layout
              // Hover to expand (desktop). Also support keyboard focus and click fallback for touch.
              onMouseEnter={() => setActiveTab(tab.id)}
              onFocus={() => setActiveTab(tab.id)}
              onClick={() => setActiveTab(tab.id)}
              // When pointer leaves, revert to default tab
              onMouseLeave={() => setActiveTab(DEFAULT_TAB)}
              onBlur={() => setActiveTab(DEFAULT_TAB)}
              role="button"
              tabIndex={0}
              aria-pressed={activeTab === tab.id}
              className={`relative rounded-2xl overflow-hidden cursor-pointer transition-shadow duration-500 ease-out
                ${activeTab === tab.id 
                  ? 'flex-[3] shadow-xl min-h-[300px] sm:min-h-[350px] md:min-h-auto' 
                  : 'flex-[1] opacity-70 hover:opacity-100 grayscale hover:grayscale-0 min-h-[120px] sm:min-h-[150px]'
                }
                flex flex-col justify-end group
              `}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img 
                  src={tab.image} 
                  alt={tab.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient Overlay for Text Readability */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-500
                   ${activeTab === tab.id ? 'opacity-90' : 'opacity-60'}
                `} />
              </div>

              {/* Content */}
              <div className="relative z-10 p-4 sm:p-6 md:p-8">
                <motion.div layout className="flex items-center gap-3 mb-2">
                  <div className={`p-2 rounded-lg bg-white/10 backdrop-blur-sm text-white transition-all duration-300 ${activeTab === tab.id ? 'bg-orange-600/90' : ''}`}>
                    {tab.icon}
                  </div>
                  {/* Title is always visible, but styling changes */}
                  <h3 className={`font-bold text-white transition-all duration-300 ${activeTab === tab.id ? 'text-xl sm:text-2xl md:text-3xl' : 'text-lg sm:text-xl'}`}>
                    {tab.title}
                  </h3>
                </motion.div>

                <AnimatePresence mode='wait'>
                  {activeTab === tab.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-gray-200 text-xs sm:text-sm md:text-base leading-relaxed max-w-lg">
                        {tab.description}
                      </p>
                      
                      <div className="mt-4 flex items-center gap-2 text-orange-400 text-xs sm:text-sm font-semibold uppercase tracking-wider">
                        <span>Read More</span>
                        <div className="w-8 h-[1px] bg-orange-400" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Show subtitle only when inactive (optional hint) */}
                {activeTab !== tab.id && (
                  <motion.p 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="text-gray-400 text-xs uppercase tracking-wider mt-1 md:hidden"
                  >
                    Click to expand
                  </motion.p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default VisionMission;