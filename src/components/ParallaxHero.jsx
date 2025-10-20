import React, { useState, useEffect } from 'react';
import { ChevronDown, Play, Sparkles } from 'lucide-react';

const ParallaxHero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <section 
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark Overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/50"></div>
      
      {/* Additional gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy/60 via-transparent to-slate-900/60"></div>
      
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-gold/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-gold/5 to-transparent rounded-full animate-spin-slow"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          >
            <Sparkles 
              className="text-gold/30" 
              size={Math.random() * 20 + 10} 
            />
          </div>
        ))}
      </div>

      {/* Hero Content */}
      <div 
        className={`relative z-50 text-center px-6 max-w-6xl mx-auto transform transition-all duration-1500 ${
          mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        {/* Subtitle with Animation */}
        <div 
          className={`inline-flex items-center space-x-2 bg-gold/90 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-gold transform transition-all duration-1000 delay-300 shadow-lg ${
            mounted ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <Sparkles className="text-navy" size={16} />
          <span className="text-navy font-bold">Premium Safari Experiences</span>
        </div>

        {/* Main Heading with Staggered Animation */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-white mb-6 leading-tight drop-shadow-lg">
          <span 
            className={`inline-block transform transition-all duration-1000 delay-500 ${
              mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            Discover
          </span>
          <br />
          <span 
            className={`inline-block transform transition-all duration-1000 delay-700 text-gold drop-shadow-lg ${
              mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            Tanzania
          </span>
          <br />
          <span 
            className={`inline-block transform transition-all duration-1000 delay-900 ${
              mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            Like Never Before
          </span>
        </h1>

        {/* Description */}
        <p 
          className={`text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed transform transition-all duration-1000 delay-1100 drop-shadow-md ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          Embark on extraordinary safaris, conquer majestic Mount Kilimanjaro, 
          and relax on pristine Zanzibar beaches with our expertly crafted adventures.
        </p>

        {/* CTA Buttons */}
        <div 
          className={`flex flex-col sm:flex-row gap-6 justify-center items-center transform transition-all duration-1000 delay-1300 ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <button 
            onClick={() => document.getElementById('featured-tours')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-8 py-4 bg-gradient-to-r from-gold to-yellow-400 text-navy font-bold text-lg rounded-full hover:scale-105 transform transition-all duration-300 shadow-xl hover:shadow-gold/25 flex items-center space-x-2"
          >
            <span>Explore Our Tours</span>
            <div className="w-6 h-6 bg-navy/20 rounded-full flex items-center justify-center group-hover:rotate-90 transition-transform duration-300">
              <ChevronDown className="text-navy" size={16} />
            </div>
          </button>

          <button className="group px-8 py-4 border-2 border-white text-white font-semibold text-lg rounded-full hover:bg-white hover:text-navy transform transition-all duration-300 backdrop-blur-sm flex items-center space-x-2 shadow-lg">
            <Play className="group-hover:scale-110 transition-transform duration-200" size={20} />
            <span>Watch Our Story</span>
          </button>
        </div>

        {/* Stats Section */}
        <div 
          className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 transform transition-all duration-1000 delay-1500 ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          {[
            { number: '500+', label: 'Happy Travelers' },
            { number: '50+', label: 'Destinations' },
            { number: '10+', label: 'Years Experience' },
            { number: '24/7', label: 'Support' }
          ].map((stat, index) => (
            <div 
              key={index} 
              className="text-center group cursor-default"
              style={{ animationDelay: `${1700 + index * 200}ms` }}
            >
              <div className="text-2xl md:text-3xl font-bold text-gold mb-2 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg">
                {stat.number}
              </div>
              <div className="text-sm text-white/80 uppercase tracking-wide font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/80 cursor-pointer hover:text-white transition-colors duration-300 z-50 ${
          mounted ? 'animate-bounce' : 'opacity-0'
        }`}
        onClick={scrollToContent}
        style={{ animationDelay: '2000ms' }}
      >
        <div className="flex flex-col items-center space-y-2 bg-black/30 px-4 py-3 rounded-lg backdrop-blur-sm">
          <span className="text-sm font-medium">Scroll to explore</span>
          <ChevronDown size={24} />
        </div>
      </div>

      {/* Gradient Overlay at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent"></div>
    </section>
  );
};

export default ParallaxHero;