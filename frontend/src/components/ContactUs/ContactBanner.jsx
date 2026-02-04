import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const ContactBanner = () => {
  // Animation variants for text elements
  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: custom * 0.2,
        duration: 0.8,
        ease: [0.2, 0.65, 0.3, 0.9],
      },
    }),
  };

  const bannerRef = useRef(null);

  useEffect(() => {
    // GSAP removed - no-op placeholder
  }, []);

  // More particles for richer atmosphere
  const particles = Array.from({ length: 25 });
  const embers = Array.from({ length: 8 });

  return (
    <section ref={bannerRef} className="relative w-full h-[85vh] min-h-[600px] overflow-hidden bg-slate-950 flex items-center justify-center">
      
      {/* --- BACKGROUND LAYERS --- */}
      
      {/* 1. Dynamic Gradient Background */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-black z-0"
        animate={{
          background: [
            'linear-gradient(to bottom right, #0f172a, #020617, #000000)',
            'linear-gradient(to bottom right, #1e293b, #0f172a, #000000)',
            'linear-gradient(to bottom right, #0f172a, #020617, #000000)',
          ]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* 2. Animated Industrial Grid */}
      <motion.div 
        className="absolute inset-0 opacity-10 z-0 pointer-events-none" 
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), 
                            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
        animate={{
          opacity: [0.08, 0.12, 0.08]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* 3. Radial Glow Pulse */}
      <motion.div 
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 70% 50%, rgba(245, 158, 11, 0.15) 0%, transparent 50%)'
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* 4. Enhanced Particle System - Small Sparks */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {particles.map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute rounded-full bg-amber-400"
            style={{
              width: Math.random() * 3 + 1 + "px",
              height: Math.random() * 3 + 1 + "px",
              filter: 'blur(0.5px)',
              boxShadow: '0 0 8px rgba(251, 191, 36, 0.8)'
            }}
            initial={{
              x: Math.random() * 100 + "%",
              y: "110%",
              opacity: 0,
            }}
            animate={{
              y: ["-10%", "-10%"],
              x: [
                `${Math.random() * 100}%`,
                `${Math.random() * 100}%`,
              ],
              opacity: [0, 0.8, 1, 0.6, 0],
              scale: [0.3, 1.5, 1.2, 0.8, 0.3]
            }}
            transition={{
              duration: Math.random() * 6 + 8,
              repeat: Infinity,
              ease: "easeOut",
              delay: Math.random() * 8,
            }}
          />
        ))}
      </div>

      {/* 5. Large Glowing Embers */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {embers.map((_, i) => (
          <motion.div
            key={`ember-${i}`}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 12 + 6 + "px",
              height: Math.random() * 12 + 6 + "px",
              background: 'radial-gradient(circle, rgba(251, 191, 36, 1) 0%, rgba(245, 158, 11, 0.4) 70%, transparent 100%)',
              filter: 'blur(1px)',
              boxShadow: '0 0 20px rgba(251, 191, 36, 0.6)'
            }}
            initial={{
              x: Math.random() * 100 + "%",
              y: "120%",
              opacity: 0,
            }}
            animate={{
              y: "-20%",
              x: [
                `${Math.random() * 100}%`,
                `${Math.random() * 100 + (Math.random() > 0.5 ? 5 : -5)}%`,
              ],
              opacity: [0, 0.4, 0.8, 0.6, 0],
              scale: [0.5, 1.3, 1, 0.7]
            }}
            transition={{
              duration: Math.random() * 8 + 10,
              repeat: Infinity,
              ease: [0.4, 0.0, 0.2, 1],
              delay: Math.random() * 6,
            }}
          />
        ))}
      </div>

      {/* 6. Ambient Light Streaks */}
      <motion.div
        className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-transparent via-amber-500/20 to-transparent z-5"
        animate={{
          opacity: [0, 0.5, 0],
          x: [0, 50, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      {/* --- MAIN CONTENT CONTAINER --- */}
      <div className="relative z-20 container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center md:justify-between justify-center h-full">
        
        {/* LEFT: Typography */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left space-y-4 md:space-y-6 pt-8 md:pt-0">
          
          {/* Accent Line with Glow */}
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ 
              width: "80px",
              opacity: 1
            }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
            className="h-1 bg-amber-500 mb-1 md:mb-2 relative mx-auto md:mx-0"
            style={{
              boxShadow: '0 0 20px rgba(245, 158, 11, 0.6)'
            }}
          >
            <motion.div
              className="absolute inset-0 bg-amber-400"
              animate={{
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Title with Character Animation */}
          <motion.h1
            custom={1}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter text-white leading-[0.9] relative"
          >
            <motion.span
              animate={{
                textShadow: [
                  '0 0 20px rgba(255, 255, 255, 0.3)',
                  '0 0 30px rgba(255, 255, 255, 0.5)',
                  '0 0 20px rgba(255, 255, 255, 0.3)',
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Contact
            </motion.span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-500">Us</span>
          </motion.h1>

          {/* Tagline with Stagger */}
          <motion.p
            custom={2}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-base sm:text-lg md:text-2xl text-slate-400 font-light max-w-md px-4 md:px-0"
          >
            Precision engineering meets heavy lifting. <br />
            <motion.span 
              className="text-amber-500 font-medium"
              animate={{
                textShadow: [
                  '0 0 10px rgba(245, 158, 11, 0)',
                  '0 0 20px rgba(245, 158, 11, 0.4)',
                  '0 0 10px rgba(245, 158, 11, 0)',
                ]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            >
              We're here to support your operations.
            </motion.span>
          </motion.p>
        </div>

        {/* RIGHT: Enhanced Crane/Hook Visualization */}
        <div className="w-full md:w-1/2 h-[300px] sm:h-[350px] md:h-full flex items-center justify-center md:justify-end relative mt-6 md:mt-0 pointer-events-none">
          <motion.div
            initial={{ y: -100, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative w-[200px] h-[300px] sm:w-[250px] sm:h-[350px] md:w-[450px] md:h-[600px]"
          >
            {/* Dramatic Swaying Animation */}
            <motion.div
              animate={{ 
                y: [0, 25, 0],
                rotate: [-2, 2, -2],
                x: [-5, 5, -5]
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-full h-full relative"
              style={{
                filter: 'drop-shadow(0 25px 50px rgba(0, 0, 0, 0.9))'
              }}
            >
              {/* Glowing Aura Behind Hook */}
              <motion.div
                className="absolute inset-0 z-0"
                animate={{
                  opacity: [0.2, 0.4, 0.2],
                  scale: [0.95, 1.05, 0.95]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  background: 'radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, transparent 70%)',
                  filter: 'blur(40px)'
                }}
              />

              <svg viewBox="0 0 400 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full relative z-10">
                <defs>
                  <linearGradient id="metal-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#475569" />
                    <stop offset="50%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                  <linearGradient id="cable-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#94a3b8" />
                    <stop offset="100%" stopColor="#475569" />
                  </linearGradient>
                  <pattern id="hazard-stripes" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <rect width="20" height="40" transform="translate(0,0)" fill="#f59e0b" />
                    <rect width="20" height="40" transform="translate(20,0)" fill="#000000" opacity="0.9" />
                  </pattern>
                  <filter id="metal-shine">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
                    <feOffset dx="2" dy="2" result="offsetblur"/>
                    <feComponentTransfer>
                      <feFuncA type="linear" slope="0.5"/>
                    </feComponentTransfer>
                    <feMerge>
                      <feMergeNode/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                {/* Animated Cables with Gradient */}
                <motion.line 
                  x1="180" y1="0" x2="180" y2="150" 
                  stroke="url(#cable-gradient)" 
                  strokeWidth="5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <motion.line 
                  x1="220" y1="0" x2="220" y2="150" 
                  stroke="url(#cable-gradient)" 
                  strokeWidth="5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.1 }}
                />
                <line x1="180" y1="0" x2="220" y2="150" stroke="#475569" strokeWidth="2" opacity="0.4" />
                <line x1="220" y1="0" x2="180" y2="150" stroke="#475569" strokeWidth="2" opacity="0.4" />

                {/* Pulley Block with Enhanced Details */}
                <rect x="140" y="150" width="120" height="140" rx="4" fill="url(#metal-gradient)" stroke="#64748b" strokeWidth="3" filter="url(#metal-shine)" />
                
                {/* Animated Hazard Stripes */}
                <rect x="140" y="260" width="120" height="20" fill="url(#hazard-stripes)">
                  <animate attributeName="opacity" values="1;0.7;1" dur="2s" repeatCount="indefinite" />
                </rect>

                {/* Mechanical Center with Glow */}
                <circle cx="200" cy="200" r="30" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" opacity="0.6">
                  <animate attributeName="stroke-opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx="200" cy="200" r="25" fill="#1e293b" stroke="#64748b" strokeWidth="4" />
                
                {/* Corner Bolts */}
                <circle cx="155" cy="165" r="6" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="1" />
                <circle cx="245" cy="165" r="6" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="1" />
                <circle cx="155" cy="245" r="6" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="1" />
                <circle cx="245" cy="245" r="6" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="1" />

                {/* Hook Shaft with Highlight */}
                <path d="M 200 290 L 200 330" stroke="#e2e8f0" strokeWidth="14" strokeLinecap="round" />
                <path d="M 195 290 L 195 330" stroke="#f8fafc" strokeWidth="2" opacity="0.6" />
                
                {/* Main Hook with Metallic Finish */}
                <path 
                  d="M 200 330 C 200 380, 260 380, 260 440 C 260 500, 140 500, 140 420" 
                  stroke="#cbd5e1" 
                  strokeWidth="26" 
                  strokeLinecap="round"
                  fill="none"
                  filter="url(#metal-shine)"
                />
                {/* Hook Highlight */}
                <path 
                  d="M 200 330 C 200 380, 260 380, 260 440 C 260 490, 160 495, 145 425" 
                  stroke="#f1f5f9" 
                  strokeWidth="4" 
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.5"
                />
                {/* Hook Shadow */}
                <path 
                  d="M 200 335 C 200 385, 260 385, 260 445 C 260 505, 140 505, 140 425" 
                  stroke="#000000" 
                  strokeWidth="26" 
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.4"
                />
              </svg>
            </motion.div>
          </motion.div>
        </div>

      </div>

      {/* Enhanced Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent z-20 pointer-events-none" />
    </section>

    
  );
};

export default ContactBanner;