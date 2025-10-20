import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Mail, 
  Phone, 
  MapPin,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', path: '/about', external: false },
    { name: 'Our Tours', path: '/tours', external: false },
    { name: 'Gallery', path: '/gallery', external: false },
    { name: 'Blog', path: '/blog', external: false },
    { name: 'Contact', path: '/contact', external: false },
  ];

  const popularTours = [
    { name: 'Serengeti Safari', path: '/tours?search=Serengeti', external: false },
    { name: 'Kilimanjaro Trek', path: '/tours?search=Kilimanjaro', external: false },
    { name: 'Zanzibar Beach', path: '/tours?search=Zanzibar', external: false },
    { name: 'Ngorongoro Crater', path: '/tours?search=Ngorongoro', external: false },
    { name: 'Tarangire Park', path: '/tours?search=Tarangire', external: false },
    { name: 'Cultural Tours', path: '/tours?search=Culture', external: false },
  ];

  const socialLinks = [
    { 
      icon: Facebook, 
      label: 'Facebook', 
      url: 'https://facebook.com/safarivista' 
    },
    { 
      icon: Instagram, 
      label: 'Instagram', 
      url: 'https://instagram.com/safarivista' 
    },
    { 
      icon: Twitter, 
      label: 'Twitter', 
      url: 'https://twitter.com/safarivista' 
    }
  ];

  const legalLinks = [
    { 
      name: 'Privacy Policy', 
      url: 'https://www.termsfeed.com/privacy-policy-generator/', 
      external: true 
    },
    { 
      name: 'Terms of Service', 
      url: 'https://www.termsofservicegenerator.net/', 
      external: true 
    },
    { 
      name: 'Sitemap', 
      path: '/sitemap', 
      external: false 
    },
    { 
      name: 'Admin', 
      path: '/admin/login', 
      external: false 
    }
  ];

  const handleContactClick = (type, value) => {
    switch (type) {
      case 'phone':
        window.open(`tel:${value}`, '_self');
        break;
      case 'email':
        window.open(`mailto:${value}?subject=Safari Inquiry from Website`, '_self');
        break;
      case 'whatsapp': {
        const message = encodeURIComponent('Hi! I found your contact info on the website and would like to learn more about your safari packages.');
        window.open(`https://wa.me/${value}?text=${message}`, '_blank');
        break;
      }
      default:
        break;
    }
  };

  return (
    <footer className="relative">
      {/* Visual Separator with decorative elements */}
      <div className="relative">
        <div className="w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-navy rounded-full"></div>
          </div>
        </div>
      </div>
      
      {/* Footer Content */}
      <div className="bg-slate-900 text-gray-300 py-16 px-6 border-t border-slate-700">
        <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <h3 className="text-2xl font-playfair font-bold text-gold">
                SafariVista
              </h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Your premier partner for unforgettable Tanzanian adventures. 
              From the Serengeti plains to Kilimanjaro's peak, we create 
              memories that last a lifetime.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4 pt-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <IconComponent size={18} />
                    <ExternalLink size={8} className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-ivory mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  {link.external ? (
                    <a
                      href={link.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gold transition-colors duration-300 flex items-center space-x-1 group"
                    >
                      <span>{link.name}</span>
                      <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ) : (
                    <Link
                      to={link.path}
                      className="hover:text-gold transition-colors duration-300 flex items-center space-x-1 group"
                    >
                      <span>{link.name}</span>
                      <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tours */}
          <div>
            <h4 className="text-lg font-semibold text-ivory mb-4">Popular Tours</h4>
            <ul className="space-y-3">
              {popularTours.map((tour) => (
                <li key={tour.name}>
                  <Link
                    to={tour.path}
                    className="hover:text-gold transition-colors duration-300 flex items-center space-x-1 group"
                  >
                    <span>{tour.name}</span>
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-ivory mb-4">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-gold mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="font-medium text-ivory">Address</p>
                  <button
                    onClick={() => window.open('https://goo.gl/maps/TanzaniaArusha', '_blank')}
                    className="text-sm hover:text-gold transition-colors cursor-pointer text-left"
                  >
                    Arusha, Tanzania<br />East Africa
                  </button>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Phone className="text-gold mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="font-medium text-ivory">Phone</p>
                  <div className="flex flex-col space-y-1">
                    <button
                      onClick={() => handleContactClick('phone', '+255716297736')}
                      className="text-sm hover:text-gold transition-colors text-left"
                    >
                      +255716297736
                    </button>
                    <button
                      onClick={() => handleContactClick('whatsapp', '+255716297736')}
                      className="text-xs text-green-400 hover:text-green-300 transition-colors text-left"
                    >
                      💬 WhatsApp Available
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Mail className="text-gold mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="font-medium text-ivory">Email</p>
                  <button
                    onClick={() => handleContactClick('email', 'info@safarivista.com')}
                    className="text-sm hover:text-gold transition-colors text-left"
                  >
                    info@safarivista.com
                  </button>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-6 pt-4 border-t border-gray-700">
              <p className="text-sm text-gray-400 mb-2">Certified & Licensed</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-slate-800 text-xs rounded">TATO</span>
                <span className="px-2 py-1 bg-slate-800 text-xs rounded">TANAPA</span>
                <span className="px-2 py-1 bg-slate-800 text-xs rounded">Licensed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400 text-center md:text-left">
              © {currentYear} SafariVista Adventures. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              {legalLinks.map((link) => (
                link.external ? (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold transition-colors flex items-center space-x-1"
                  >
                    <span>{link.name}</span>
                    <ExternalLink size={10} />
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                )
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </footer>
  );
};

export default Footer;