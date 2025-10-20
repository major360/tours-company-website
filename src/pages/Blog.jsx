import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, User, Search, ArrowRight, Tag } from 'lucide-react';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Safari Tips', 'Wildlife', 'Kilimanjaro', 'Culture', 'Travel Guide'];

  const blogPosts = [
    {
      id: 1,
      title: "Best Time to Visit Serengeti for the Great Migration",
      excerpt: "Learn about the optimal timing to witness one of nature's greatest spectacles - the Great Migration. Our comprehensive guide covers seasonal patterns, wildlife movements, and expert tips for the ultimate safari experience.",
      category: "Safari Tips",
      author: "John Mwalimu",
      date: "March 15, 2024",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Migration", "Serengeti", "Safari Planning"]
    },
    {
      id: 2,
      title: "Training for Your Kilimanjaro Climb: A Complete Guide",
      excerpt: "Preparing for Africa's highest peak requires proper training and preparation. Our detailed guide covers fitness routines, gear recommendations, and mental preparation strategies for a successful summit.",
      category: "Kilimanjaro",
      author: "David Kiprotich",
      date: "March 10, 2024",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1650668302197-7f556c34cb91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Training", "Fitness", "Mountain Climbing"]
    },
    {
      id: 3,
      title: "Understanding Maasai Culture: A Respectful Approach",
      excerpt: "Dive deep into the rich traditions and customs of the Maasai people. Learn how to engage respectfully with local communities and understand the cultural significance of their way of life.",
      category: "Culture",
      author: "Sarah Mollel",
      date: "March 5, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Maasai", "Cultural Tourism", "Traditions"]
    },
    {
      id: 4,
      title: "Big Five Photography: Tips from Professional Safari Guides",
      excerpt: "Capture stunning wildlife photographs with expert advice from our experienced guides. Learn about camera settings, positioning, and patience required for the perfect shot of Africa's Big Five.",
      category: "Wildlife",
      author: "John Mwalimu",
      date: "February 28, 2024",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Photography", "Big Five", "Wildlife"]
    },
    {
      id: 5,
      title: "Zanzibar Island Hopping: Beyond the Beaches",
      excerpt: "Discover the hidden gems of Zanzibar's archipelago. From spice tours to historical sites, explore the cultural richness and natural beauty beyond the famous pristine beaches.",
      category: "Travel Guide",
      author: "Sarah Mollel",
      date: "February 20, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Zanzibar", "Island Hopping", "Cultural Sites"]
    },
    {
      id: 6,
      title: "Packing Essentials for Your Tanzania Safari",
      excerpt: "A comprehensive packing checklist for your African adventure. From clothing recommendations to essential gear, ensure you're prepared for any situation in the wilderness.",
      category: "Safari Tips",
      author: "David Kiprotich",
      date: "February 15, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1549366021-9f761d040a94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Packing", "Safari Gear", "Travel Tips"]
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts[0];

  return (
    <div className="min-h-screen bg-navy pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-navy">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-playfair font-bold text-ivory mb-6">
              Safari Stories & Travel Tips
            </h1>
            <p className="text-xl text-ivory/80 max-w-3xl mx-auto leading-relaxed">
              Expert insights, travel guides, and inspiring stories from the heart of Tanzania. 
              Your ultimate resource for planning an unforgettable African adventure.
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
                  placeholder="Search articles, topics..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-ivory placeholder-ivory/50 focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-ivory focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
              >
                {categories.map(category => (
                  <option key={category} value={category} className="bg-slate-800 text-ivory">
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="text-center mb-8">
              <p className="text-ivory/70">
                Showing {filteredPosts.length} of {blogPosts.length} articles
                {searchTerm && ` for "${searchTerm}"`}
                {selectedCategory !== 'All' && ` in ${selectedCategory}`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {!searchTerm && selectedCategory === 'All' && (
        <section className="py-16 bg-slate-900/30">
          <div className="container-custom">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-playfair font-bold text-ivory mb-2">Featured Article</h2>
              <div className="w-16 h-1 bg-gold mx-auto"></div>
            </div>
            
            <div className="max-w-6xl mx-auto">
              <div className="bg-slate-800/50 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-64 lg:h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-gold text-navy text-sm font-semibold rounded-full">
                        Featured
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="mb-4">
                      <span className="px-3 py-1 bg-slate-700 text-gold text-sm rounded-full">
                        {featuredPost.category}
                      </span>
                    </div>
                    
                    <h3 className="text-2xl lg:text-3xl font-playfair font-bold text-ivory mb-4 leading-tight">
                      {featuredPost.title}
                    </h3>
                    
                    <p className="text-ivory/80 leading-relaxed mb-6">
                      {featuredPost.excerpt}
                    </p>
                    
                    <div className="flex items-center text-ivory/60 text-sm mb-6 space-x-6">
                      <div className="flex items-center space-x-2">
                        <User size={16} />
                        <span>{featuredPost.author}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar size={16} />
                        <span>{featuredPost.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock size={16} />
                        <span>{featuredPost.readTime}</span>
                      </div>
                    </div>
                    
                    <Link 
                      to={`/blog/${featuredPost.id}`}
                      className="flex items-center space-x-2 text-gold font-semibold hover:text-yellow-400 transition-colors group"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="container-custom">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article key={post.id} className="bg-slate-800/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-gold text-navy text-xs font-semibold rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-playfair font-semibold text-ivory mb-3 group-hover:text-gold transition-colors leading-tight">
                      {post.title}
                    </h3>
                    
                    <p className="text-ivory/80 mb-4 leading-relaxed text-sm">
                      {post.excerpt.substring(0, 120)}...
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {post.tags.slice(0, 2).map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-slate-700 text-ivory/70 text-xs rounded flex items-center space-x-1">
                          <Tag size={10} />
                          <span>{tag}</span>
                        </span>
                      ))}
                      {post.tags.length > 2 && (
                        <span className="px-2 py-1 bg-slate-700 text-ivory/70 text-xs rounded">
                          +{post.tags.length - 2}
                        </span>
                      )}
                    </div>

                    {/* Meta Info */}
                    <div className="flex items-center text-ivory/60 text-xs mb-4 space-x-4">
                      <div className="flex items-center space-x-1">
                        <User size={12} />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={12} />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={12} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    {/* Read More Button */}
                    <Link 
                      to={`/blog/${post.id}`}
                      className="flex items-center space-x-2 text-gold font-medium hover:text-yellow-400 transition-all group-hover:translate-x-1 transform"
                    >
                      <span>Read More</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* No Results */
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="text-ivory/50" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-ivory mb-2">No articles found</h3>
                <p className="text-ivory/70 mb-6">
                  Try adjusting your search terms or browse different categories to find the content you're looking for.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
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

      {/* Newsletter Signup */}
      <section className="py-20 bg-slate-900/50">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-ivory mb-6">
              Stay Updated with Safari Insights
            </h2>
            <p className="text-xl text-ivory/80 mb-8">
              Get the latest travel tips, wildlife updates, and exclusive offers delivered to your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-ivory placeholder-ivory/50 focus:outline-none focus:border-gold transition-colors"
              />
              <button className="px-6 py-3 bg-gold text-navy rounded-lg font-semibold hover:scale-105 transition-transform duration-300">
                Subscribe
              </button>
            </div>
            
            <p className="text-ivory/50 text-sm mt-4">
              No spam, unsubscribe anytime. Your privacy is our priority.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-navy">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-ivory mb-6">
            Ready to Experience Tanzania?
          </h2>
          <p className="text-xl text-ivory/80 mb-8 max-w-2xl mx-auto">
            Turn these inspiring stories into your own adventure. Let our expert team help you plan 
            the perfect Tanzanian safari experience.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button 
              onClick={() => window.open(`tel:+255716297736`, '_self')}
              className="px-8 py-4 bg-gold text-navy rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 flex items-center space-x-2"
            >
              <span>📞 Plan My Safari</span>
            </button>
            <button 
              onClick={() => window.open(`https://wa.me/+255716297736?text=${encodeURIComponent('Hi! I read your blog and would love to book a safari. Can you help me plan something amazing?')}`, '_blank')}
              className="px-8 py-4 border-2 border-gold text-gold rounded-full font-bold text-lg hover:bg-gold hover:text-navy transition-all duration-300"
            >
              💬 Get Custom Quote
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

export default Blog;