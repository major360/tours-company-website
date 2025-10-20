import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const PageTransition = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Exit animation
    setIsExiting(true);
    setIsVisible(false);
    
    const exitTimer = setTimeout(() => {
      setIsExiting(false);
      // Enter animation
      const enterTimer = setTimeout(() => {
        setIsVisible(true);
      }, 50);
      
      return () => clearTimeout(enterTimer);
    }, 200);

    return () => clearTimeout(exitTimer);
  }, [location.pathname]);

  return (
    <div 
      className={`transform transition-all duration-500 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : isExiting
          ? 'opacity-0 -translate-y-4'
          : 'opacity-0 translate-y-4'
      }`}
    >
      {children}
    </div>
  );
};

// Hero section animation wrapper
export const HeroAnimation = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div 
      className={`transform transition-all duration-1000 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-8 scale-95'
      }`}
    >
      {children}
    </div>
  );
};

// Staggered list animation
export const StaggeredAnimation = ({ children, delay = 100 }) => {
  const [visibleItems, setVisibleItems] = useState([]);

  useEffect(() => {
    React.Children.forEach(children, (_, index) => {
      setTimeout(() => {
        setVisibleItems(prev => [...prev, index]);
      }, index * delay);
    });
  }, [children, delay]);

  return (
    <>
      {React.Children.map(children, (child, index) => (
        <div
          key={index}
          className={`transform transition-all duration-500 ease-out ${
            visibleItems.includes(index)
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: `${index * 50}ms` }}
        >
          {child}
        </div>
      ))}
    </>
  );
};

export default PageTransition;