import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Eye, 
  Calendar, 
  Tag,
  TrendingUp,
  Users,
  Clock,
  Filter
} from 'lucide-react';
import BlogForm from '../components/BlogForm';

const AdminBlog = () => {
  const [blogPosts, setBlogPosts] = useState([
    {
      id: 1,
      title: "Best Time to Visit Serengeti National Park",
      slug: "best-time-visit-serengeti-national-park",
      excerpt: "Discover the optimal seasons for wildlife viewing and the Great Migration in Tanzania's premier safari destination.",
      content: "The Serengeti National Park is one of the most famous wildlife reserves in the world...",
      category: "Safari Tips",
      tags: ["Serengeti", "Wildlife", "Safari", "Tanzania"],
      status: "published",
      author: "Safari Guide",
      publishDate: "2025-01-15",
      readTime: "5 min read",
      views: 1250,
      image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      metaTitle: "Best Time to Visit Serengeti National Park - Safari Guide",
      metaDescription: "Discover the optimal seasons for wildlife viewing and the Great Migration in Tanzania's premier safari destination."
    },
    {
      id: 2,
      title: "Preparing for Your Kilimanjaro Trek",
      slug: "preparing-kilimanjaro-trek-guide",
      excerpt: "Essential guide to training, equipment, and what to expect when climbing Africa's highest peak.",
      content: "Mount Kilimanjaro is Africa's highest mountain and one of the most popular trekking destinations...",
      category: "Trekking",
      tags: ["Kilimanjaro", "Trekking", "Mountain", "Adventure"],
      status: "draft",
      author: "Mountain Guide",
      publishDate: "2025-01-20",
      readTime: "8 min read",
      views: 0,
      image: "https://images.unsplash.com/photo-1650668302197-7f556c34cb91?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      metaTitle: "Complete Guide to Preparing for Your Kilimanjaro Trek",
      metaDescription: "Essential guide to training, equipment, and what to expect when climbing Africa's highest peak."
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  const categories = ['All', 'Safari Tips', 'Trekking', 'Travel Guide', 'Wildlife', 'Culture', 'Photography'];
  const statuses = ['All', 'Published', 'Draft', 'Scheduled'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || post.category === filterCategory;
    const matchesStatus = filterStatus === 'All' || 
                         post.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleAddPost = () => {
    setEditingPost(null);
    setShowModal(true);
  };

  const handleEditPost = (post) => {
    setEditingPost(post);
    setShowModal(true);
  };

  const handleDeletePost = (postId) => {
    if (window.confirm('Are you sure you want to delete this blog post? This action cannot be undone.')) {
      setBlogPosts(blogPosts.filter(post => post.id !== postId));
    }
  };

  const handleSavePost = (postData) => {
    if (editingPost) {
      // Update existing post
      setBlogPosts(blogPosts.map(post => 
        post.id === editingPost.id ? postData : post
      ));
    } else {
      // Add new post
      setBlogPosts([...blogPosts, postData]);
    }
    setShowModal(false);
    setEditingPost(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const totalViews = blogPosts.reduce((sum, post) => sum + post.views, 0);
  const publishedPosts = blogPosts.filter(post => post.status === 'published').length;
  const draftPosts = blogPosts.filter(post => post.status === 'draft').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Blog Management</h1>
          <p className="text-slate-600">Create and manage blog posts</p>
        </div>
        <button 
          onClick={handleAddPost}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>New Post</span>
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-slate-900">{blogPosts.length}</p>
              <p className="text-slate-600 text-sm">Total Posts</p>
            </div>
            <FileText className="text-blue-600" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-slate-900">{publishedPosts}</p>
              <p className="text-slate-600 text-sm">Published</p>
            </div>
            <TrendingUp className="text-green-600" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-slate-900">{draftPosts}</p>
              <p className="text-slate-600 text-sm">Drafts</p>
            </div>
            <Clock className="text-yellow-600" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-slate-900">{totalViews.toLocaleString()}</p>
              <p className="text-slate-600 text-sm">Total Views</p>
            </div>
            <Users className="text-purple-600" size={24} />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search blog posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <select 
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="pl-10 pr-8 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category} Category</option>
              ))}
            </select>
          </div>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
          >
            {statuses.map(status => (
              <option key={status} value={status}>{status} Status</option>
            ))}
          </select>
        </div>
      </div>

      {/* Blog Posts List */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
                  Post
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
                  Views
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-900 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredPosts.map((post) => (
                <tr key={post.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-slate-900 truncate">
                          {post.title}
                        </h3>
                        <p className="text-sm text-slate-600 truncate mt-1">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center space-x-2 mt-2">
                          <span className="text-xs text-slate-500">{post.readTime}</span>
                          <span className="text-xs text-slate-400">•</span>
                          <span className="text-xs text-slate-500">by {post.author}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      <Tag size={12} className="mr-1" />
                      {post.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                      {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    {post.views.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-slate-900">
                      {new Date(post.publishDate).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-slate-500 flex items-center mt-1">
                      <Calendar size={12} className="mr-1" />
                      {post.status === 'published' ? 'Published' : 'Scheduled'}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        onClick={() => window.open(`/blog/${post.slug}`, '_blank')}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Preview"
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        onClick={() => handleEditPost(post)}
                        className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDeletePost(post.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <FileText className="mx-auto mb-4 text-slate-400" size={48} />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No posts found</h3>
            <p className="text-slate-600 mb-6">
              {searchTerm || filterCategory !== 'All' || filterStatus !== 'All'
                ? 'Try adjusting your search or filter criteria.'
                : 'Get started by creating your first blog post.'}
            </p>
            {(!searchTerm && filterCategory === 'All' && filterStatus === 'All') && (
              <button
                onClick={handleAddPost}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Create Your First Post
              </button>
            )}
          </div>
        )}
      </div>

      {/* Blog Form Modal */}
      {showModal && (
        <BlogForm
          post={editingPost}
          onSave={handleSavePost}
          onClose={() => {
            setShowModal(false);
            setEditingPost(null);
          }}
        />
      )}

      {/* Enhanced Features Notice */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <FileText className="mx-auto mb-4 text-green-500" size={48} />
        <h3 className="text-lg font-semibold text-green-900 mb-2">Enhanced Blog Management Active!</h3>
        <p className="text-green-700">
          Full blog management with rich text editor, SEO optimization, scheduling, and advanced formatting is now available.
        </p>
      </div>
    </div>
  );
};

export default AdminBlog;