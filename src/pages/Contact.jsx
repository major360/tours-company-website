import React from 'react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  return (
    <div className="min-h-screen bg-navy pt-20">
      <ContactForm />
      
      {/* Footer Preparation Section */}
      <section className="py-8 bg-gradient-to-b from-navy to-transparent">
        <div className="container-custom">
          <div className="text-center">
            <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;