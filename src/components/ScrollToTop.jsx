import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrolled = window.pageYOffset;
      const maxHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrolled / maxHeight) * 100;
      
      setScrollProgress(progress);
      setIsVisible(scrolled > 300);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 group"
          aria-label="Scroll to top"
        >
          {/* Progress Ring */}
          <div className="relative">
            <svg className="w-14 h-14 transform -rotate-90" viewBox="0 0 36 36">
              <circle
                cx="18"
                cy="18"
                r="16"
                fill="none"
                className="stroke-current text-gray-300/20"
                strokeWidth="2"
              />
              <circle
                cx="18"
                cy="18"
                r="16"
                fill="none"
                className="stroke-current text-orange-500"
                strokeWidth="2"
                strokeDasharray="100"
                strokeDashoffset={100 - scrollProgress}
                style={{
                  transition: 'stroke-dashoffset 0.1s ease-out',
                }}
              />
            </svg>
            
            {/* Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 bg-white hover:bg-orange-50 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                <ChevronUp 
                  className="text-orange-600 group-hover:text-orange-700 transition-colors duration-200" 
                  size={20} 
                />
              </div>
            </div>
          </div>
        </button>
      )}
    </>
  );
};

export default ScrollToTop;