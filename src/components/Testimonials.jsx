import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "New York, USA",
      rating: 5,
      text: "SafariVista exceeded all our expectations! The Serengeti safari was absolutely breathtaking. Our guide was knowledgeable and passionate about wildlife conservation.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      verified: true
    },
    {
      id: 2,
      name: "James Mitchell",
      location: "London, UK",
      rating: 5,
      text: "The Kilimanjaro trek was the adventure of a lifetime. Professional guides, excellent equipment, and stunning views. Highly recommend SafariVista!",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      verified: true
    },
    {
      id: 3,
      name: "Maria Santos",
      location: "Barcelona, Spain",
      rating: 5,
      text: "Perfect combination of safari and beach in Zanzibar. The attention to detail and customer service was exceptional. Will definitely book again!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      verified: true
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={16}
        className={`${
          index < rating ? 'text-gold fill-current' : 'text-gray-400'
        }`}
      />
    ));
  };

  return (
    <section className="py-16 bg-navy">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-ivory mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-xl text-ivory/80 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Hear from fellow adventurers who have 
            experienced the magic of Tanzania with SafariVista Adventures.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-slate-800/50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="text-gold" size={32} />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Testimonial Text */}
              <p className="text-ivory/90 mb-6 leading-relaxed text-lg">
                "{testimonial.text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-ivory font-semibold">{testimonial.name}</h4>
                    <p className="text-ivory/70 text-sm">{testimonial.location}</p>
                  </div>
                </div>
                
                {testimonial.verified && (
                  <div className="flex items-center space-x-1 text-green-400 text-xs">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Verified</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicator */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-4 px-6 py-3 bg-slate-800/50 rounded-full">
            <div className="flex items-center space-x-1 text-gold">
              {renderStars(5)}
            </div>
            <span className="text-ivory/80">4.9/5 from 500+ reviews on Google</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;