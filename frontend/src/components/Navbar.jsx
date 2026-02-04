import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import logo from "../assets/alpha-logo.png";
import about from "../assets/aboutp.png";
import pp from "../assets/ppp.png";
import contact from "../assets/contactp.png";
import home from "../assets/homep.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const navRef = useRef(null);
  const navigate = useNavigate();

  // Navbar mount effects (no GSAP)
  useEffect(() => {
    // placeholder for mount side-effects (GSAP removed)
  }, []);

  // Listen to scroll events
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    {
      name: "Home",
      route: "/",
      preview: home,
      description: "Welcome to our homepage"
    },
    {
      name: "About us",
      route: "/about",
      preview: about,
      description: "Learn about our team"
    },
    {
      name: "Products & Projects",
      route: "/projects",
      preview: pp ,
      description: "Explore our work"
    },
    {
      name: "Contacts",
      route: "/contacts",
      preview: contact ,
      description: "Get in touch with us"
    }
  ];

  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (route) => {
    if (!route) return false;
    if (route === "/") return currentPath === "/" || currentPath === "/home";
    if (route === "/projects") return currentPath.startsWith("/projects");
    return currentPath === route;
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-in-out ${
          scrolled
            ? "bg-[#050608]/95 backdrop-blur-lg shadow-2xl py-3"
            : "bg-transparent py-6"
        }`}
        style={{
          boxShadow: scrolled 
            ? '0 10px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(255, 155, 48, 0.1)' 
            : 'none'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0 overflow-hidden">
              <img
                src={logo}
                alt="Logo"
                className={`w-auto transform transition-all duration-700 ease-out ${
                  scrolled 
                    ? "h-12 scale-95" 
                    : "h-16 scale-100"
                } hover:scale-110 cursor-pointer`}
                style={{
                  filter: scrolled 
                    ? 'drop-shadow(0 0 10px rgba(255, 155, 48, 0.4)) brightness(1.1)' 
                    : 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.3))',
                }}
                onClick={() => navigate("/")}
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8 xl:space-x-12">
              {menuItems.map((item, index) => (
                <div
                  key={index}
                  className="relative group"
                  onMouseEnter={() => setHoveredItem(item.name)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <Link
                    to={item.route}
                    className="relative text-white text-base font-medium tracking-wide py-2 px-2 block transition-all duration-300"
                  >
                    <span 
                      className={`relative z-10 inline-block transition-all duration-400 ${
                        isActive(item.route) 
                          ? 'text-[#ff9b30]' 
                          : 'group-hover:text-[#ff9b30]'
                      } group-hover:tracking-wider`}
                    >
                      {item.name}
                    </span>
                    
                    {/* Animated underline */}
                    <span 
                      className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#ff9b30] to-[#ffb960] transition-all duration-500 ease-out ${
                        isActive(item.route) 
                          ? 'w-3/4' 
                          : 'w-0 group-hover:w-full'
                      }`}
                      style={{
                        boxShadow: isActive(item.route) || hoveredItem === item.name
                          ? '0 0 10px rgba(255, 155, 48, 0.6)'
                          : 'none'
                      }}
                    />
                  </Link>

                  {/* Hover Preview Card */}
                  <div
                    className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-4 transition-all duration-500 ease-out ${
                      hoveredItem === item.name
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 -translate-y-4 pointer-events-none'
                    }`}
                    style={{
                      transitionDelay: hoveredItem === item.name ? '300ms' : '0ms'
                    }}
                  >
                    <div className="relative bg-gradient-to-br from-[#0a0c0f] to-[#050608] rounded-xl overflow-hidden shadow-2xl border border-[#ff9b30]/20"
                      style={{
                        width: '280px',
                        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8), 0 0 20px rgba(255, 155, 48, 0.2)'
                      }}
                    >
                      {/* Arrow pointer */}
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#0a0c0f] rotate-45 border-l border-t border-[#ff9b30]/20" />
                      
                      {/* Preview Image */}
                      <div className="relative h-40 overflow-hidden">
                        <img
                          src={item.preview}
                          alt={item.name}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c0f] via-transparent to-transparent opacity-80" />
                      </div>
                      
                      {/* Content */}
                      <div className="p-4">
                        <h3 className="text-white font-semibold text-lg mb-1 tracking-wide">
                          {item.name}
                        </h3>
                        <p className="text-gray-400 text-sm">
                          {item.description}
                        </p>
                      </div>
                      
                      {/* Glow effect */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{
                          background: 'radial-gradient(circle at center, rgba(255, 155, 48, 0.1) 0%, transparent 70%)'
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white focus:outline-none p-2 transition-all duration-300 hover:scale-110 active:scale-95 relative"
                aria-label="Toggle menu"
              >
                <div className="relative">
                  <svg
                    className="h-7 w-7 transition-all duration-300"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    style={{
                      filter: mobileMenuOpen 
                        ? 'drop-shadow(0 0 8px rgba(255, 155, 48, 0.8))' 
                        : 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))'
                    }}
                  >
                    {mobileMenuOpen ? (
                      <path d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                  {mobileMenuOpen && (
                    <div className="absolute inset-0 animate-ping opacity-75">
                      <svg
                        className="h-7 w-7"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                        stroke="#ff9b30"
                      >
                        <path d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed left-0 w-full bg-gradient-to-b from-[#050608]/98 via-[#0a0c0f]/98 to-[#050608]/98 backdrop-blur-xl z-40 lg:hidden transition-all duration-700 ease-in-out overflow-hidden ${
          mobileMenuOpen
            ? "max-h-screen opacity-100"
            : "max-h-0 opacity-0"
        }`}
        style={{
          top: scrolled ? '4.5rem' : '6rem',
          boxShadow: mobileMenuOpen 
            ? '0 20px 60px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 155, 48, 0.2)' 
            : 'none'
        }}
      >
        <div className="px-6 py-6 space-y-2">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.route}
              onClick={() => setMobileMenuOpen(false)}
              className="group relative block transition-all duration-500 active:scale-95"
              style={{
                transitionDelay: mobileMenuOpen ? `${index * 80}ms` : '0ms',
                opacity: mobileMenuOpen ? 1 : 0,
                transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(-20px)'
              }}
            >
              <div className={`flex items-center space-x-4 p-4 rounded-lg border transition-all duration-500 ${
                isActive(item.route)
                  ? 'bg-gradient-to-r from-[#ff9b30]/10 to-transparent border-[#ff9b30]/30'
                  : 'bg-transparent border-gray-800/50 hover:border-[#ff9b30]/30 hover:bg-[#ff9b30]/5'
              }`}>
                {/* Mini Preview Image */}
                <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden ring-2 ring-gray-800 group-hover:ring-[#ff9b30]/50 transition-all duration-500">
                  <img
                    src={item.preview}
                    alt={item.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                
                {/* Text Content */}
                <div className="flex-1 min-w-0">
                  <h3 className={`text-lg font-semibold tracking-wide transition-all duration-500 ${
                    isActive(item.route)
                      ? 'text-[#ff9b30]'
                      : 'text-white group-hover:text-[#ff9b30] group-hover:translate-x-2'
                  }`}>
                    {item.name}
                  </h3>
                  <p className="text-gray-400 text-sm mt-1 group-hover:text-gray-300 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
                
                {/* Arrow Icon */}
                <svg
                  className={`w-5 h-5 flex-shrink-0 transition-all duration-500 ${
                    isActive(item.route)
                      ? 'text-[#ff9b30] translate-x-1'
                      : 'text-gray-600 group-hover:text-[#ff9b30] group-hover:translate-x-2'
                  }`}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;