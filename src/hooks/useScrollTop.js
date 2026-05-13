import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Custom hook to scroll to the top of the page when the route changes
 * Useful for ensuring pages open at the top when navigating between routes
 */
export const useScrollTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top smoothly or instantly
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto' // Change to 'smooth' for smooth scrolling
    });
  }, [pathname]);
};

export default useScrollTop;
