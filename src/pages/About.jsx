import React from 'react';
import { Users, Award, Globe, Heart, Shield, Star, Camera, Map } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, label: "Happy Travelers", value: "2,500+" },
    { icon: Award, label: "Years Experience", value: "15+" },
    { icon: Globe, label: "Destinations", value: "25+" },
    { icon: Star, label: "5-Star Reviews", value: "98%" }
  ];

  const values = [
    {
      icon: Heart,
      title: "Passion for Wildlife",
      description: "Our deep love for Tanzania's wildlife and landscapes drives everything we do. We're not just tour operators - we're conservationists and storytellers."
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Your safety is our top priority. All our guides are certified, our vehicles are regularly maintained, and we carry comprehensive insurance."
    },
    {
      icon: Globe,
      title: "Responsible Tourism",
      description: "We believe in tourism that benefits local communities and protects the environment. A portion of every tour supports conservation efforts."
    }
  ];

  const team = [
    {
      name: "John Mwalimu",
      role: "Founder & Lead Guide",
      experience: "15 years",
      specialty: "Big Five Safaris",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "Born and raised in Arusha, John has been exploring Tanzania's wilderness since childhood. His expertise and passion make every safari unforgettable."
    },
    {
      name: "Sarah Mollel",
      role: "Operations Manager",
      experience: "12 years",
      specialty: "Cultural Tours",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "Sarah coordinates all our operations with meticulous attention to detail. Her background in hospitality ensures every aspect of your trip is perfect."
    },
    {
      name: "David Kiprotich",
      role: "Kilimanjaro Guide",
      experience: "10 years",
      specialty: "Mountain Trekking",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "With over 200 successful Kilimanjaro summits, David knows every trail and weather pattern. Your safety and success are his mission."
    }
  ];

  return (
    <div className="min-h-screen bg-navy pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-navy">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-playfair font-bold text-ivory mb-6">
              About SafariVista Adventures
            </h1>
            <p className="text-xl text-ivory/80 leading-relaxed mb-8">
              For over 15 years, we've been crafting extraordinary safari experiences that connect travelers 
              with Tanzania's incredible wildlife, stunning landscapes, and rich cultural heritage.
            </p>
            <div className="w-32 h-1 bg-gold mx-auto"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-900/30">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="text-gold" size={32} />
                  </div>
                  <div className="text-3xl font-bold text-ivory mb-2">{stat.value}</div>
                  <div className="text-ivory/70">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-ivory mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-ivory/80 leading-relaxed">
                <p>
                  SafariVista Adventures was born from a simple dream: to share the magic of Tanzania's wilderness 
                  with the world. Founded in 2009 by local guide John Mwalimu, we started with just one vehicle 
                  and an unshakeable passion for wildlife conservation.
                </p>
                <p>
                  Today, we're proud to be one of Tanzania's most trusted safari operators, but our mission 
                  remains the same - creating authentic, transformative experiences that respect both wildlife 
                  and local communities.
                </p>
                <p>
                  Every safari we organize contributes to conservation efforts and community development 
                  programs. When you travel with us, you're not just seeing Tanzania - you're helping 
                  preserve it for future generations.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Safari guides with wildlife"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/20 rounded-full"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-slate-800/50 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-slate-900/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-ivory mb-6">
              Our Values
            </h2>
            <p className="text-xl text-ivory/80 max-w-3xl mx-auto">
              These core principles guide every decision we make and every experience we create.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="bg-slate-800/50 rounded-2xl p-8 text-center hover:bg-slate-800/70 transition-colors duration-300">
                  <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="text-gold" size={32} />
                  </div>
                  <h3 className="text-xl font-playfair font-semibold text-ivory mb-4">
                    {value.title}
                  </h3>
                  <p className="text-ivory/80 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-ivory mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-ivory/80 max-w-3xl mx-auto">
              Our experienced guides and staff are the heart of SafariVista Adventures. 
              They bring decades of local knowledge and genuine passion to every expedition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-slate-800/50 rounded-2xl overflow-hidden hover:bg-slate-800/70 transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-navy/90 backdrop-blur-sm rounded-lg p-3">
                      <div className="text-ivory font-semibold">{member.experience}</div>
                      <div className="text-gold text-sm">{member.specialty}</div>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-playfair font-semibold text-ivory mb-2">
                    {member.name}
                  </h3>
                  <p className="text-gold font-medium mb-4">{member.role}</p>
                  <p className="text-ivory/80 leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Partnerships */}
      <section className="py-20 bg-slate-900/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-ivory mb-6">
              Certifications & Partnerships
            </h2>
            <p className="text-xl text-ivory/80 max-w-3xl mx-auto">
              We're proud members of leading tourism organizations and conservation initiatives.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "Tanzania Tourism Association",
              "African Travel & Tourism Association",
              "Wildlife Conservation Society",
              "Kilimanjaro Porters Assistance Project"
            ].map((cert, index) => (
              <div key={index} className="bg-slate-800/50 rounded-xl p-6 text-center hover:bg-slate-800/70 transition-colors duration-300">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-gold" size={24} />
                </div>
                <p className="text-ivory font-medium text-sm">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-ivory mb-6">
              Why Choose SafariVista Adventures?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Camera,
                title: "Expert Photography Guidance",
                description: "Our guides are skilled photographers who'll help you capture the perfect wildlife shots."
              },
              {
                icon: Map,
                title: "Local Knowledge",
                description: "Born and raised in Tanzania, our team knows the best spots and timing for wildlife viewing."
              },
              {
                icon: Shield,
                title: "Fully Licensed & Insured",
                description: "We meet all safety standards and carry comprehensive insurance for your peace of mind."
              },
              {
                icon: Heart,
                title: "Small Group Focus",
                description: "We keep groups small to ensure personalized attention and minimal environmental impact."
              }
            ].map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="text-gold" size={28} />
                  </div>
                  <h3 className="text-lg font-semibold text-ivory mb-3">{feature.title}</h3>
                  <p className="text-ivory/80 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-navy">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-ivory mb-6">
            Ready to Start Your Adventure?
          </h2>
          <p className="text-xl text-ivory/80 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied travelers who have experienced the magic of Tanzania with SafariVista Adventures.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button 
              onClick={() => window.open(`tel:+255716297736`, '_self')}
              className="px-8 py-4 bg-gold text-navy rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 flex items-center space-x-2"
            >
              <span>📞 Call Us Now</span>
            </button>
            <button 
              onClick={() => window.open(`https://wa.me/+255716297736?text=${encodeURIComponent('Hi! I would like to learn more about your safari packages. Can you help me?')}`, '_blank')}
              className="px-8 py-4 border-2 border-gold text-gold rounded-full font-bold text-lg hover:bg-gold hover:text-navy transition-all duration-300"
            >
              💬 Get Quote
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

export default About;