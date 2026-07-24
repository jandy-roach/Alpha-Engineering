import React, { useRef } from "react";
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from "framer-motion"; 
import profilePhoto from '../../assets/Business-man-removedbg.png';
import { products } from "../Products&Projects/data/products";

const IMAGE_SETTINGS = {
  scale: 1.2,
  xOffset: "0%",
  yOffset: "5%",
};



// ==========================================
// MAIN COMPONENT
// ==========================================

const IntroSection = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yMove = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 1], [1, -1]), { stiffness: 100, damping: 30 });

  return (
    <section 
      className="w-full min-h-screen flex items-center justify-center bg-white p-4 md:p-8 lg:p-20 overflow-hidden relative"
      id="intro-section"
    >
      {/* Background Effect Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-32 -translate-y-32" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-x-32" />
        <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
      </div>
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px", amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        style={{ 
          y: yMove, 
          rotateX: window.innerWidth > 768 ? rotateX : 0,
          transformStyle: "preserve-3d",
          willChange: "transform"
        }}
        className="relative z-10 w-full max-w-[1100px] bg-[#0b0b0b] rounded-[40px] shadow-[0_20px_60px_-15px_rgba(0,0,0,1)] overflow-hidden group border border-white/5"
      >
        
        {/* Elegant Gradient Mesh Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(43,123,211,0.15),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(243,122,31,0.12),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03),transparent_60%)]" />
        </div>

        <div className="flex flex-col md:flex-row min-h-[550px]">
          
          {/* =======================
              LEFT COLUMN: PHOTO
             ======================= */}
          <div className="w-full md:w-[45%] relative min-h-[400px] md:min-h-full flex items-center justify-center p-8 overflow-hidden">
            
            {/* Abstract Background Shape */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 0.05 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="absolute -left-20 top-1/2 -translate-y-1/2 w-80 h-80 bg-[#f37a1f] rounded-full blur-3xl"
            />

            {/* Main Image Container - Tilted Card Style */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative w-full max-w-[320px]"
              style={{ perspective: "1000px" }}
            >
              {/* Card with Image */}
              <motion.div
                whileHover={{ scale: 1.02, rotateY: 2 }}
                transition={{ duration: 0.3 }}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl"
              >
                {/* Thin Border Frame */}
                <div className="absolute inset-0 border-2 border-white/10 rounded-2xl z-10 pointer-events-none" />
                
                {/* Image */}
                <img
                  src={profilePhoto}
                  alt="Lazer - Crane Manufacturer"
                  className="object-cover w-full h-full"
                  style={{
                    transform: `scale(${IMAGE_SETTINGS.scale}) translate(${IMAGE_SETTINGS.xOffset}, ${IMAGE_SETTINGS.yOffset})`,
                  }}
                />

                {/* Bottom Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Name Label Overlay */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="absolute bottom-0 left-0 right-0 p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#f37a1f] rounded-full animate-pulse" />
                    <div>
                      <p className="text-white font-bold text-xl">Lazer</p>
                      <p className="text-[#f37a1f] text-xs font-bold tracking-widest uppercase mb-0.5">Founder</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              
            </motion.div>

          </div>

          {/* =======================
              RIGHT COLUMN: TEXT
             ======================= */}
          <div className="w-full md:w-[55%] p-8 md:p-16 flex flex-col justify-center text-left relative z-30">
            
            {/* Small accent line */}
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="h-1 bg-[#f37a1f] mb-6 rounded-full"
            />

            {/* Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.4 }}
            >
              <h3 className="text-white text-2xl font-medium mb-1">
                Hello <span className="inline-block animate-wave">👋</span>,
              </h3>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
                I'm <span className="text-[#2b7bd3]">Lazer</span>
              </h2>
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Your <span className="text-[#f37a1f]">Trusted Crane</span> <br className="hidden md:block"/>
                <span className="text-[#f37a1f]">Manufacturer</span>
              </h2>
            </motion.div>

            {/* Paragraph */}
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="text-gray-300 text-base md:text-lg leading-relaxed mb-10 max-w-md"
            >
              We design and manufacture cranes built for <span className="text-[#f37a1f]">durability</span>, safety, and consistent heavy-duty performance. Our mission is to help industries lift smarter, safer, and more efficiently.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.4 }}
            >
              <NavigationButton>
                Explore Our Cranes
              </NavigationButton>
            </motion.div>

          </div>
        </div>
      </motion.div>
    </section>
  );
};

// ==========================================
// BUTTON COMPONENT
// ==========================================

const NavigationButton = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (Array.isArray(products) && products.length > 0) {
      const firstProduct = products[0];
      // pass the current location (including hash) so the product page can return here
      const returnTo = `${location.pathname}${location.hash || '#intro-section'}`;
      navigate(`/product/${firstProduct.slug}`, { state: { returnTo, scrollDelay: 80 } });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <button 
      onClick={handleClick}
      className="relative inline-flex items-center justify-center px-8 py-3.5 overflow-hidden group rounded bg-[#f37a1f] hover:bg-[#d66615] transition-colors duration-300 cursor-pointer"
      aria-label="Explore our crane products"
    >
      {/* Button Text */}
      <span className="relative z-10 text-white font-bold tracking-wide uppercase text-sm">
        {children}
      </span>
      
      {/* Arrow Icon that slides in */}
      <span className="relative z-10 ml-2 transform group-hover:translate-x-1 transition-transform duration-300">
        →
      </span>

      {/* Subtle Shine Animation */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-white/20 skew-x-12" />
    </button>
  );
};

export default IntroSection;