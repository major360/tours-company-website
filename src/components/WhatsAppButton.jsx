import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppButton = ({ page = 'home', tour = null }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const whatsappNumber = "+255716297736";
  
  // Dynamic messages based on page context
  const getContextualMessage = () => {
    const messages = {
      home: "🦁 Hi! I want to book my DREAM Tanzania Safari NOW! Can you help me get the best deal? 🌍",
      about: "Hi! I read about SafariVista Adventures and I'm impressed with your experience. Can you help me plan a safari?",
      tours: tour 
        ? `Hi! I'm interested in the "${tour}" tour. Can you provide more details and pricing?`
        : "Hi! I'm looking at your safari tours and would like to book something amazing. Can you help me choose?",
      gallery: "Hi! I saw your amazing gallery and I'm inspired to book a safari. Can you help me plan something special?",
      blog: "Hi! I read your blog and found it very helpful. Can you help me plan my Tanzania adventure?",
      contact: "Hi! I would like to inquire about safari packages. Can you help me?"
    };
    
    return messages[page] || messages.home;
  };

  const getTooltipText = () => {
    const tooltips = {
      home: "💬 Chat NOW for INSTANT Quotes!",
      about: "💬 Ask about our experience!",
      tours: "💬 Get tour details & pricing!",
      gallery: "💬 Plan your photo safari!",
      blog: "💬 Get travel advice!",
      contact: "💬 Quick WhatsApp chat!"
    };
    
    return tooltips[page] || tooltips.home;
  };
  
  const handleWhatsAppClick = () => {
    const message = getContextualMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  // Show tooltip briefly on page load for better user awareness
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 3000);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [page]);

  if (isMinimized) {
    return (
      <button
        onClick={() => setIsMinimized(false)}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-green-500 hover:bg-green-400 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center border-2 border-white"
        aria-label="Expand WhatsApp chat"
      >
        <MessageCircle className="text-white" size={20} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Main WhatsApp Button */}
      <div className="relative">
        <button
          onClick={handleWhatsAppClick}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="w-20 h-20 bg-green-500 hover:bg-green-400 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center group animate-bounce hover:animate-none border-4 border-white"
          aria-label="Contact us on WhatsApp"
        >
          <MessageCircle className="text-white group-hover:scale-125 transition-transform" size={32} />
          
          {/* Pulsing Ring */}
          <div className="absolute inset-0 rounded-full border-4 border-green-400 animate-ping opacity-75"></div>
        </button>

        {/* Minimize Button */}
        <button
          onClick={() => setIsMinimized(true)}
          className="absolute -top-1 -right-1 w-6 h-6 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center transition-colors duration-200"
          aria-label="Minimize WhatsApp button"
        >
          <X className="text-white" size={12} />
        </button>
        
        {/* Enhanced Tooltip */}
        <div className={`absolute right-full mr-3 px-4 py-3 bg-slate-800 text-ivory text-sm rounded-lg transition-all duration-300 whitespace-nowrap font-bold shadow-xl border border-slate-600 ${
          showTooltip ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'
        }`}>
          {getTooltipText()}
          <div className="absolute top-1/2 right-0 transform translate-x-full -translate-y-1/2 border-4 border-transparent border-l-slate-800"></div>
        </div>
      </div>

      {/* Chat Preview */}
      {page === 'home' && (
        <div className={`absolute bottom-24 right-0 w-80 bg-white rounded-lg shadow-2xl overflow-hidden transition-all duration-500 ${
          showTooltip ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}>
          {/* Header */}
          <div className="bg-green-500 px-4 py-3 flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <MessageCircle className="text-green-500" size={20} />
            </div>
            <div className="flex-1">
              <h4 className="text-white font-semibold">SafariVista Adventures</h4>
              <p className="text-green-100 text-sm">Typically replies instantly</p>
            </div>
          </div>
          
          {/* Message */}
          <div className="p-4">
            <div className="bg-gray-100 rounded-lg p-3 mb-3">
              <p className="text-gray-800 text-sm">
                🦁 Hi there! Ready for an amazing Tanzania safari? 
              </p>
              <p className="text-gray-800 text-sm mt-1">
                Click to chat with us for instant quotes and personalized recommendations!
              </p>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500 text-xs">Online now</span>
              <button
                onClick={handleWhatsAppClick}
                className="px-3 py-1 bg-green-500 text-white text-sm rounded-full hover:bg-green-600 transition-colors"
              >
                Start Chat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions for Tour Pages */}
      {page === 'tours' && (
        <div className="absolute bottom-24 right-0 flex flex-col space-y-2">
          <button
            onClick={() => {
              const message = "Hi! Can you send me a detailed itinerary for your most popular safari package?";
              const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
              window.open(whatsappUrl, '_blank');
            }}
            className="px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs rounded-full transition-colors whitespace-nowrap"
          >
            📋 Get Itinerary
          </button>
          <button
            onClick={() => {
              const message = "Hi! What are your current safari package prices and available dates?";
              const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
              window.open(whatsappUrl, '_blank');
            }}
            className="px-3 py-2 bg-purple-500 hover:bg-purple-600 text-white text-xs rounded-full transition-colors whitespace-nowrap"
          >
            💰 Check Prices
          </button>
          <button
            onClick={() => {
              const message = "Hi! I need a custom safari package. Can you help me design something special?";
              const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
              window.open(whatsappUrl, '_blank');
            }}
            className="px-3 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs rounded-full transition-colors whitespace-nowrap"
          >
            ✨ Custom Tour
          </button>
        </div>
      )}
    </div>
  );
};

export default WhatsAppButton;