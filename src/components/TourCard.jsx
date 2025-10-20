import React from 'react';
import { Clock, MapPin, Users, ArrowRight } from 'lucide-react';

const TourCard = ({ tour, onBookTour }) => {
  return (
    <div className="bg-slate-800/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-gold text-navy text-sm font-semibold rounded-full">
            {tour.category}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-navy/80 text-ivory text-sm font-semibold rounded-full">
            ${tour.price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-playfair font-semibold text-ivory mb-3 group-hover:text-gold transition-colors">
          {tour.title}
        </h3>
        
        <p className="text-ivory/80 mb-4 leading-relaxed">
          {tour.description}
        </p>

        {/* Tour Details */}
        <div className="flex items-center justify-between text-sm text-ivory/70 mb-6">
          <div className="flex items-center space-x-1">
            <Clock size={16} />
            <span>{tour.duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users size={16} />
            <span>{tour.groupSize}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin size={16} />
            <span>{tour.location}</span>
          </div>
        </div>

        {/* CTA Button */}
        <button 
          onClick={() => onBookTour && onBookTour(tour)}
          className="w-full px-6 py-4 bg-gold text-navy rounded-full font-bold text-lg hover:scale-105 hover:bg-yellow-400 transition-all duration-300 flex items-center justify-center space-x-2 shadow-xl"
        >
          <span>🦁 BOOK THIS TOUR!</span>
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default TourCard;