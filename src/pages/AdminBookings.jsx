import React, { useState } from 'react';
import { 
  Calendar, 
  Users, 
  MapPin, 
  Mail, 
  Phone, 
  Clock, 
  Search, 
  Filter,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  Send,
  Eye,
  DollarSign
} from 'lucide-react';

const AdminBookings = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedBookings, setSelectedBookings] = useState([]);

  const [bookings, setBookings] = useState([
    {
      id: 1,
      tourName: "Serengeti National Park Safari",
      customerName: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567",
      bookingDate: "2025-01-20",
      tourDate: "2025-02-15",
      guests: 4,
      status: "confirmed",
      totalAmount: 9800,
      paid: 2940, // 30% deposit
      message: "Looking forward to seeing the Big Five!",
      specialRequests: "Vegetarian meals for 2 guests",
      source: "Website"
    },
    {
      id: 2,
      tourName: "Mount Kilimanjaro Trek - Machame Route",
      customerName: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+1 (555) 987-6543",
      bookingDate: "2025-01-18",
      tourDate: "2025-03-10",
      guests: 2,
      status: "pending",
      totalAmount: 6400,
      paid: 0,
      message: "First time trekking Kilimanjaro. Excited!",
      specialRequests: "Need equipment rental",
      source: "Email Inquiry"
    },
    {
      id: 3,
      tourName: "Zanzibar Beach Paradise",
      customerName: "Mike Davis",
      email: "mike.davis@email.com",
      phone: "+1 (555) 456-7890",
      bookingDate: "2025-01-15",
      tourDate: "2025-02-28",
      guests: 2,
      status: "confirmed",
      totalAmount: 3600,
      paid: 3600, // Fully paid
      message: "Perfect honeymoon destination!",
      specialRequests: "Ocean view accommodation",
      source: "Social Media"
    },
    {
      id: 4,
      tourName: "Serengeti National Park Safari",
      customerName: "Emma Wilson",
      email: "emma.wilson@email.com",
      phone: "+1 (555) 234-5678",
      bookingDate: "2025-01-10",
      tourDate: "2025-04-05",
      guests: 6,
      status: "cancelled",
      totalAmount: 14700,
      paid: 1470, // Deposit refunded
      message: "Family trip postponed due to work commitments",
      specialRequests: "Child-friendly activities",
      source: "Phone Call"
    }
  ]);

  // Filter bookings based on search and status
  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.tourName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || booking.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = [
    { label: "Total Bookings", value: bookings.length, icon: Calendar, color: "blue" },
    { label: "Confirmed", value: bookings.filter(b => b.status === 'confirmed').length, icon: CheckCircle, color: "green" },
    { label: "Pending", value: bookings.filter(b => b.status === 'pending').length, icon: AlertCircle, color: "yellow" },
    { label: "Total Revenue", value: `$${bookings.reduce((total, b) => total + b.totalAmount, 0).toLocaleString()}`, icon: DollarSign, color: "purple" }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return CheckCircle;
      case 'pending': return AlertCircle;
      case 'cancelled': return XCircle;
      default: return Calendar;
    }
  };

  const handleStatusChange = (bookingId, newStatus) => {
    setBookings(bookings.map(booking => 
      booking.id === bookingId ? { ...booking, status: newStatus } : booking
    ));
  };

  const handleBulkAction = (action) => {
    if (selectedBookings.length === 0) return;
    
    switch (action) {
      case 'confirm':
        setBookings(bookings.map(booking => 
          selectedBookings.includes(booking.id) ? { ...booking, status: 'confirmed' } : booking
        ));
        break;
      case 'delete':
        setBookings(bookings.filter(booking => !selectedBookings.includes(booking.id)));
        break;
    }
    setSelectedBookings([]);
  };

  const toggleBookingSelection = (bookingId) => {
    setSelectedBookings(prev => 
      prev.includes(bookingId) 
        ? prev.filter(id => id !== bookingId)
        : [...prev, bookingId]
    );
  };

  const exportBookings = () => {
    const csvContent = [
      ['ID', 'Customer', 'Tour', 'Date', 'Guests', 'Status', 'Amount', 'Paid'],
      ...filteredBookings.map(b => [
        b.id, b.customerName, b.tourName, b.tourDate, b.guests, b.status, b.totalAmount, b.paid
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bookings.csv';
    a.click();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Booking Management</h1>
          <p className="text-slate-600">Manage tour bookings and reservations</p>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white px-4 py-3 rounded-lg border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl font-bold text-slate-900">{stat.value}</div>
                    <div className="text-xs text-slate-600">{stat.label}</div>
                  </div>
                  <IconComponent className={`w-8 h-8 text-${stat.color}-600`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4 mb-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search by customer name, tour, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          
          {/* Status Filter */}
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
          >
            <option value="All">All Status</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
          </select>
          
          {/* Export Button */}
          <button
            onClick={exportBookings}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Download size={20} />
            Export CSV
          </button>
        </div>
        
        {/* Bulk Actions */}
        {selectedBookings.length > 0 && (
          <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <span className="text-blue-800 font-medium">
              {selectedBookings.length} booking(s) selected
            </span>
            <button
              onClick={() => handleBulkAction('confirm')}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              Confirm Selected
            </button>
            <button
              onClick={() => handleBulkAction('delete')}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
            >
              Delete Selected
            </button>
          </div>
        )}
      </div>

      {/* Bookings List */}
      <div className="grid gap-6">
        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-lg border border-slate-200 p-8 text-center">
            <Calendar className="mx-auto mb-4 text-slate-400" size={48} />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No bookings found</h3>
            <p className="text-slate-600">
              {searchTerm || filterStatus !== 'All' 
                ? 'Try adjusting your search or filter criteria.'
                : 'When customers make bookings, they will appear here.'
              }
            </p>
          </div>
        ) : (
          filteredBookings.map((booking) => {
            const StatusIcon = getStatusIcon(booking.status);
            const paymentPercentage = (booking.paid / booking.totalAmount) * 100;
            
            return (
              <div key={booking.id} className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  {/* Selection Checkbox */}
                  <input
                    type="checkbox"
                    checked={selectedBookings.includes(booking.id)}
                    onChange={() => toggleBookingSelection(booking.id)}
                    className="mt-1 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  
                  {/* Booking Content */}
                  <div className="flex-1">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      
                      {/* Main Info */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-lg font-semibold text-slate-900">
                            {booking.tourName}
                          </h3>
                          <div className="flex items-center gap-2">
                            <StatusIcon className={`w-5 h-5 ${getStatusColor(booking.status).split(' ')[1]}`} />
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(booking.status)}`}>
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </span>
                          </div>
                        </div>
                        
                        {/* Customer & Tour Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm mb-4">
                          <div className="flex items-center space-x-2">
                            <Users className="text-slate-400" size={16} />
                            <div>
                              <p className="font-medium text-slate-900">{booking.customerName}</p>
                              <p className="text-slate-600">ID: #{booking.id.toString().padStart(4, '0')}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Mail className="text-slate-400" size={16} />
                            <div>
                              <p className="text-slate-600">{booking.email}</p>
                              <p className="text-slate-600">{booking.phone}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Calendar className="text-slate-400" size={16} />
                            <div>
                              <p className="font-medium text-slate-900">{booking.tourDate}</p>
                              <p className="text-slate-600">{booking.guests} guests • {booking.source}</p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Payment Info */}
                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <DollarSign className="text-slate-400" size={16} />
                            <span className="text-lg font-bold text-slate-900">
                              ${booking.totalAmount.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex-1 max-w-xs">
                            <div className="flex justify-between text-xs text-slate-600 mb-1">
                              <span>Paid: ${booking.paid.toLocaleString()}</span>
                              <span>{paymentPercentage.toFixed(0)}%</span>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-2">
                              <div 
                                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${Math.min(paymentPercentage, 100)}%` }}
                              />
                            </div>
                          </div>
                        </div>
                        
                        {/* Message & Special Requests */}
                        {(booking.message || booking.specialRequests) && (
                          <div className="bg-slate-50 rounded-lg p-3 mb-4">
                            {booking.message && (
                              <div className="mb-2">
                                <span className="text-xs font-medium text-slate-600">Message: </span>
                                <span className="text-sm text-slate-700">{booking.message}</span>
                              </div>
                            )}
                            {booking.specialRequests && (
                              <div>
                                <span className="text-xs font-medium text-slate-600">Special Requests: </span>
                                <span className="text-sm text-slate-700">{booking.specialRequests}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      
                      {/* Actions */}
                      <div className="flex flex-col gap-2 min-w-[120px]">
                        <select
                          value={booking.status}
                          onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                          className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        
                        <div className="flex gap-1">
                          <button
                            title="View Details"
                            className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            title="Send Email"
                            className="p-2 text-slate-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          >
                            <Send size={16} />
                          </button>
                          <button
                            title="Download Invoice"
                            className="p-2 text-slate-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                          >
                            <Download size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Help Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
        <Calendar className="mx-auto mb-4 text-blue-500" size={48} />
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Advanced Booking Management</h3>
        <p className="text-blue-700">
          Complete booking management with search, filtering, bulk actions, payment tracking, and customer communication.
        </p>
      </div>
    </div>
  );
};

export default AdminBookings;