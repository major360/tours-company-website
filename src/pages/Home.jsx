import React, { useState } from 'react';
import ParallaxHero from '../components/ParallaxHero';
import FeaturedTours from '../components/FeaturedTours';
import EnhancedTestimonials from '../components/EnhancedTestimonials';
import Gallery from '../components/Gallery';
import BlogList from '../components/BlogList';
import ContactForm from '../components/ContactForm';
import TourBookingModal from '../components/TourBookingModal';

const Home = () => {
  const [selectedTour, setSelectedTour] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBookTour = (tour) => {
    setSelectedTour(tour);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTour(null);
  };

  return (
    <div>
      <ParallaxHero />
      <FeaturedTours onBookTour={handleBookTour} />
      <EnhancedTestimonials />
      <Gallery />
      <BlogList />
      <ContactForm />
      
      {/* Footer Preparation Section */}
      <section className="py-8 bg-gradient-to-b from-navy to-transparent">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto"></div>
          </div>
        </div>
      </section>

      {/* Tour Booking Modal */}
      <TourBookingModal 
        tour={selectedTour}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

export default Home;