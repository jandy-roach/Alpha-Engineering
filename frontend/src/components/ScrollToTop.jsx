import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    // On pathname change, if there's a hash, scroll to the element, otherwise scroll to top
    if (location.hash) {
      const id = location.hash.replace('#', '');
      // allow the new page to render
      const scrollToHash = () => {
        const el = document.getElementById(id);
        if (el) {
          const header = document.querySelector('nav') || document.querySelector('header');
          const offset = header ? header.offsetHeight + 12 : 80;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        } else {
          // fallback to top if element not found
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      };

      // Delay may be provided in location.state (e.g., 80ms) to wait for heavy sections to mount
      const delay = (location && location.state && location.state.scrollDelay) || 50;
      const idTimer = setTimeout(scrollToHash, delay);
      return () => clearTimeout(idTimer);
    }

    // No hash: scroll to top (instant)
    window.scrollTo({ top: 0, left: 0 });
  }, [location.pathname, location.hash]);

  return null;
}
