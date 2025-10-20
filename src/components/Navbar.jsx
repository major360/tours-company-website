import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Tours', href: '/tours' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
      isScrolled 
        ? 'bg-navy/95 backdrop-blur-sm shadow-lg border-gold/20' 
        : 'bg-navy/90 backdrop-blur-md shadow-md border-ivory/10'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between py-6">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-playfair font-bold text-gold text-shadow-sm">
              SafariVista
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-ivory hover:text-gold transition-colors duration-300 font-medium text-shadow-sm"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Book Now Button */}
          <div className="hidden lg:block">
            <Link 
              to="/contact"
              className="px-6 py-3 bg-gold text-navy rounded-full font-semibold hover:scale-105 hover:bg-gold/90 transition-all duration-300 flex items-center space-x-2 shadow-lg"
            >
              <Phone size={18} />
              <span>Book Now</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-ivory hover:text-gold transition-colors p-2 rounded-lg hover:bg-ivory/10"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden bg-navy/98 backdrop-blur-md rounded-lg mt-2 py-4 border border-ivory/10 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="block px-4 py-3 text-ivory hover:text-gold transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-4 pt-3">
              <Link
                to="/contact"
                className="w-full px-6 py-3 bg-gold text-navy rounded-full font-semibold hover:scale-105 transition-transform duration-300 flex items-center justify-center space-x-2"
                onClick={() => setIsOpen(false)}
              >
                <Phone size={18} />
                <span>Book Now</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;