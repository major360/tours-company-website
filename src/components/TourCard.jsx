import React from 'react';
import { Clock, MapPin, Users, ArrowRight } from 'lucide-react';

const TourCard = ({ tour, onBookTour }) => {
  return (
    <div className="bg-slate-800/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group backdrop-blur-sm border border-slate-700/50 hover:border-gold/30">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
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
          className="w-full px-6 py-4 bg-gradient-to-r from-gold to-yellow-500 text-navy rounded-full font-bold text-lg hover:scale-105 hover:from-yellow-400 hover:to-gold transition-all duration-300 flex items-center justify-center space-x-2 shadow-xl hover:shadow-gold/25 transform active:scale-95 group/button"
        >
          <span className="group-hover/button:animate-pulse">🦁 BOOK THIS TOUR!</span>
          <ArrowRight size={20} className="group-hover/button:translate-x-1 transition-transform duration-200" />
        </button>
      </div>
    </div>
  );
};

export default TourCard;