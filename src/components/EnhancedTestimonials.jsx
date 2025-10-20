import React, { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, Play } from 'lucide-react';

const EnhancedTestimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "New York, USA",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      text: "SafariVista gave us the adventure of a lifetime! The Serengeti safari was absolutely breathtaking. Our guide John was incredibly knowledgeable and helped us spot all of the Big Five. The accommodations exceeded our expectations too.",
      tour: "5-Day Serengeti Safari",
      date: "March 2024",
      highlight: "Witnessed the Great Migration - truly spectacular!"
    },
    {
      id: 2,
      name: "Michael Chen",
      location: "London, UK",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      text: "Climbing Kilimanjaro was challenging but incredibly rewarding. The team's support throughout the journey was exceptional. David, our guide, made sure we were safe and motivated every step of the way to Uhuru Peak.",
      tour: "7-Day Kilimanjaro Trek",
      date: "January 2024",
      highlight: "Reached the summit at sunrise - unforgettable moment!"
    },
    {
      id: 3,
      name: "Emma Williams",
      location: "Sydney, Australia",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      text: "The Zanzibar beach extension was the perfect way to end our Tanzanian adventure. Crystal clear waters, pristine beaches, and amazing local culture. The Stone Town tour was fascinating!",
      tour: "Zanzibar Beach Paradise",
      date: "February 2024",
      highlight: "Swimming with dolphins was magical!"
    },
    {
      id: 4,
      name: "James Rodriguez",
      location: "Madrid, Spain",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      text: "Ngorongoro Crater is like nowhere else on Earth. The wildlife density is incredible - we saw lions, elephants, rhinos, and so much more all in one day. The crater rim lodge was spectacular too.",
      tour: "Ngorongoro Crater Adventure",
      date: "April 2024",
      highlight: "Spotted a rare black rhino - incredible!"
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-navy relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gold rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-orange-500 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-yellow-400 rounded-full blur-2xl animate-pulse"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-ivory mb-6">
            What Our Travelers Say
          </h2>
          <p className="text-xl text-ivory/80 max-w-2xl mx-auto">
            Don't just take our word for it - hear from fellow adventurers who've experienced the magic of Tanzania with us.
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Testimonial Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
              {/* Quote Icon */}
              <div className="flex justify-center mb-8">
                <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center">
                  <Quote className="text-gold" size={32} />
                </div>
              </div>

              {/* Rating */}
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="text-gold fill-gold w-6 h-6" 
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-center">
                <p className="text-xl md:text-2xl text-ivory leading-relaxed mb-8 italic">
                  "{testimonials[activeTestimonial].text}"
                </p>
                
                {/* Highlight */}
                <div className="bg-gold/20 rounded-full px-6 py-3 mb-8 inline-block">
                  <p className="text-gold font-medium">
                    ✨ {testimonials[activeTestimonial].highlight}
                  </p>
                </div>
              </blockquote>

              {/* Author Info */}
              <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                <img 
                  src={testimonials[activeTestimonial].avatar}
                  alt={testimonials[activeTestimonial].name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-gold/30"
                />
                <div className="text-center md:text-left">
                  <h4 className="text-ivory font-bold text-lg">
                    {testimonials[activeTestimonial].name}
                  </h4>
                  <p className="text-ivory/70">
                    {testimonials[activeTestimonial].location}
                  </p>
                  <p className="text-gold text-sm mt-1">
                    {testimonials[activeTestimonial].tour} • {testimonials[activeTestimonial].date}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button 
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-ivory hover:bg-white/20 transition-all duration-200 hover:scale-110"
            >
              <ChevronLeft size={24} />
            </button>
            
            <button 
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-ivory hover:bg-white/20 transition-all duration-200 hover:scale-110"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Progress Indicators */}
          <div className="flex justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeTestimonial 
                    ? 'bg-gold scale-125' 
                    : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          {/* Play/Pause Button */}
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-2 text-ivory/70 hover:text-ivory transition-colors duration-200"
            >
              <Play className={`w-4 h-4 ${isPlaying ? 'opacity-50' : ''}`} />
              <span className="text-sm">
                {isPlaying ? 'Auto-playing' : 'Paused'}
              </span>
            </button>
          </div>
        </div>

        {/* Testimonials Grid Preview */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              onClick={() => setActiveTestimonial(index)}
              className={`p-4 rounded-xl border transition-all duration-300 text-left hover:scale-105 ${
                index === activeTestimonial
                  ? 'bg-gold/20 border-gold text-ivory'
                  : 'bg-white/5 border-white/10 text-ivory/70 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center space-x-3 mb-3">
                <img 
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h5 className="font-medium text-sm">{testimonial.name}</h5>
                  <p className="text-xs opacity-70">{testimonial.location}</p>
                </div>
              </div>
              <p className="text-xs line-clamp-3 leading-relaxed">
                {testimonial.text}
              </p>
              <div className="flex mt-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-gold fill-gold w-3 h-3" />
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnhancedTestimonials;