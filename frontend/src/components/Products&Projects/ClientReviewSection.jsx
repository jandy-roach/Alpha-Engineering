import React, { useState, useEffect } from 'react';

const ClientReview = () => {
  const reviews = [
    {
      id: 1,
      name: "Jandy Roach",
      role: "Maintenance Lead",
      review: "“Outstanding after-sales support. Their service team responds within hours. Crane performance has been stable and safe from day one.”",
      color: "bg-[#EFECC5]", // Beige
    },
    {
      id: 2,
      name: "Marcus Thorne",
      role: "Site Manager",
      review: "“The installation process was seamless. The team handled everything professionally, and the crane operation is incredibly smooth.”",
      color: "bg-[#9BBCCB]", // Blue
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      role: "Operations Head",
      review: "“We have reduced downtime by 40% since switching to this crane system. The durability and build quality are unmatched in the industry.”",
      color: "bg-[#CBDCC1]", // Green
    },
    {
      id: 4,
      name: "David Kim",
      role: "Safety Inspector",
      review: "“Safety features are top-notch. The automated braking and load sensing systems give our operators complete peace of mind.”",
      color: "bg-[#EFECC5]",
    },
    {
      id: 5,
      name: "Sarah Jenkins",
      role: "Logistics Director",
      review: "“Efficient and powerful. It handles our heaviest loads with ease, and the precision controls make positioning materials effortless.”",
      color: "bg-[#9BBCCB]",
    },
    {
      id: 6,
      name: "Robert Chen",
      role: "Facility Manager",
      review: "“Great return on investment. The maintenance costs have been minimal compared to our previous equipment. Highly recommended.”",
      color: "bg-[#CBDCC1]",
    },
    {
      id: 7,
      name: "Emily Watson",
      role: "Production Lead",
      review: "“The ergonomic design of the controls has significantly reduced operator fatigue during long shifts. A game changer for us.”",
      color: "bg-[#EFECC5]",
    },
    {
      id: 8,
      name: "Michael Ross",
      role: "Chief Engineer",
      review: "“Robust engineering. We operate in a high-dust environment, and these cranes keep working without a hitch day after day.”",
      color: "bg-[#9BBCCB]",
    },
    {
      id: 9,
      name: "Lisa Wong",
      role: "Procurement Officer",
      review: "“From the initial quote to final installation, the customer service was exceptional. Transparency and quality at every step.”",
      color: "bg-[#CBDCC1]",
    },
    {
      id: 10,
      name: "James Miller",
      role: "Warehouse Super.",
      review: "“We doubled our loading speed thanks to the high-speed hoist system. It’s reliable, fast, and very easy to maintain.”",
      color: "bg-[#EFECC5]",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-slide Animation: Changes every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 10000); 

    return () => clearInterval(interval);
  }, [reviews.length]);

  // Function to determine the position class based on index
  const getCardStyle = (index) => {
    const len = reviews.length;
    
    // Calculate Circular Indices
    const prevIndex = (activeIndex - 1 + len) % len;
    const nextIndex = (activeIndex + 1) % len;

    if (index === activeIndex) {
      // CENTER CARD (Active)
      return "z-20 scale-100 opacity-100 translate-x-0 shadow-2xl blur-0 grayscale-0 pointer-events-auto"; 
    } else if (index === prevIndex) {
      // LEFT CARD (Previous)
      return "z-10 scale-90 opacity-70 -translate-x-[15%] md:-translate-x-[90%] blur-[1px] grayscale-[30%] pointer-events-none"; 
    } else if (index === nextIndex) {
      // RIGHT CARD (Next)
      return "z-10 scale-90 opacity-70 translate-x-[15%] md:translate-x-[90%] blur-[1px] grayscale-[30%] pointer-events-none"; 
    } else {
      // HIDDEN CARDS
      return "z-0 scale-75 opacity-0 translate-x-0 pointer-events-none"; 
    }
  };

  return (
    // CHANGED: Removed 'min-h-screen', reduced 'py-10' to 'py-8'
    <div id="client-review" className="w-full bg-white flex flex-col items-center justify-center py-8 font-sans overflow-hidden">
      
      {/* Title */}
      {/* CHANGED: Reduced 'mb-16' to 'mb-8' */}
      <h1 className="text-4xl md:text-[3.5rem] font-bold text-black mb-8 tracking-tight text-center px-4">
        Client’s Review
      </h1>

      {/* CAROUSEL CONTAINER */}
      {/* CHANGED: Adjusted height to fit cards tighter (h-[480px] md:h-[500px]) */}
      <div className="relative w-full max-w-[1200px] h-[480px] md:h-[520px] flex items-center justify-center">
        
        {reviews.map((item, index) => (
          <div
            key={item.id}
            className={`
              absolute top-2 md:top-4
              flex flex-col w-[300px] md:w-[340px] h-[440px] rounded-lg shadow-xl overflow-hidden 
              transition-all duration-1000 ease-in-out
              ${item.color}
              ${getCardStyle(index)}
            `}
          >
            {/* TOP WHITE SECTION */}
            <div className="bg-white h-[72%] w-full rounded-br-[180px] px-8 pt-10 flex flex-col items-center text-center relative z-0">
              
              <h3 className="text-gray-900 font-bold text-[1.1rem] leading-snug mb-5">
                Manufacturing Plant – <br />
                <span className="text-gray-700">Maintenance Lead</span>
              </h3>

              <p className="text-[#555] text-[0.9rem] md:text-[0.95rem] leading-[1.6] mb-6 font-medium line-clamp-4">
                {item.review}
              </p>

              {/* Stars */}
              <div className="flex gap-2 mt-auto pb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
            </div>

            {/* FLOATING AVATAR */}
            <div className="absolute top-[66%] left-8 z-20">
              <div className="w-[72px] h-[72px] rounded-full bg-[#F3EBD9] border-[4px] border-white flex items-center justify-center shadow-sm">
                 <UserIcon />
              </div>
            </div>

            {/* BOTTOM FOOTER SECTION */}
            <div className="h-[28%] w-full relative pl-[130px] flex flex-col justify-center pr-4">
              
              <div className="flex flex-col">
                <span className="text-black font-extrabold text-[1.1rem] leading-tight">
                  {item.name}
                </span>
                <span className="text-gray-800 text-[0.9rem] font-medium mt-1">
                  {item.role}
                </span>
              </div>

              {/* Responsive Quote Icon */}
              <div className="absolute bottom-5 right-6 opacity-80">
                <QuoteIcon />
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

/* --- ICONS --- */

const UserIcon = () => (
  <svg 
    width="36" 
    height="36" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="black" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const StarIcon = () => (
  <svg 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="#FFD700" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const QuoteIcon = () => (
  <svg 
    className="w-8 h-8 md:w-[55px] md:h-[55px] transition-all duration-300"
    viewBox="0 0 24 24" 
    fill="white" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
  </svg>
);

export default ClientReview;