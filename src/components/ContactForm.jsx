import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import emailjs from '@emailjs/browser';
import { Phone, Mail, MapPin, MessageSquare, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { useNotification } from '../hooks/useNotification';

const ContactForm = () => {
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');
  const { success, error } = useNotification();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    setSubmitStatus('loading');
    setErrorMessage('');
    
    try {
      // EmailJS configuration
      const templateParams = {
        from_name: data.name,
        from_email: data.email,
        phone: data.phone || 'Not provided',
        message: data.message,
        to_name: 'SafariVista Adventures',
        subject: `New Contact Form Submission from ${data.name}`
      };

      // Send email using EmailJS
      // You need to replace these with your actual EmailJS credentials
      await emailjs.send(
        'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
        'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
        templateParams,
        'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key
      );

      setSubmitStatus('success');
      reset(); // Clear the form
      
      // Show success notification
      success(
        'Thank you for contacting us! We\'ll get back to you within 24 hours.',
        'Message Sent Successfully'
      );
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
      
    } catch (submitError) {
      console.error('Error sending email:', submitError);
      setSubmitStatus('error');
      const errorMsg = 'Failed to send message. Please try calling us directly at +255716297736';
      setErrorMessage(errorMsg);
      
      // Show error notification
      error(
        errorMsg,
        'Message Failed to Send'
      );
      
      // Reset error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
        setErrorMessage('');
      }, 5000);
    }
  };

  return (
    <section id="contact" className="py-16 bg-navy">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-ivory mb-6">
              Get In Touch
            </h2>
            <p className="text-xl text-ivory/80 mb-8 leading-relaxed">
              Ready to embark on your Tanzanian adventure? Contact our expert team 
              to plan your perfect safari, trek, or beach getaway.
            </p>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                  <Phone className="text-navy" size={20} />
                </div>
                <div>
                  <h3 className="text-ivory font-semibold">Phone</h3>
                  <p className="text-ivory/80">+255716297736</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                  <Mail className="text-navy" size={20} />
                </div>
                <div>
                  <h3 className="text-ivory font-semibold">Email</h3>
                  <p className="text-ivory/80">info@safarivista.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                  <MapPin className="text-navy" size={20} />
                </div>
                <div>
                  <h3 className="text-ivory font-semibold">Address</h3>
                  <p className="text-ivory/80">Arusha, Tanzania</p>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="mt-8 p-6 bg-slate-800/50 rounded-lg">
              <h3 className="text-ivory font-semibold mb-4">Working Hours</h3>
              <div className="space-y-2 text-ivory/80">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>9:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Emergency Only</span>
                </div>
              </div>
              
              {/* Urgent CTA */}
              <div className="mt-6 pt-4 border-t border-gray-600">
                <button 
                  onClick={() => window.open(`tel:+255716297736`, '_self')}
                  className="w-full px-6 py-4 bg-red-600 hover:bg-red-500 text-white rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2 animate-pulse hover:animate-none shadow-xl"
                >
                  <Phone size={20} />
                  <span>🔥 CALL NOW FOR INSTANT BOOKING!</span>
                </button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-800/50 rounded-2xl p-8">
            <h3 className="text-2xl font-playfair font-semibold text-ivory mb-6">
              Send us a Message
            </h3>

            {/* Success State */}
            {submitStatus === 'success' && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-white" size={24} />
                </div>
                <h4 className="text-ivory font-semibold mb-2">Message Sent Successfully!</h4>
                <p className="text-ivory/80">
                  Thank you for contacting us. We'll get back to you within 24 hours.
                </p>
              </div>
            )}

            {/* Error State */}
            {submitStatus === 'error' && (
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="text-red-400" size={20} />
                  <p className="text-red-400 font-medium">Error sending message</p>
                </div>
                <p className="text-red-300 text-sm mt-2">{errorMessage}</p>
              </div>
            )}

            {/* Contact Form */}
            {submitStatus !== 'success' && (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-ivory font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    {...register('name', { 
                      required: 'Full name is required',
                      minLength: { value: 2, message: 'Name must be at least 2 characters' }
                    })}
                    className={`w-full px-4 py-3 bg-slate-700 border rounded-lg text-ivory focus:outline-none transition-colors ${
                      errors.name ? 'border-red-500 focus:border-red-400' : 'border-slate-600 focus:border-gold'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-ivory font-medium mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register('email', { 
                      required: 'Email address is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Please enter a valid email address'
                      }
                    })}
                    className={`w-full px-4 py-3 bg-slate-700 border rounded-lg text-ivory focus:outline-none transition-colors ${
                      errors.email ? 'border-red-500 focus:border-red-400' : 'border-slate-600 focus:border-gold'
                    }`}
                    placeholder="Enter your email address"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-ivory font-medium mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    {...register('phone', {
                      pattern: {
                        value: /^[+]?[\d\s\-()]+$/,
                        message: 'Please enter a valid phone number'
                      }
                    })}
                    className={`w-full px-4 py-3 bg-slate-700 border rounded-lg text-ivory focus:outline-none transition-colors ${
                      errors.phone ? 'border-red-500 focus:border-red-400' : 'border-slate-600 focus:border-gold'
                    }`}
                    placeholder="Enter your phone number (optional)"
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-ivory font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    {...register('message', { 
                      required: 'Message is required',
                      minLength: { value: 10, message: 'Message must be at least 10 characters' }
                    })}
                    rows={5}
                    className={`w-full px-4 py-3 bg-slate-700 border rounded-lg text-ivory focus:outline-none transition-colors resize-none ${
                      errors.message ? 'border-red-500 focus:border-red-400' : 'border-slate-600 focus:border-gold'
                    }`}
                    placeholder="Tell us about your dream adventure..."
                  />
                  {errors.message && (
                    <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitStatus === 'loading'}
                  className={`w-full px-6 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                    submitStatus === 'loading'
                      ? 'bg-slate-600 text-slate-400 cursor-not-allowed'
                      : 'bg-gold text-navy hover:scale-105 hover:bg-yellow-400'
                  }`}
                >
                  {submitStatus === 'loading' ? (
                    <>
                      <Loader className="animate-spin" size={20} />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <span>Send Message</span>
                  )}
                </button>

                {/* Alternative Contact Methods */}
                <div className="pt-4 border-t border-slate-600">
                  <p className="text-ivory/60 text-sm text-center mb-4">
                    Or contact us directly for immediate assistance:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => window.open(`tel:+255716297736`, '_self')}
                      className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                    >
                      <Phone size={18} />
                      <span>Call Now</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.open(`https://wa.me/+255716297736?text=${encodeURIComponent('Hi! I would like to inquire about safari packages. Can you help me?')}`, '_blank')}
                      className="flex-1 px-4 py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                    >
                      <MessageSquare size={18} />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;