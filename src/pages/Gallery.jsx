import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Calendar, Camera } from 'lucide-react';
import { LoadingSpinner } from '../components/LoadingComponents';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [visibleImages, setVisibleImages] = useState([]);



  const categories = ['All', 'Wildlife', 'Landscapes', 'Kilimanjaro', 'Cultural', 'Zanzibar', 'Adventure'];

  const images = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Elephant Family in Serengeti",
      location: "Serengeti National Park",
      category: "Wildlife",
      date: "March 2025"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1650668302197-7f556c34cb91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Summit of Kilimanjaro",
      location: "Mount Kilimanjaro",
      category: "Kilimanjaro",
      date: "February 2025"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Zanzibar Paradise Beach",
      location: "Zanzibar",
      category: "Zanzibar",
      date: "January 2025"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Ngorongoro Crater View",
      location: "Ngorongoro Conservation Area",
      category: "Landscapes",
      date: "March 2025"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Maasai Traditional Dance",
      location: "Maasai Village",
      category: "Cultural",
      date: "February 2025"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Lions in the Wild",
      location: "Tarangire National Park",
      category: "Wildlife",
      date: "March 2025"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Safari Sunrise",
      location: "Serengeti National Park",
      category: "Landscapes",
      date: "January 2025"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Giraffe Against Sunset",
      location: "Serengeti National Park",
      category: "Wildlife",
      date: "February 2025"
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Baobab Trees",
      location: "Tarangire National Park",
      category: "Landscapes",
      date: "December 2023"
    },
    {
      id: 10,
      src: "https://images.unsplash.com/photo-1484406566174-9da000fda645?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Flamingos at Lake Manyara",
      location: "Lake Manyara National Park",
      category: "Wildlife",
      date: "January 2024"
    },
    {
      id: 11,
      src: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Stone Town Architecture",
      location: "Stone Town, Zanzibar",
      category: "Cultural",
      date: "March 2024"
    },
    {
      id: 12,
      src: "https://images.unsplash.com/photo-1650668302197-7f556c34cb91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Kilimanjaro Trek - Machame Route",
      location: "Machame Route, Mount Kilimanjaro",
      category: "Kilimanjaro",
      date: "February 2024"
    },
    {
      id: 13,
      src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Hot Air Balloon Safari",
      location: "Serengeti National Park",
      category: "Adventure",
      date: "January 2025"
    },
    {
      id: 14,
      src: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Tarangire Elephants",
      location: "Tarangire National Park",
      category: "Wildlife",
      date: "December 2024"
    },
    {
      id: 15,
      src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Crater Floor Wildlife",
      location: "Ngorongoro Conservation Area",
      category: "Wildlife", 
      date: "November 2024"
    }
  ];

  const filteredImages = selectedCategory === 'All' 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  // Simulate loading and stagger image appearance
  useEffect(() => {
    setIsLoading(true);
    setVisibleImages([]);
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Stagger the appearance of images
      filteredImages.forEach((_, index) => {
        setTimeout(() => {
          setVisibleImages(prev => [...prev, index]);
        }, index * 100);
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [selectedCategory, filteredImages]);

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    if (!selectedImage) return;
    
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    let nextIndex;
    
    if (direction === 'next') {
      nextIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1;
    } else {
      nextIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
    }
    
    setSelectedImage(filteredImages[nextIndex]);
  };

  return (
    <div className="min-h-screen bg-navy pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-navy">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-playfair font-bold text-ivory mb-6">
              Safari Gallery
            </h1>
            <p className="text-xl text-ivory/80 max-w-3xl mx-auto leading-relaxed">
              Journey through Tanzania's breathtaking landscapes and incredible wildlife through 
              the lens of our expert guides and satisfied travelers.
            </p>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gold text-navy'
                    : 'bg-slate-800/50 text-ivory hover:bg-slate-700/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <div className="text-center mb-8">
            <p className="text-ivory/70">
              Showing {filteredImages.length} {filteredImages.length === 1 ? 'photo' : 'photos'}
              {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container-custom">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <LoadingSpinner size="large" color="gold" />
                <p className="text-ivory/70 mt-4">Loading amazing photos...</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className={`group relative overflow-hidden rounded-2xl bg-slate-800/50 cursor-pointer transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold/20 ${
                  visibleImages.includes(index) 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
                onClick={() => openLightbox(image)}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-ivory font-semibold text-lg mb-2">{image.title}</h3>
                    <div className="flex items-center text-ivory/80 text-sm space-x-4">
                      <div className="flex items-center space-x-1">
                        <MapPin size={14} />
                        <span>{image.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{image.date}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Camera Icon */}
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 bg-gold/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Camera className="text-gold" size={18} />
                    </div>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-gold text-navy text-xs font-semibold rounded-full">
                    {image.category}
                  </span>
                </div>
              </div>
            ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-6xl max-h-full flex items-center justify-center">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-12 h-12 bg-slate-800/80 hover:bg-slate-700/80 rounded-full flex items-center justify-center transition-colors duration-300"
            >
              <X className="text-ivory" size={24} />
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={() => navigateImage('prev')}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-slate-800/80 hover:bg-slate-700/80 rounded-full flex items-center justify-center transition-colors duration-300"
            >
              <ChevronLeft className="text-ivory" size={24} />
            </button>

            <button
              onClick={() => navigateImage('next')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-slate-800/80 hover:bg-slate-700/80 rounded-full flex items-center justify-center transition-colors duration-300"
            >
              <ChevronRight className="text-ivory" size={24} />
            </button>

            {/* Image */}
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="max-w-full max-h-full object-contain rounded-lg"
            />

            {/* Image Info */}
            <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-sm rounded-lg p-4">
              <h3 className="text-ivory font-semibold text-xl mb-2">{selectedImage.title}</h3>
              <div className="flex items-center text-ivory/80 space-x-6">
                <div className="flex items-center space-x-2">
                  <MapPin size={16} />
                  <span>{selectedImage.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar size={16} />
                  <span>{selectedImage.date}</span>
                </div>
                <span className="px-3 py-1 bg-gold text-navy text-sm font-semibold rounded-full">
                  {selectedImage.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-slate-900/50">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-ivory mb-6">
            Create Your Own Safari Memories
          </h2>
          <p className="text-xl text-ivory/80 mb-8 max-w-2xl mx-auto">
            These photos are just a glimpse of what awaits you. Book your Tanzania adventure 
            and capture your own incredible moments in the wild.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button 
              onClick={() => window.open(`tel:+255716297736`, '_self')}
              className="px-8 py-4 bg-gold text-navy rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 flex items-center space-x-2"
            >
              <span>📞 Book Your Safari</span>
            </button>
            <button 
              onClick={() => window.open(`https://wa.me/+255716297736?text=${encodeURIComponent('Hi! I saw your amazing gallery and would love to book a safari. Can you help me plan something special?')}`, '_blank')}
              className="px-8 py-4 border-2 border-gold text-gold rounded-full font-bold text-lg hover:bg-gold hover:text-navy transition-all duration-300"
            >
              💬 Plan My Adventure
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
    </div>
  );
};

export default Gallery;