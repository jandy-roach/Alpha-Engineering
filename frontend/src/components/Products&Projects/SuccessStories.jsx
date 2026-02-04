import React, { useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

// --- 1. IMPORT ASSETS HERE ---
// Make sure these filenames match exactly what is in your folder
import craneVideo1 from '../../assets/crane-video.mp4';       // Original
import craneVideo2 from '../../assets/cranevideo-2.mp4';      // New
import hookVideo1 from '../../assets/hookcrane(1).mp4';       // New
import hookVideo2 from '../../assets/hookcrane(2).mp4';       // New

// --- 2. DATA (All 9 Projects with specific videos) ---
export const projectData = [
  // --- First 3 (Shown on Home Page) ---
  {
    id: 1,
    title: "Steel Rolling Mill Expansion",
    category: "Project Crane",
    capacity: "50 Tons",
    video: craneVideo1 // Plays crane-video.mp4
  },
  {
    id: 2,
    title: "Heavy Fabrication Facility",
    category: "Industrial Park",
    capacity: "50 Tons",
    video: craneVideo2 // Plays cranevideo-2.mp4
  },
  {
    id: 3,
    title: "Automotive Assembly Line",
    category: "Project Crane",
    capacity: "35 Tons",
    video: hookVideo1 // Plays hookcrane(1).mp4
  },
  
  // --- Next 6 (Shown on 'See More' page) ---
  {
    id: 4,
    title: "Shipyard Gantry System",
    category: "Marine",
    capacity: "100 Tons",
    video: hookVideo2 // Plays hookcrane(2).mp4
  },
  {
    id: 5,
    title: "Power Plant Turbine Lift",
    category: "Energy",
    capacity: "80 Tons",
    video: craneVideo2 // Reusing cranevideo-2
  },
  {
    id: 6,
    title: "Warehouse Logistics",
    category: "Logistics",
    capacity: "10 Tons",
    video: hookVideo1 // Reusing hookcrane(1)
  },
  {
    id: 7,
    title: "Chemical Plant Safety",
    category: "Hazardous",
    capacity: "25 Tons",
    video: craneVideo1 // Reusing crane-video
  },
  {
    id: 8,
    title: "Railway Workshop",
    category: "Infrastructure",
    capacity: "60 Tons",
    video: hookVideo2 // Reusing hookcrane(2)
  },
  {
    id: 9,
    title: "Aerospace Hangar",
    category: "Aviation",
    capacity: "15 Tons",
    video: craneVideo2 // Reusing cranevideo-2
  }
];

// --- 3. CARD COMPONENT (Reused) ---
const ProjectCard = ({ videoSrc, title, category, capacity }) => {
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(err => console.error("Play error:", err));
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div 
      className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col h-full border border-slate-100 cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative w-full h-64 bg-slate-200 overflow-hidden">
        {/* Video Element */}
        <video
          ref={videoRef}
          src={videoSrc}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          muted
          loop
          playsInline
        />
        
        {/* Badges */}
        <div className="absolute bottom-4 left-4 flex gap-2 z-10 pointer-events-none">
          <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            {capacity}
          </span>
          <span className="bg-white text-slate-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm border border-slate-200">
            {category}
          </span>
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-slate-900 font-bold text-lg mb-2 group-hover:text-orange-600 transition-colors">
          {title}
        </h3>
        <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
          Advanced heavy lifting solution engineered for precision, safety, and high-efficiency operational requirements.
        </p>
      </div>
    </div>
  );
};

// --- 4. MAIN HOME SECTION (Default Export) ---
const SuccessStories = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // If loaded with the hash `#success-stories`, scroll smoothly into view
  useEffect(() => {
    if (location.hash === '#success-stories') {
      const el = document.getElementById('success-stories');
      if (el) {
        const header = document.querySelector('nav') || document.querySelector('header');
        const offset = header ? header.offsetHeight + 12 : 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  }, [location.hash]);

  // Only show the first 3 projects on the home page
  const firstThreeProjects = projectData.slice(0, 3);

  return (
    <div id="success-stories" className="bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1 rounded-full border border-orange-300 bg-orange-50 text-orange-500 text-xs font-semibold mb-4 tracking-wide uppercase">
            Success Stories
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-2">
            On-Site Strength
          </h1>
          <p className="text-slate-500 text-sm md:text-base">
            Projects installed in real locations
          </p>
        </div>

        {/* Home Page Grid (3 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {firstThreeProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              category={project.category}
              capacity={project.capacity}
              videoSrc={project.video}
            />
          ))}
        </div>

        <div className="flex justify-end mt-8">
          <button 
            onClick={() => navigate('/all-projects', { state: { returnTo: `${location.pathname}${location.hash || '#success-stories'}`, scrollDelay: 80 } })}
            className="group flex items-center gap-2 px-6 py-2 rounded-full border border-orange-300 text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 font-medium text-sm shadow-sm"
          >
            See More
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- 5. NEW PAGE: ALL PROJECTS VIEW (Named Export) ---
export const AllProjectsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBack = () => {
    const returnTo = (location && location.state && location.state.returnTo) || '/#success-stories';
    const delay = (location && location.state && location.state.scrollDelay) || 0;
    navigate(returnTo, { state: { scrollDelay: delay } });
  };

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">All Success Stories</h1>
            <p className="text-slate-500 mt-2 text-sm">Explore our complete portfolio of heavy lifting solutions.</p>
          </div>
          <button 
            onClick={handleBack} 
            className="px-5 py-2 rounded-full border border-slate-300 text-slate-600 hover:bg-slate-800 hover:text-white transition-colors text-sm font-semibold"
          >
            ← Back to Home
          </button>
        </div>

        {/* Full Grid (All 9 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              category={project.category}
              capacity={project.capacity}
              videoSrc={project.video}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default SuccessStories;