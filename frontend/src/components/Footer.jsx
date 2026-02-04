import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import logo from "../assets/alpha-logo.png";

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    // GSAP removed - no-op
  }, []);
  return (
    <div ref={footerRef} className="w-full bg-[#f5f5f5] py-10 px-4">
      <footer className="relative max-w-6xl lg:max-w-7xl mx-auto">

        {/* Black card */}
        <div className="bg-[#050505] text-white rounded-[32px] shadow-[0_18px_40px_rgba(0,0,0,0.45)] px-6 sm:px-8 md:px-10 lg:px-14 py-8 sm:py-9 lg:py-10">

          {/* GRID with adjusted spacing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr] gap-6 sm:gap-8 lg:gap-8 xl:gap-10">

            {/* LEFT — Logo + tagline */}
            <div className="sm:col-span-2 lg:col-span-1">
              <img
                src={logo}
                alt="Company Logo"
                className="w-[200px] sm:w-[245px] h-[75px] sm:h-[90px] mb-1"
              />
              <p className="text-xs sm:text-sm text-gray-200 max-w-[260px]">
                Reliable Crane Manufacturing Since 2016
              </p>
            </div>

            {/* QUICK LINKS */}
            <div className="ml-0 sm:ml-11 lg:ml-11">
              <h3 className="text-sm sm:text-base font-semibold mb-3 sm:mb-4">
                Quick Links
              </h3>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                <li><Link to="/about" className="hover:text-[#F57C00] transition-colors duration-300">About Us</Link></li>
                <li><Link to="/projects" className="hover:text-[#F57C00] transition-colors duration-300">Projects</Link></li>
                <li><Link to="/cranes-equipment" className="hover:text-[#F57C00] transition-colors duration-300">Cranes &amp; Equipment</Link></li>
                <li><Link to="/gallery" className="hover:text-[#F57C00] transition-colors duration-300">Gallery</Link></li>
                <li><Link to="/contact" className="hover:text-[#F57C00] transition-colors duration-300">Contact</Link></li>
              </ul>
            </div>

            {/* SERVICES */}
            <div>
              <h3 className="text-sm sm:text-base font-semibold mb-3 sm:mb-4">
                Services
              </h3>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                <li>Crane Manufacturing</li>
                <li>Installation &amp; Commissioning</li>
                <li>Maintenance &amp; Support</li>
                <li>Custom Crane Solutions</li>
              </ul>
            </div>

            {/* CONTACT */}
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="text-sm sm:text-base font-semibold mb-3 sm:mb-4">
                Contact Us
              </h3>
              <ul className="space-y-3 sm:space-y-3.5 text-xs sm:text-sm">
                <li className="flex items-start gap-3 group">
                  <MapPin className="w-4 h-4 sm:w-[18px] sm:h-[18px] mt-0.5 text-[#F57C00] flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:animate-pulse" />
                  <a
                    href="https://www.google.com/maps/place/Chennai,+Tamil+Nadu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F57C00] transition-colors duration-300"
                  >
                    Chennai, Tamil Nadu, India
                  </a>
                </li>
                <li className="flex items-center gap-3 group">
                  <Phone className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#F57C00] flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                  <span className="group-hover:text-[#F57C00] transition-colors duration-300">+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3 group">
                  <Mail className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#F57C00] flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1" />
                  <span className="group-hover:text-[#F57C00] transition-colors duration-300">alphacranes@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-7 sm:pt-8 lg:pt-9" />
        </div>

        {/* COPYRIGHT PILL – slimmer & closer to reference */}
        <div className="absolute left-1/2 -translate-x-1/2 translate-y-[20%] sm:translate-y-[25%] bottom-0 w-[90%] sm:w-auto flex justify-center">
          <div
            className="
              bg-white
              text-[9px] sm:text-[10px] md:text-[11px]
              text-gray-400
              px-4 sm:px-6 md:px-8 lg:px-10
              py-1.5 sm:py-1.5 md:py-2
              rounded-full
              shadow-[0_4px_12px_rgba(0,0,0,0.22)]
              text-center
              tracking-[0.06em] sm:tracking-[0.08em]
            "
          >
            © 2025 ALPHA ENGINEERING. All Rights Reserved.
          </div>
        </div>

      </footer>
    </div>
  );
};

export default Footer;