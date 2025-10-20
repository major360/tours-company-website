import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import TourCard from '../components/TourCard';
import TourBookingModal from '../components/TourBookingModal';
import { Search, Filter, MapPin, Clock, Users, Star } from 'lucide-react';

const Tours = () => {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [selectedTour, setSelectedTour] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle URL search parameters from footer links
  useEffect(() => {
    const searchFromUrl = searchParams.get('search');
    if (searchFromUrl) {
      setSearchTerm(searchFromUrl);
    }
  }, [searchParams]);

  const handleBookTour = (tour) => {
    setSelectedTour(tour);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTour(null);
  };

  const tours = [
    {
      id: 1,
      title: "Serengeti National Park Safari",
      description: "Witness the Great Migration and encounter the Big Five in Tanzania's most famous national park. Experience unlimited game drives and luxury camping.",
      price: "2,450",
      duration: "5 Days",
      groupSize: "2-8 People",
      location: "Serengeti",
      category: "Safari",
      rating: 4.9,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      highlights: ["Big Five viewing", "Great Migration", "Luxury camping", "Professional guide"]
    },
    {
      id: 2,
      title: "Mount Kilimanjaro Trek - Machame Route",
      description: "Conquer Africa's highest peak via the scenic Machame route with experienced guides. 7-day adventure with full support team.",
      price: "3,200",
      duration: "7 Days",
      groupSize: "1-12 People",
      location: "Kilimanjaro",
      category: "Trekking",
      rating: 4.8,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1650668302197-7f556c34cb91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      highlights: ["Summit attempt", "Scenic route", "Expert guides", "All equipment provided"]
    },
    {
      id: 3,
      title: "Zanzibar Beach Paradise",
      description: "Relax on pristine white sand beaches and explore Stone Town's rich cultural heritage. Perfect post-safari relaxation.",
      price: "1,800",
      duration: "4 Days",
      groupSize: "2-6 People",
      location: "Zanzibar",
      category: "Beach",
      rating: 4.7,
      reviews: 203,
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      highlights: ["Pristine beaches", "Stone Town tour", "Spice farm visit", "Snorkeling"]
    },
    {
      id: 4,
      title: "Ngorongoro Crater Adventure",
      description: "Explore the world's largest intact caldera, home to over 25,000 large animals including the Big Five.",
      price: "1,950",
      duration: "3 Days",
      groupSize: "2-6 People",
      location: "Ngorongoro",
      category: "Safari",
      rating: 4.9,
      reviews: 124,
      image: "https://images.unsplash.com/photo-1549366021-9f761d040a94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      highlights: ["Crater floor game drive", "Olduvai Gorge", "Maasai village", "Dense wildlife"]
    },
    {
      id: 5,
      title: "Tarangire & Lake Manyara Safari",
      description: "Explore two stunning national parks known for elephants and tree-climbing lions. Perfect for first-time safari visitors.",
      price: "1,650",
      duration: "4 Days",
      groupSize: "2-8 People",
      location: "Tarangire",
      category: "Safari",
      rating: 4.6,
      reviews: 98,
      image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      highlights: ["Elephant herds", "Tree-climbing lions", "Flamingo flocks", "Baobab trees"]
    },
    {
      id: 6,
      title: "Cultural Immersion Experience",
      description: "Live with the Maasai community and learn about traditional Tanzanian culture. Authentic cultural exchange program.",
      price: "1,200",
      duration: "3 Days",
      groupSize: "2-10 People",
      location: "Maasai Villages",
      category: "Culture",
      rating: 4.8,
      reviews: 67,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      highlights: ["Maasai homestay", "Traditional ceremonies", "Cattle herding", "Beadwork workshop"]
    }
  ];

  const categories = ['All', 'Safari', 'Trekking', 'Beach', 'Culture'];

  const filteredTours = tours.filter(tour => {
    const matchesSearch = tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tour.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || tour.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-navy pt-20">
      {/* Header Section */}
      <section className="py-16 bg-gradient-to-b from-slate-900 to-navy">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-playfair font-bold text-ivory mb-6">
              Our Safari Tours
            </h1>
            <p className="text-xl text-ivory/80 max-w-3xl mx-auto leading-relaxed">
              Discover Tanzania's incredible wildlife, landscapes, and cultures through our carefully curated safari experiences. 
              Each tour is designed to create memories that will last a lifetime.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-ivory/50" size={20} />
                <input
                  type="text"
                  placeholder="Search tours, locations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-ivory placeholder-ivory/50 focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              {/* Filter */}
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-ivory/50" size={20} />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="pl-12 pr-8 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-ivory focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
                >
                  {categories.map(category => (
                    <option key={category} value={category} className="bg-slate-800 text-ivory">
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className="text-center mb-8">
              <p className="text-ivory/70">
                Showing {filteredTours.length} of {tours.length} tours
                {searchTerm && ` for "${searchTerm}"`}
                {filterCategory !== 'All' && ` in ${filterCategory}`}
              </p>
              {searchParams.get('search') && (
                <div className="mt-3">
                  <span className="inline-flex items-center px-3 py-1 bg-gold/20 text-gold text-sm rounded-full">
                    🔗 Filtered from footer link
                  </span>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setFilterCategory('All');
                      window.history.replaceState({}, '', '/tours');
                    }}
                    className="ml-3 text-sm text-ivory/60 hover:text-gold transition-colors underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="py-16">
        <div className="container-custom">
          {filteredTours.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTours.map((tour) => (
                <div key={tour.id} className="bg-slate-800/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
                  {/* Enhanced Tour Card */}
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
                    
                    {/* Rating Badge */}
                    <div className="absolute bottom-4 left-4">
                      <div className="flex items-center space-x-1 bg-navy/80 px-2 py-1 rounded-full">
                        <Star className="fill-current text-gold" size={14} />
                        <span className="text-ivory text-sm font-medium">{tour.rating}</span>
                        <span className="text-ivory/70 text-xs">({tour.reviews})</span>
                      </div>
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
                    <div className="grid grid-cols-3 gap-2 text-sm text-ivory/70 mb-4">
                      <div className="flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{tour.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users size={14} />
                        <span>{tour.groupSize}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin size={14} />
                        <span>{tour.location}</span>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="mb-6">
                      <h4 className="text-ivory font-medium mb-2">Highlights:</h4>
                      <div className="flex flex-wrap gap-1">
                        {tour.highlights.slice(0, 3).map((highlight, index) => (
                          <span key={index} className="px-2 py-1 bg-slate-700 text-ivory/80 text-xs rounded">
                            {highlight}
                          </span>
                        ))}
                        {tour.highlights.length > 3 && (
                          <span className="px-2 py-1 bg-slate-700 text-ivory/80 text-xs rounded">
                            +{tour.highlights.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button 
                      onClick={() => handleBookTour(tour)}
                      className="w-full px-6 py-4 bg-gold text-navy rounded-full font-bold text-lg hover:scale-105 hover:bg-yellow-400 transition-all duration-300 flex items-center justify-center space-x-2 shadow-xl"
                    >
                      <span>🦁 BOOK THIS TOUR!</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* No Results */
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="text-ivory/50" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-ivory mb-2">No tours found</h3>
                <p className="text-ivory/70 mb-6">
                  Try adjusting your search terms or filters to find the perfect safari adventure.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setFilterCategory('All');
                  }}
                  className="px-6 py-3 bg-gold text-navy rounded-full font-semibold hover:scale-105 transition-transform duration-300"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900/50">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-ivory mb-6">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl text-ivory/80 mb-8 max-w-2xl mx-auto">
            We specialize in custom safari experiences. Let us create the perfect adventure just for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button 
              onClick={() => window.open(`tel:+255716297736`, '_self')}
              className="px-8 py-4 bg-red-600 hover:bg-red-500 text-white rounded-full font-bold text-lg transition-all duration-300 flex items-center space-x-2"
            >
              <span>📞 Call Us Now</span>
            </button>
            <button 
              onClick={() => window.open(`https://wa.me/+255716297736?text=${encodeURIComponent('Hi! I need a custom safari package. Can you help me plan something special?')}`, '_blank')}
              className="px-8 py-4 border-2 border-gold text-gold rounded-full font-bold text-lg hover:bg-gold hover:text-navy transition-all duration-300"
            >
              💬 Custom Quote
            </button>
          </div>
        </div>
      </section>

      {/* Footer Preparation Section */}
      <section className="py-8 bg-gradient-to-b from-slate-900/50 to-transparent">
        <div className="container-custom">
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

export default Tours;