import React from "react";
import background from "../../assets/Gemini_Generated_Image_t9u155t9u155t9u1 (1).png";

const Hero = () => {
  return (
    <section id="home" className="relative w-full min-h-[60vh] sm:h-screen flex items-center justify-center text-white">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={background}
          alt="Construction background"
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/30 sm:bg-black/20"></div>
      </div>

      {/* Text Section */}
      <div className="relative z-20 max-w-5xl text-center px-4 sm:px-6">
        
        {/* Main Heading with luxurious animation */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold leading-tight opacity-0 blur-sm scale-95 animate-luxuryFadeIn">
          <span className="inline-block text-[#FF6A00] animate-shimmer bg-gradient-to-r from-[#FF6A00] via-orange-400 to-[#FF6A00] bg-[length:200%_100%] bg-clip-text">
            Precision
          </span>{" "}
          Engineering in Material Handling System.
        </h1>

        {/* Subheading with delayed animation */}
        <p className="mt-4 sm:mt-6 text-sm sm:text-lg md:text-xl font-medium text-white opacity-0 blur-sm translate-y-4 animate-luxuryFadeIn" style={{ animationDelay: '0.4s' }}>
          <span className="text-[#FF6A00] font-semibold animate-textGlow">Industrial-grade</span>{" "}
          cranes built with advanced fabrication —
          <span className="text-[#FF6A00] font-semibold px-2 animate-textGlow" style={{ animationDelay: '0.6s' }}>1T to 500T</span>
          capacity.
        </p>
      </div>

      <style jsx>{`
        @keyframes luxuryFadeIn {
          0% {
            opacity: 0;
            filter: blur(10px);
            transform: translateY(30px) scale(0.95);
          }
          100% {
            opacity: 1;
            filter: blur(0px);
            transform: translateY(0) scale(1);
          }
        }

        @keyframes shimmer {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes textGlow {
          0%, 100% {
            filter: drop-shadow(0 0 2px rgba(255, 106, 0, 0.5));
          }
          50% {
            filter: drop-shadow(0 0 8px rgba(255, 106, 0, 0.8));
          }
        }

        .animate-luxuryFadeIn {
          animation: luxuryFadeIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }

        .animate-textGlow {
          animation: textGlow 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero; 

