// components/ScrollToTop.tsx
import { useEffect } from "react";

const ScrollToTop = () => {
  useEffect(() => {
    const smoothScrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };

    smoothScrollToTop();
  }, []);

  return null;
};

export default ScrollToTop;
