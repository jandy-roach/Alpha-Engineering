import { useLayoutEffect } from "react";
import { gsap } from "gsap";

export const useGsapFadeIn = (ref) => {
  useLayoutEffect(() => {
    if (ref.current) {
      gsap.from(ref.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      });
    }
  }, [ref]);
};

export const useGsapStaggerList = (ref) => {
  useLayoutEffect(() => {
    if (ref.current) {
      const items = ref.current.querySelectorAll('[data-stagger-item]');
      if (items.length > 0) {
        gsap.from(items, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
        });
      }
    }
  }, [ref]);
};
