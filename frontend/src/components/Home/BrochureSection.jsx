import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
// Import your laptop image here
import laptopImage from '../../assets/bro-lap.png';

// Place your brochure.pdf in the /public folder
// The component will try to download from /brochure.pdf
const BROCHURE_PATH = '/brochure.pdf';

const BrochureSection = () => {
  const [downloadState, setDownloadState] = useState('idle'); // idle, downloading, success
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-100px', amount: 0.3 });

  const handleDownload = () => {
    setDownloadState('downloading');

    // Create download link
    const link = document.createElement('a');
    link.href = BROCHURE_PATH;
    link.download = 'company-brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Simulate download animation
    setTimeout(() => {
      setDownloadState('success');
      // Reset after 2 seconds
      setTimeout(() => {
        setDownloadState('idle');
      }, 2000);
    }, 1500);
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 lg:pt-32">
      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative max-w-7xl mx-auto bg-gradient-to-br from-[#0b0b0b] to-[#1a1a1a] rounded-2xl lg:rounded-[1.75rem] overflow-hidden lg:overflow-visible shadow-2xl"
      >
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-6 items-center p-8 sm:p-10 lg:p-10 xl:p-12">
          {/* Left Column - Text Content */}
          <div className="relative z-10 space-y-5 sm:space-y-6 lg:space-y-4 text-center lg:text-left">
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl sm:text-3xl lg:text-3xl xl:text-4xl font-bold text-white leading-tight lg:whitespace-nowrap"
            >
              Your Project. Our Expertise.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-gray-400 text-xs sm:text-sm lg:text-sm leading-relaxed max-w-lg mx-auto lg:mx-0"
            >
              Get the complete brochure with detailed specifications, load charts, safety features, and manufacturing standards.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex justify-center lg:justify-start"
            >
              <motion.button
                onClick={handleDownload}
                disabled={downloadState !== 'idle'}
                whileHover={downloadState === 'idle' ? { scale: 1.05, y: -2 } : {}}
                whileTap={downloadState === 'idle' ? { scale: 0.98 } : {}}
                className="relative px-6 py-3 sm:px-7 sm:py-3.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm sm:text-base font-semibold rounded-full shadow-lg hover:shadow-orange-500/50 transition-all duration-300 disabled:opacity-90 disabled:cursor-not-allowed overflow-hidden group"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
                
                <span className="relative flex items-center gap-2">
                  {downloadState === 'idle' && (
                    <>
                      Download Brochure
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </>
                  )}
                  
                  {downloadState === 'downloading' && (
                    <>
                      Downloading...
                      <motion.svg
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </motion.svg>
                    </>
                  )}
                  
                  {downloadState === 'success' && (
                    <>
                      Downloaded!
                      <motion.svg
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </motion.svg>
                    </>
                  )}
                </span>
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column - Laptop Image */}
          <div className="relative lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:-translate-y-[65%] lg:-translate-x-6 xl:-translate-x-8 flex justify-center lg:justify-end -mb-8 sm:-mb-12 lg:mb-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.8, rotate: -5 }}
              transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
              className="relative"
            >
              {/* Floating animation loop */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 1, 0, -1, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                <img
                  src={laptopImage}
                  alt="Laptop displaying brochure"
                  className="w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[480px] xl:max-w-[580px] h-auto object-contain rotate-0 lg:rotate-[-5deg] drop-shadow-2xl"
                />
                
                {/* Glow effect behind laptop */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-purple-500/20 blur-3xl opacity-50 -z-10" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Decorative gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/5 via-transparent to-purple-500/5 pointer-events-none" />
      </motion.div>
    </div>
  );
};

export default BrochureSection;