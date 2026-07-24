import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; 

/* 
  ----------------------------------------------------------------------
  ASSET IMPORTS
  Replace these with your actual local image paths.
  ----------------------------------------------------------------------
*/
import prof1 from '../../assets/fpro1.jpeg'; 
import prof2 from '../../assets/fpro2.jpeg'; 
import prof3 from '../../assets/fpro3.jpeg'; 

// const prof1 = "https://i.pravatar.cc/150?u=venkat";
// const prof2 = "https://i.pravatar.cc/150?u=anil";
// const prof3 = "https://i.pravatar.cc/150?u=bharathi";

/* 
  ----------------------------------------------------------------------
  DATA
  ----------------------------------------------------------------------
*/
const testimonials = [
  {
    id: 1,
    name: "Venkataraghulan V",
    role: "", 
    text: "Reliable cranes and excellent service. Every lift was smooth, safe, and perfectly executed.",
    image: prof1,
    highlight: false,
    alignmentClass: "lg:ml-32 lg:mr-auto", 
  },
  {
    id: 2,
    name: "Anil Gulecha",
    role: "",
    text: "Extremely professional team. Their cranes helped us complete our project ahead of schedule.",
    image: prof2,
    highlight: true, 
    alignmentClass: "lg:mr-auto lg:ml-8", 
  },
  {
    id: 3,
    name: "Bharathi Loganathan",
    role: "",
    text: "Strong, dependable, and high-quality cranes. We trust them for all our heavy-duty lifting requirements.",
    image: prof3,
    highlight: false,
    alignmentClass: "lg:ml-24", 
  },
];

/* 
  ----------------------------------------------------------------------
  ICONS
  ----------------------------------------------------------------------
*/
const QuoteIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-gray-300"
  >
    <path
      d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 7.55228 14.017 7V3H19.017C20.6739 3 22.017 4.34315 22.017 6V15C22.017 16.6569 20.6739 18 19.017 18H16.017V21H14.017ZM5.01697 21L5.01697 18C5.01697 16.8954 5.9124 16 7.01697 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H6.01697C5.46468 8 5.01697 7.55228 5.01697 7V3H10.017C11.6738 3 13.017 4.34315 13.017 6V15C13.017 16.6569 11.6738 18 10.017 18H7.01697V21H5.01697Z"
      fill="currentColor"
    />
  </svg>
);

/* 
  ----------------------------------------------------------------------
  ANIMATION VARIANTS
  ----------------------------------------------------------------------
*/
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: "easeOut" } 
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: -30, y: 20 },
  visible: (index) => ({ 
    opacity: 1, 
    x: 0, 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.4, 0, 0.2, 1],
      delay: index * 0.15
    } 
  }),
};

// Floating animation for cards
const floatingAnimation = (index) => ({
  y: [0, -8, 0],
  transition: {
    duration: 3 + (index * 0.3),
    repeat: Infinity,
    ease: "easeInOut",
    delay: index * 0.2,
  }
});

// Floating animation for decorative elements
const decorativeFloat = {
  y: [0, -15, 0],
  x: [0, 5, 0],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  }
};

const FeedbackSection = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-[#fcfcfc] py-10 md:py-14 overflow-hidden relative">
      {/* Decorative floating elements */}
      <motion.div 
        animate={decorativeFloat}
        className="absolute top-20 right-10 w-16 h-16 bg-orange-100 rounded-full opacity-30 blur-xl"
      />
      <motion.div 
        animate={{
          y: [0, 20, 0],
          x: [0, -10, 0],
          transition: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }
        }}
        className="absolute bottom-20 left-10 w-20 h-20 bg-orange-200 rounded-full opacity-20 blur-2xl"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          {/* 
            ------------------------
            LEFT COLUMN: TEXT & CTA
            ------------------------
          */}
          <div className="flex flex-col items-start space-y-6 max-w-lg ml-8 lg:ml-16">
            <motion.h2 
              variants={textVariants}
              className="text-3xl md:text-5xl font-bold text-black leading-tight tracking-tight"
            >
              What Our <br />
              Customers Says
            </motion.h2>

            <motion.p 
              variants={textVariants}
              className="text-gray-600 text-sm md:text-base leading-relaxed max-w-sm"
            >
              We take pride in delivering cranes that are safe, durable, and built
              to perform. <br />
              Here's what our clients say about working with us.
            </motion.p>

            <motion.div variants={textVariants} className="pt-2">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/projects#client-review')}
                className="bg-gradient-to-r from-[#ff8a00] to-[#f3701f] text-white text-sm font-medium py-2.5 px-7 rounded-full shadow-lg shadow-orange-500/30 transition-shadow duration-300 hover:shadow-orange-500/50 cursor-pointer"
              >
                View More
              </motion.button>
            </motion.div>
          </div>

          {/* 
            ------------------------
            RIGHT COLUMN: CARDS
            ------------------------
          */}
          <div className="flex flex-col space-y-3 lg:space-y-4 relative mt-6 lg:mt-0 lg:-ml-16">
            {testimonials.map((item, index) => (
              <motion.div
                key={item.id}
                custom={index}
                variants={cardVariants}
                animate={floatingAnimation(index)}
                whileHover={{ 
                  y: -6, 
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" 
                }}
                className={`
                  relative bg-white p-4 rounded-xl shadow-md border border-gray-100 
                  w-full max-w-[400px] flex items-start gap-3 transition-all duration-300
                  ${item.alignmentClass}
                `}
              >
                {/* Orange Accent Bar for Middle Card */}
                {item.highlight && (
                  <div className="absolute left-0 top-2 bottom-2 w-[4px] bg-[#ff8a00] rounded-r-sm"></div>
                )}

                {/* Profile Image (Smaller) */}
                <div 
                  className="flex-shrink-0"
                >
                  <div className={`
                    h-12 w-12 rounded-full overflow-hidden border-2 
                    ${item.highlight ? 'border-[#ff8a00]' : 'border-gray-100'}
                  `}>
                    <img
                      src={item.image}
                      alt={`${item.name} profile`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                
                {/* Content */}
                <div className="flex-grow pt-0.5 pr-4">
                  <h3 className="font-bold text-gray-900 text-base leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-xs mt-1 leading-relaxed">
                    {item.text}
                  </p>
                </div>

                {/* Quote Icon Top Right */}
                <div 
                  className="absolute top-4 right-4 opacity-40"
                >
                  <QuoteIcon />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeedbackSection;