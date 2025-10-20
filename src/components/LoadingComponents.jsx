import React from 'react';

const LoadingSpinner = ({ size = 'medium', color = 'gold' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  };

  const colorClasses = {
    gold: 'border-gold',
    white: 'border-white',
    navy: 'border-navy'
  };

  return (
    <div className={`${sizeClasses[size]} ${colorClasses[color]} border-2 border-t-transparent rounded-full animate-spin`}></div>
  );
};

const LoadingDots = ({ color = 'gold' }) => {
  const dotColor = color === 'gold' ? 'bg-gold' : color === 'white' ? 'bg-white' : 'bg-navy';
  
  return (
    <div className="flex space-x-1">
      <div className={`w-2 h-2 ${dotColor} rounded-full animate-bounce`} style={{ animationDelay: '0ms' }}></div>
      <div className={`w-2 h-2 ${dotColor} rounded-full animate-bounce`} style={{ animationDelay: '150ms' }}></div>
      <div className={`w-2 h-2 ${dotColor} rounded-full animate-bounce`} style={{ animationDelay: '300ms' }}></div>
    </div>
  );
};

const PageLoader = () => {
  return (
    <div className="fixed inset-0 bg-navy/95 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="text-center">
        <div className="mb-4">
          <LoadingSpinner size="large" color="gold" />
        </div>
        <p className="text-ivory text-lg font-medium">Loading Safari Adventures...</p>
        <LoadingDots color="gold" />
      </div>
    </div>
  );
};

const ButtonLoader = ({ text = "Loading..." }) => {
  return (
    <div className="flex items-center space-x-2">
      <LoadingSpinner size="small" color="white" />
      <span>{text}</span>
    </div>
  );
};

export { LoadingSpinner, LoadingDots, PageLoader, ButtonLoader };
export default LoadingSpinner;