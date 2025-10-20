import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import TourCard from './TourCard';

const FeaturedTours = ({ onBookTour }) => {
  const [visibleTours, setVisibleTours] = useState([]);
  
  const tours = useMemo(() => [
    {
      id: 1,
      title: "Serengeti National Park Safari",
      description: "Witness the Great Migration and encounter the Big Five in Tanzania's most famous national park.",
      price: "2,450",
      duration: "5 Days",
      groupSize: "2-8 People",
      location: "Serengeti",
      category: "Safari",
      image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Mount Kilimanjaro Trek",
      description: "Conquer Africa's highest peak via the scenic Machame route with experienced guides.",
      price: "3,200",
      duration: "7 Days",
      groupSize: "1-12 People",
      location: "Kilimanjaro",
      category: "Trekking",
      image: "https://images.unsplash.com/photo-1650668302197-7f556c34cb91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Zanzibar Beach Paradise",
      description: "Relax on pristine white sand beaches and explore Stone Town's rich cultural heritage.",
      price: "1,800",
      duration: "4 Days",
      groupSize: "2-6 People",
      location: "Zanzibar",
      category: "Beach",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ], []);

  // Staggered animation effect
  useEffect(() => {
    tours.forEach((_, index) => {
      setTimeout(() => {
        setVisibleTours(prev => [...prev, index]);
      }, index * 200 + 500);
    });
  }, [tours]);

  return (
    <section id="tours" className="py-16 bg-slate-900/50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-ivory mb-4">
            Popular Safari Packages
          </h2>
          <p className="text-xl text-ivory/80 max-w-3xl mx-auto leading-relaxed">
            Experience Tanzania's Wonders with our carefully curated safari adventures, 
            designed to give you the best of African wildlife and culture.
          </p>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <div
              key={tour.id}
              className={`transform transition-all duration-700 ${
                visibleTours.includes(index)
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-8 scale-95'
              }`}
            >
              <TourCard tour={tour} onBookTour={onBookTour} />
            </div>
          ))}
        </div>

        {/* View All Tours Button */}
        <div className="text-center mt-12">
          <Link 
            to="/tours"
            className="inline-block px-8 py-4 border-2 border-gold text-gold rounded-full font-semibold text-lg hover:bg-gold hover:text-navy transition-all duration-300"
          >
            View All Tours
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTours;