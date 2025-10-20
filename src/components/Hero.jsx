import React from 'react';
import { ArrowRight, Star, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2092&q=80')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center px-4">
        <div className="max-w-4xl mx-auto mt-8">
          {/* Trust Badges */}
          <div className="flex items-center justify-center space-x-6 mb-6">
            <div className="flex items-center space-x-1 text-gold bg-navy/80 px-4 py-2 rounded-full">
              <Star className="fill-current" size={16} />
              <span className="text-sm font-bold">4.9/5 ⭐ 500+ Reviews</span>
            </div>
            <div className="flex items-center space-x-1 text-gold bg-navy/80 px-4 py-2 rounded-full">
              <Users size={16} />
              <span className="text-sm font-bold">🎉 10,000+ Happy Travelers</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold text-ivory mb-6 leading-tight">
            🌍 Book Your Dream
            <span className="text-gold block">Tanzania Safari Today!</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-ivory/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            🔥 <strong>LIMITED TIME OFFER!</strong> Experience the Big Five, breathtaking landscapes, and authentic Maasai culture. 
            <span className="text-gold font-semibold"> Book now and save 20%!</span> Don't miss out on the adventure of a lifetime.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="px-10 py-5 bg-gold text-navy rounded-full font-bold text-xl hover:scale-105 hover:bg-yellow-400 transition-all duration-300 flex items-center space-x-3 shadow-2xl">
              <span>🦁 View Our Tours</span>
              <ArrowRight size={24} />
            </button>
            <button className="px-10 py-5 border-3 border-gold text-gold bg-navy/80 backdrop-blur-sm rounded-full font-bold text-xl hover:bg-gold hover:text-navy transition-all duration-300 shadow-xl hover:scale-105">
              📞 Call Us Now: +255716297736
            </button>
          </div>

          {/* Additional Trust Elements */}
          <div className="flex items-center justify-center space-x-8 mt-12 text-sm text-ivory/70">
            <span className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Licensed Tour Operator</span>
            </span>
            <span className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>TATO Certified</span>
            </span>
            <span className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>24/7 Support</span>
            </span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-ivory/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-ivory/70 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;