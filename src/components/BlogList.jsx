import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User } from 'lucide-react';

const BlogList = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Best Time to Visit Serengeti for the Great Migration",
      excerpt: "Discover the optimal timing to witness one of nature's most spectacular events - the Great Wildebeest Migration.",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      author: "John Safari",
      date: "October 10, 2024",
      category: "Wildlife",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Essential Packing Guide for Mount Kilimanjaro",
      excerpt: "Everything you need to know about preparing for your Kilimanjaro trek, from clothing to equipment.",
      image: "https://images.unsplash.com/photo-1650668302197-7f556c34cb91?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      author: "Sarah Mountain",
      date: "October 8, 2024",
      category: "Trekking",
      readTime: "8 min read"
    },
    {
      id: 3,
      title: "Hidden Gems of Zanzibar: Beyond the Beaches",
      excerpt: "Explore the cultural richness and hidden treasures of Zanzibar beyond its famous pristine beaches.",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      author: "Ahmed Coastal",
      date: "October 5, 2024",
      category: "Culture",
      readTime: "6 min read"
    }
  ];

  return (
    <section id="blog" className="py-16 bg-slate-900/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-ivory mb-4">
            Travel Stories & Tips
          </h2>
          <p className="text-xl text-ivory/80 max-w-3xl mx-auto leading-relaxed">
            Get inspired by our latest travel stories, expert tips, and insider knowledge 
            to make the most of your Tanzanian adventure.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-slate-800/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Featured Image */}
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-gold text-navy text-sm font-semibold rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-ivory/70 mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User size={14} />
                    <span>{post.author}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-playfair font-semibold text-ivory mb-3 group-hover:text-gold transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-ivory/80 mb-4 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-ivory/70">{post.readTime}</span>
                  <Link 
                    to={`/blog/${post.id}`}
                    className="flex items-center space-x-2 text-gold hover:text-ivory transition-colors group"
                  >
                    <span className="font-medium">Read More</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Posts Button */}
        <div className="text-center mt-12">
          <Link 
            to="/blog"
            className="px-8 py-4 border-2 border-gold text-gold rounded-full font-semibold text-lg hover:bg-gold hover:text-navy transition-all duration-300"
          >
            View All Posts
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogList;