import React, { useRef } from "react";
import video from "../../assets/Alpha-Engineering-video2.mp4";
import QualityStatsSection from "./QualityStatsSection";
import BrochureSection from "./BrochureSection";
import FeedbackSection from "./FeedbackSection";
import IntroSection from "./IntroSection";
import ContactBanner from "../ContactUs/ContactBanner";

const VB = () => {
  const sectionRef = useRef(null);

  return (
    <>
      <section ref={sectionRef} className="relative w-full h-screen overflow-hidden">
        {/* Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={video} type="video/mp4" />
        </video>

        {/* Optional dark overlay to make navbar text visible */}
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />
      </section>
      
      <IntroSection/>
      <FeedbackSection />
      <BrochureSection />
      <QualityStatsSection />
    </>
  );
};

export default VB;
