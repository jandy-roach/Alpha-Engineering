import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export default function TestGsap() {
  const boxRef = useRef(null);

  useLayoutEffect(() => {
    // this runs after the component is mounted
    gsap.from(boxRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div
        ref={boxRef}
        className="px-8 py-4 rounded-lg shadow-lg bg-white text-xl font-semibold"
      >
        GSAP is working! 👋
      </div>
    </div>
  );
}
