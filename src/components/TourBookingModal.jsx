import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import emailjs from '@emailjs/browser';
import { 
  X, 
  Calendar, 
  Users, 
  MapPin, 
  Clock, 
  Star, 
  Phone, 
  Mail,
  CheckCircle,
  AlertCircle,
  Loader,
  Heart,
  Camera,
  Utensils
} from 'lucide-react';

const TourBookingModal = ({ tour, isOpen, onClose }) => {
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm();

  const groupSize = watch('groupSize');

  const onSubmit = async (data) => {
    setSubmitStatus('loading');
    setErrorMessage('');
    
    try {
      const templateParams = {
        tour_name: tour.title,
        tour_price: tour.price,
        tour_duration: tour.duration,
        from_name: data.name,
        from_email: data.email,
        phone: data.phone || 'Not provided',
        group_size: data.groupSize,
        preferred_date: data.preferredDate,
        special_requests: data.specialRequests || 'None',
        to_name: 'SafariVista Adventures',
        subject: `Tour Booking Request: ${tour.title}`,
        estimated_total: calculateTotal()
      };

      // Send email using EmailJS
      await emailjs.send(
        'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
        'YOUR_BOOKING_TEMPLATE_ID', // Replace with your EmailJS booking template ID
        templateParams,
        'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key
      );

      setSubmitStatus('success');
      reset();
      
      // Auto close modal after success
      setTimeout(() => {
        setSubmitStatus('idle');
        onClose();
      }, 3000);
      
    } catch (error) {
      console.error('Error sending booking request:', error);
      setSubmitStatus('error');
      setErrorMessage('Failed to send booking request. Please try calling us directly at +255716297736');
      
      // Reset error after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
        setErrorMessage('');
      }, 5000);
    }
  };

  const calculateTotal = () => {
    const basePrice = parseFloat(tour.price?.replace(/[^0-9.]/g, '') || 0);
    const people = parseInt(groupSize) || 1;
    return (basePrice * people).toLocaleString();
  };

  const getTravelDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 7; i <= 365; i += 7) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  if (!isOpen || !tour) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative">
          <img
            src={tour.image}
            alt={tour.title}
            className="w-full h-48 md:h-64 object-cover rounded-t-2xl"
          />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors"
          >
            <X className="text-white" size={20} />
          </button>
          
          {/* Tour Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-gold text-navy text-sm font-semibold rounded-full">
              {tour.category}
            </span>
          </div>
          
          {/* Price Badge */}
          <div className="absolute bottom-4 right-4">
            <div className="bg-navy/90 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="text-gold text-xl font-bold">${tour.price}</span>
              <span className="text-ivory text-sm"> / person</span>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8">
          {/* Tour Header Info */}
          <div className="mb-6">
            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-ivory mb-3">
              {tour.title}
            </h2>
            
            <div className="flex items-center space-x-4 text-ivory/80 mb-4">
              <div className="flex items-center space-x-1">
                <Star className="fill-current text-gold" size={16} />
                <span className="font-medium">{tour.rating}</span>
                <span className="text-sm">({tour.reviews} reviews)</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin size={16} />
                <span>{tour.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock size={16} />
                <span>{tour.duration}</span>
              </div>
            </div>

            <p className="text-ivory/80 leading-relaxed mb-4">
              {tour.description}
            </p>

            {/* Tour Highlights */}
            <div className="mb-6">
              <h4 className="text-ivory font-semibold mb-3">What's Included:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {tour.highlights?.map((highlight, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="text-green-400 flex-shrink-0" size={16} />
                    <span className="text-ivory/80 text-sm">{highlight}</span>
                  </div>
                ))}
                <div className="flex items-center space-x-2">
                  <Heart className="text-red-400 flex-shrink-0" size={16} />
                  <span className="text-ivory/80 text-sm">Professional guide</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Camera className="text-blue-400 flex-shrink-0" size={16} />
                  <span className="text-ivory/80 text-sm">Photography assistance</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Utensils className="text-yellow-400 flex-shrink-0" size={16} />
                  <span className="text-ivory/80 text-sm">Meals & refreshments</span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form or Success State */}
          {submitStatus === 'success' ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-semibold text-ivory mb-4">Booking Request Sent!</h3>
              <p className="text-ivory/80 mb-6 max-w-md mx-auto">
                Thank you for your interest in "{tour.title}". We'll contact you within 24 hours to confirm availability and finalize your booking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => window.open(`tel:+255716297736`, '_self')}
                  className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <Phone size={18} />
                  <span>Call for Urgent Booking</span>
                </button>
                <button
                  onClick={() => window.open(`https://wa.me/+255716297736?text=${encodeURIComponent(`Hi! I just submitted a booking request for "${tour.title}". Can you help me confirm the details?`)}`, '_blank')}
                  className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <span>💬</span>
                  <span>WhatsApp Us</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Error State */}
              {submitStatus === 'error' && (
                <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="text-red-400" size={20} />
                    <p className="text-red-400 font-medium">Booking Error</p>
                  </div>
                  <p className="text-red-300 text-sm mt-2">{errorMessage}</p>
                </div>
              )}

              {/* Booking Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-ivory border-b border-slate-700 pb-2">
                      Your Information
                    </h3>
                    
                    <div>
                      <label className="block text-ivory font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        {...register('name', { 
                          required: 'Full name is required',
                          minLength: { value: 2, message: 'Name must be at least 2 characters' }
                        })}
                        className={`w-full px-4 py-3 bg-slate-800 border rounded-lg text-ivory focus:outline-none transition-colors ${
                          errors.name ? 'border-red-500 focus:border-red-400' : 'border-slate-600 focus:border-gold'
                        }`}
                        placeholder="Enter your full name"
                      />
                      {errors.name && (
                        <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-ivory font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        {...register('email', { 
                          required: 'Email address is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Please enter a valid email address'
                          }
                        })}
                        className={`w-full px-4 py-3 bg-slate-800 border rounded-lg text-ivory focus:outline-none transition-colors ${
                          errors.email ? 'border-red-500 focus:border-red-400' : 'border-slate-600 focus:border-gold'
                        }`}
                        placeholder="Enter your email address"
                      />
                      {errors.email && (
                        <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-ivory font-medium mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        {...register('phone', {
                          required: 'Phone number is required for booking confirmation',
                          pattern: {
                            value: /^[+]?[\d\s\-()]+$/,
                            message: 'Please enter a valid phone number'
                          }
                        })}
                        className={`w-full px-4 py-3 bg-slate-800 border rounded-lg text-ivory focus:outline-none transition-colors ${
                          errors.phone ? 'border-red-500 focus:border-red-400' : 'border-slate-600 focus:border-gold'
                        }`}
                        placeholder="+1 (555) 123-4567"
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Booking Details */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-ivory border-b border-slate-700 pb-2">
                      Booking Details
                    </h3>

                    <div>
                      <label className="block text-ivory font-medium mb-2">
                        <Users className="inline mr-2" size={16} />
                        Group Size *
                      </label>
                      <select
                        {...register('groupSize', { required: 'Please select group size' })}
                        className={`w-full px-4 py-3 bg-slate-800 border rounded-lg text-ivory focus:outline-none transition-colors ${
                          errors.groupSize ? 'border-red-500 focus:border-red-400' : 'border-slate-600 focus:border-gold'
                        }`}
                      >
                        <option value="">Select number of people</option>
                        {[1,2,3,4,5,6,7,8,9,10,11,12].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
                        ))}
                      </select>
                      {errors.groupSize && (
                        <p className="text-red-400 text-sm mt-1">{errors.groupSize.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-ivory font-medium mb-2">
                        <Calendar className="inline mr-2" size={16} />
                        Preferred Date *
                      </label>
                      <select
                        {...register('preferredDate', { required: 'Please select preferred date' })}
                        className={`w-full px-4 py-3 bg-slate-800 border rounded-lg text-ivory focus:outline-none transition-colors ${
                          errors.preferredDate ? 'border-red-500 focus:border-red-400' : 'border-slate-600 focus:border-gold'
                        }`}
                      >
                        <option value="">Select your preferred date</option>
                        {getTravelDates().slice(0, 20).map(date => (
                          <option key={date} value={date}>
                            {new Date(date).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </option>
                        ))}
                      </select>
                      {errors.preferredDate && (
                        <p className="text-red-400 text-sm mt-1">{errors.preferredDate.message}</p>
                      )}
                    </div>

                    {/* Price Calculation */}
                    {groupSize && (
                      <div className="bg-slate-800/50 rounded-lg p-4">
                        <h4 className="text-ivory font-medium mb-2">Estimated Total</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between text-ivory/70">
                            <span>${tour.price} × {groupSize} people</span>
                            <span>${calculateTotal()}</span>
                          </div>
                          <div className="flex justify-between text-gold font-semibold text-lg border-t border-slate-600 pt-2">
                            <span>Total Estimated</span>
                            <span>${calculateTotal()}</span>
                          </div>
                        </div>
                        <p className="text-ivory/60 text-xs mt-2">
                          * Final price may vary based on specific requirements and availability
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block text-ivory font-medium mb-2">
                    Special Requests or Dietary Requirements
                  </label>
                  <textarea
                    {...register('specialRequests')}
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-ivory focus:outline-none focus:border-gold transition-colors resize-none"
                    placeholder="Any special requests, dietary requirements, or questions..."
                  />
                </div>

                {/* Submit Button */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    disabled={submitStatus === 'loading'}
                    className={`flex-1 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2 ${
                      submitStatus === 'loading'
                        ? 'bg-slate-600 text-slate-400 cursor-not-allowed'
                        : 'bg-gold text-navy hover:scale-105 hover:bg-yellow-400'
                    }`}
                  >
                    {submitStatus === 'loading' ? (
                      <>
                        <Loader className="animate-spin" size={20} />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle size={20} />
                        <span>🦁 BOOK THIS ADVENTURE!</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-4 border-2 border-slate-600 text-ivory rounded-lg font-medium hover:border-gold hover:text-gold transition-colors"
                  >
                    Cancel
                  </button>
                </div>

                {/* Contact Alternative */}
                <div className="text-center border-t border-slate-700 pt-6">
                  <p className="text-ivory/60 text-sm mb-4">
                    Prefer to speak with us directly?
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      type="button"
                      onClick={() => window.open(`tel:+255716297736`, '_self')}
                      className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                    >
                      <Phone size={16} />
                      <span>Call +255716297736</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.open(`mailto:info@safarivista.com?subject=Booking Inquiry: ${tour.title}`, '_self')}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                    >
                      <Mail size={16} />
                      <span>Email Us</span>
                    </button>
                  </div>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TourBookingModal;