import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Eye, 
  Search, 
  Filter, 
  Star,
  MapPin,
  Clock,
  Users,
  DollarSign,
  MoreVertical,
  Camera
} from 'lucide-react';
import TourForm from '../components/TourForm';

const AdminTours = () => {
  const [tours, setTours] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editingTour, setEditingTour] = useState(null);
  const [selectedTour, setSelectedTour] = useState(null);

  // Initialize with existing tours data
  useEffect(() => {
    const initialTours = [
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
        highlights: ["Big Five viewing", "Great Migration", "Luxury camping", "Professional guide"],
        status: "active",
        created: "2025-01-15",
        bookings: 45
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
        highlights: ["Summit attempt", "Scenic route", "Expert guides", "All equipment provided"],
        status: "active",
        created: "2025-01-10",
        bookings: 32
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
        highlights: ["Pristine beaches", "Stone Town tour", "Spice farm visit", "Snorkeling"],
        status: "active",
        created: "2025-01-08",
        bookings: 67
      }
    ];

    setTours(initialTours);
  }, []);

  const categories = ['All', 'Safari', 'Trekking', 'Beach', 'Culture'];

  const filteredTours = tours.filter(tour => {
    const matchesSearch = tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tour.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || tour.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddTour = () => {
    setEditingTour(null);
    setShowModal(true);
  };

  const handleEditTour = (tour) => {
    setEditingTour(tour);
    setShowModal(true);
  };

  const handleDeleteTour = (tourId) => {
    if (window.confirm('Are you sure you want to delete this tour? This action cannot be undone.')) {
      setTours(tours.filter(tour => tour.id !== tourId));
    }
  };

  const handleToggleStatus = (tourId) => {
    setTours(tours.map(tour => 
      tour.id === tourId 
        ? { ...tour, status: tour.status === 'active' ? 'inactive' : 'active' }
        : tour
    ));
  };

  const handleSaveTour = (tourData) => {
    if (editingTour) {
      // Update existing tour
      setTours(tours.map(tour => 
        tour.id === editingTour.id ? tourData : tour
      ));
    } else {
      // Add new tour
      setTours([...tours, tourData]);
    }
    setShowModal(false);
    setEditingTour(null);
  };

  const TourCard = ({ tour }) => (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      {/* Tour Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
            tour.status === 'active' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {tour.status === 'active' ? 'Active' : 'Inactive'}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-slate-900/80 text-white text-xs font-semibold rounded-full">
            {tour.category}
          </span>
        </div>
        <div className="absolute bottom-4 right-4">
          <span className="px-3 py-1 bg-blue-600 text-white text-sm font-bold rounded-full">
            ${tour.price}
          </span>
        </div>
      </div>

      {/* Tour Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-slate-900 line-clamp-2 flex-1">
            {tour.title}
          </h3>
          <div className="relative ml-2">
            <button 
              onClick={() => setSelectedTour(selectedTour === tour.id ? null : tour.id)}
              className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <MoreVertical size={16} className="text-slate-500" />
            </button>
            
            {selectedTour === tour.id && (
              <div className="absolute right-0 top-8 w-48 bg-white rounded-lg shadow-lg border border-slate-200 py-2 z-10">
                <button
                  onClick={() => handleEditTour(tour)}
                  className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center space-x-2"
                >
                  <Edit3 size={14} />
                  <span>Edit Tour</span>
                </button>
                <button
                  onClick={() => handleToggleStatus(tour.id)}
                  className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center space-x-2"
                >
                  <Eye size={14} />
                  <span>{tour.status === 'active' ? 'Deactivate' : 'Activate'}</span>
                </button>
                <button
                  onClick={() => handleDeleteTour(tour.id)}
                  className="w-full px-4 py-2 text-left hover:bg-red-50 text-red-600 flex items-center space-x-2"
                >
                  <Trash2 size={14} />
                  <span>Delete Tour</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {tour.description}
        </p>

        {/* Tour Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center space-x-2 text-sm text-slate-600">
            <Clock size={14} />
            <span>{tour.duration}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-slate-600">
            <Users size={14} />
            <span>{tour.groupSize}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-slate-600">
            <MapPin size={14} />
            <span>{tour.location}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-slate-600">
            <Star size={14} />
            <span>{tour.rating} ({tour.reviews})</span>
          </div>
        </div>

        {/* Highlights */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {tour.highlights.slice(0, 3).map((highlight, index) => (
              <span key={index} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded">
                {highlight}
              </span>
            ))}
            {tour.highlights.length > 3 && (
              <span className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded">
                +{tour.highlights.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Footer Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="text-sm text-slate-600">
            <span className="font-medium">{tour.bookings}</span> bookings
          </div>
          <div className="text-sm text-slate-500">
            Created {new Date(tour.created).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tour Management</h1>
          <p className="text-slate-600">Manage your safari tours and packages</p>
        </div>
        <button
          onClick={handleAddTour}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Add New Tour</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search tours by name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="pl-10 pr-8 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category} Category
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200">
          <div className="text-sm text-slate-600">
            Showing {filteredTours.length} of {tours.length} tours
            {searchTerm && ` matching "${searchTerm}"`}
          </div>
          <div className="flex items-center space-x-4 text-sm text-slate-600">
            <span className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>{tours.filter(t => t.status === 'active').length} Active</span>
            </span>
            <span className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>{tours.filter(t => t.status === 'inactive').length} Inactive</span>
            </span>
          </div>
        </div>
      </div>

      {/* Tours Grid */}
      {filteredTours.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
          <MapPin className="mx-auto mb-4 text-slate-400" size={48} />
          <h3 className="text-lg font-medium text-slate-900 mb-2">No tours found</h3>
          <p className="text-slate-600 mb-6">
            {searchTerm || filterCategory !== 'All'
              ? 'Try adjusting your search or filter criteria.'
              : 'Get started by adding your first tour.'}
          </p>
          {(!searchTerm && filterCategory === 'All') && (
            <button
              onClick={handleAddTour}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Add Your First Tour
            </button>
          )}
        </div>
      )}

      {/* Click outside to close dropdown */}
      {selectedTour && (
        <div 
          className="fixed inset-0 z-0" 
          onClick={() => setSelectedTour(null)}
        ></div>
      )}

      {/* Tour Form Modal */}
      {showModal && (
        <TourForm
          tour={editingTour}
          onSave={handleSaveTour}
          onClose={() => {
            setShowModal(false);
            setEditingTour(null);
          }}
        />
      )}
    </div>
  );
};

export default AdminTours;