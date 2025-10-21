import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = ({ page = 'home', tour = null }) => {
  const whatsappNumber = "+255716297736";
  
  // Dynamic messages based on page context
  const getContextualMessage = () => {
    const messages = {
      home: "Hi! I want to book a Tanzania Safari. Can you help me?",
      about: "Hi! I read about SafariVista Adventures and would like to plan a safari.",
      tours: tour 
        ? `Hi! I'm interested in the "${tour}" tour. Can you provide more details?`
        : "Hi! I'm looking at your safari tours and would like to book something amazing.",
      gallery: "Hi! I saw your gallery and I'm inspired to book a safari. Can you help me?",
      blog: "Hi! I read your blog and would like to plan my Tanzania adventure.",
      contact: "Hi! I would like to inquire about safari packages."
    };
    
    return messages[page] || messages.home;
  };
  
  const handleWhatsAppClick = () => {
    const message = getContextualMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Simple WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="w-16 h-16 bg-green-500 hover:bg-green-400 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group border-2 border-white"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="text-white group-hover:scale-110 transition-transform" size={28} />
      </button>
    </div>
  );
};

export default WhatsAppButton;