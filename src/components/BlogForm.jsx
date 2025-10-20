import React, { useState, useEffect } from 'react';
import { 
  X, 
  Save, 
  Eye, 
  Upload, 
  Plus, 
  Minus, 
  Calendar,
  Tag,
  FileText,
  Image as ImageIcon,
  AlertCircle,
  Bold,
  Italic,
  Underline,
  List,
  Link,
  Quote
} from 'lucide-react';

const BlogForm = ({ post, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 'Safari Tips',
    tags: [''],
    featuredImage: '',
    status: 'draft',
    publishDate: '',
    metaTitle: '',
    metaDescription: '',
    readTime: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [activeTab, setActiveTab] = useState('content');

  const categories = [
    'Safari Tips',
    'Trekking Guide',
    'Travel Guide',
    'Wildlife',
    'Culture',
    'Photography',
    'Conservation',
    'Adventure'
  ];

  useEffect(() => {
    if (post) {
      setFormData({
        title: post.title || '',
        slug: post.slug || '',
        excerpt: post.excerpt || '',
        content: post.content || '',
        category: post.category || 'Safari Tips',
        tags: post.tags || [''],
        featuredImage: post.image || '',
        status: post.status || 'draft',
        publishDate: post.publishDate || '',
        metaTitle: post.metaTitle || '',
        metaDescription: post.metaDescription || '',
        readTime: post.readTime || ''
      });
      setImagePreview(post.image || '');
    }
  }, [post]);

  useEffect(() => {
    // Auto-generate slug from title
    if (formData.title && !post) {
      const slug = formData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      setFormData(prev => ({ ...prev, slug }));
    }
  }, [formData.title, post]);

  useEffect(() => {
    // Calculate word count and estimated read time
    const words = formData.content.split(/\s+/).filter(word => word.length > 0);
    setWordCount(words.length);
    
    // Average reading speed: 200 words per minute
    const readTime = Math.max(1, Math.ceil(words.length / 200));
    setFormData(prev => ({ ...prev, readTime: `${readTime} min read` }));
  }, [formData.content]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Blog title is required';
    }

    if (!formData.slug.trim()) {
      newErrors.slug = 'URL slug is required';
    }

    if (!formData.excerpt.trim()) {
      newErrors.excerpt = 'Blog excerpt is required';
    } else if (formData.excerpt.length < 50) {
      newErrors.excerpt = 'Excerpt must be at least 50 characters';
    }

    if (!formData.content.trim()) {
      newErrors.content = 'Blog content is required';
    } else if (formData.content.length < 200) {
      newErrors.content = 'Content must be at least 200 characters';
    }

    if (!formData.featuredImage.trim()) {
      newErrors.featuredImage = 'Featured image is required';
    }

    const validTags = formData.tags.filter(tag => tag.trim());
    if (validTags.length < 1) {
      newErrors.tags = 'At least 1 tag is required';
    }

    if (formData.status === 'published' && !formData.publishDate) {
      newErrors.publishDate = 'Publish date is required for published posts';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleImageChange = (value) => {
    handleInputChange('featuredImage', value);
    setImagePreview(value);
  };

  const handleTagChange = (index, value) => {
    const newTags = [...formData.tags];
    newTags[index] = value;
    handleInputChange('tags', newTags);
  };

  const addTag = () => {
    handleInputChange('tags', [...formData.tags, '']);
  };

  const removeTag = (index) => {
    if (formData.tags.length > 1) {
      const newTags = formData.tags.filter((_, i) => i !== index);
      handleInputChange('tags', newTags);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Filter out empty tags
      const cleanedTags = formData.tags.filter(tag => tag.trim());
      
      const blogData = {
        ...formData,
        tags: cleanedTags,
        id: post?.id || Date.now(),
        author: post?.author || 'Admin',
        created: post?.created || new Date().toISOString().split('T')[0],
        views: post?.views || 0,
        wordCount
      };

      // Auto-generate meta fields if empty
      if (!blogData.metaTitle) {
        blogData.metaTitle = blogData.title;
      }
      if (!blogData.metaDescription) {
        blogData.metaDescription = blogData.excerpt.substring(0, 160);
      }

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      onSave(blogData);
      onClose();
    } catch (error) {
      console.error('Error saving blog post:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const insertTextAtCursor = (textarea, text) => {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentValue = textarea.value;
    
    const newValue = currentValue.substring(0, start) + text + currentValue.substring(end);
    handleInputChange('content', newValue);
    
    // Set cursor position after inserted text
    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + text.length;
      textarea.focus();
    }, 0);
  };

  const formatText = (format) => {
    const textarea = document.getElementById('content-textarea');
    if (!textarea) return;

    const formatMap = {
      bold: '**Bold Text**',
      italic: '*Italic Text*',
      underline: '__Underlined Text__',
      quote: '\n> Quote text\n',
      list: '\n- List item\n',
      link: '[Link Text](https://example.com)'
    };

    insertTextAtCursor(textarea, formatMap[format] || '');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {post ? 'Edit Blog Post' : 'Create New Blog Post'}
            </h2>
            <p className="text-slate-600 text-sm">
              {wordCount} words • {formData.readTime}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* Tabs */}
          <div className="flex space-x-1 mb-6 bg-slate-100 p-1 rounded-lg">
            {['content', 'settings', 'seo'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Content Tab */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Main Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Title */}
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Blog Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      placeholder="Enter blog post title"
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors text-lg ${
                        errors.title ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                      }`}
                    />
                    {errors.title && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle size={14} className="mr-1" />
                        {errors.title}
                      </p>
                    )}
                  </div>

                  {/* URL Slug */}
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      URL Slug *
                    </label>
                    <div className="flex items-center">
                      <span className="text-sm text-slate-500 bg-slate-100 px-3 py-3 rounded-l-lg border border-r-0">
                        safarivista.com/blog/
                      </span>
                      <input
                        type="text"
                        value={formData.slug}
                        onChange={(e) => handleInputChange('slug', e.target.value)}
                        placeholder="url-slug"
                        className={`flex-1 px-4 py-3 border rounded-r-lg focus:outline-none transition-colors ${
                          errors.slug ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                        }`}
                      />
                    </div>
                    {errors.slug && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle size={14} className="mr-1" />
                        {errors.slug}
                      </p>
                    )}
                  </div>

                  {/* Excerpt */}
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Blog Excerpt *
                    </label>
                    <textarea
                      value={formData.excerpt}
                      onChange={(e) => handleInputChange('excerpt', e.target.value)}
                      placeholder="Write a compelling excerpt that summarizes your blog post..."
                      rows={3}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors resize-none ${
                        errors.excerpt ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                      }`}
                    />
                    <div className="flex justify-between items-center mt-2">
                      {errors.excerpt ? (
                        <p className="text-sm text-red-600 flex items-center">
                          <AlertCircle size={14} className="mr-1" />
                          {errors.excerpt}
                        </p>
                      ) : (
                        <p className="text-sm text-slate-500">
                          {formData.excerpt.length} characters (minimum 50)
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Content Editor */}
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Blog Content *
                    </label>
                    
                    {/* Formatting Toolbar */}
                    <div className="flex flex-wrap items-center gap-2 p-3 bg-slate-50 border border-slate-300 rounded-t-lg">
                      <button
                        type="button"
                        onClick={() => formatText('bold')}
                        className="p-2 hover:bg-slate-200 rounded transition-colors"
                        title="Bold"
                      >
                        <Bold size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => formatText('italic')}
                        className="p-2 hover:bg-slate-200 rounded transition-colors"
                        title="Italic"
                      >
                        <Italic size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => formatText('underline')}
                        className="p-2 hover:bg-slate-200 rounded transition-colors"
                        title="Underline"
                      >
                        <Underline size={16} />
                      </button>
                      <div className="w-px h-6 bg-slate-300"></div>
                      <button
                        type="button"
                        onClick={() => formatText('quote')}
                        className="p-2 hover:bg-slate-200 rounded transition-colors"
                        title="Quote"
                      >
                        <Quote size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => formatText('list')}
                        className="p-2 hover:bg-slate-200 rounded transition-colors"
                        title="List"
                      >
                        <List size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => formatText('link')}
                        className="p-2 hover:bg-slate-200 rounded transition-colors"
                        title="Link"
                      >
                        <Link size={16} />
                      </button>
                    </div>

                    <textarea
                      id="content-textarea"
                      value={formData.content}
                      onChange={(e) => handleInputChange('content', e.target.value)}
                      placeholder="Write your blog content here... You can use markdown formatting."
                      rows={16}
                      className={`w-full px-4 py-3 border border-t-0 rounded-b-lg focus:outline-none transition-colors resize-none font-mono text-sm ${
                        errors.content ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                      }`}
                    />
                    {errors.content && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle size={14} className="mr-1" />
                        {errors.content}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Column - Sidebar */}
                <div className="space-y-6">
                  {/* Featured Image */}
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Featured Image *
                    </label>
                    <input
                      type="url"
                      value={formData.featuredImage}
                      onChange={(e) => handleImageChange(e.target.value)}
                      placeholder="https://example.com/image.jpg"
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors ${
                        errors.featuredImage ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                      }`}
                    />
                    {errors.featuredImage && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle size={14} className="mr-1" />
                        {errors.featuredImage}
                      </p>
                    )}
                    
                    {/* Image Preview */}
                    {imagePreview && (
                      <div className="mt-3">
                        <div className="relative w-full h-32 rounded-lg overflow-hidden border border-slate-200">
                          <img
                            src={imagePreview}
                            alt="Featured preview"
                            className="w-full h-full object-cover"
                            onError={() => setImagePreview('')}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Category */}
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => handleInputChange('category', e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Status & Publish Date */}
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Status
                      </label>
                      <select
                        value={formData.status}
                        onChange={(e) => handleInputChange('status', e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                        <option value="scheduled">Scheduled</option>
                      </select>
                    </div>

                    {formData.status !== 'draft' && (
                      <div>
                        <label className="block text-sm font-medium text-slate-900 mb-2">
                          Publish Date
                        </label>
                        <input
                          type="datetime-local"
                          value={formData.publishDate}
                          onChange={(e) => handleInputChange('publishDate', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors ${
                            errors.publishDate ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                          }`}
                        />
                        {errors.publishDate && (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle size={14} className="mr-1" />
                            {errors.publishDate}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-sm font-medium text-slate-900">
                    Tags *
                  </label>
                  <button
                    type="button"
                    onClick={addTag}
                    className="text-blue-600 hover:text-blue-700 flex items-center space-x-1 text-sm"
                  >
                    <Plus size={16} />
                    <span>Add Tag</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {formData.tags.map((tag, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={tag}
                        onChange={(e) => handleTagChange(index, e.target.value)}
                        placeholder={`Tag ${index + 1}`}
                        className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                      />
                      {formData.tags.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeTag(index)}
                          className="p-2 text-red-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                
                {errors.tags && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <AlertCircle size={14} className="mr-1" />
                    {errors.tags}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* SEO Tab */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">SEO Optimization</h3>
                <p className="text-blue-700 text-sm">
                  Optimize your blog post for search engines and social media sharing.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    value={formData.metaTitle}
                    onChange={(e) => handleInputChange('metaTitle', e.target.value)}
                    placeholder="Auto-generated from title"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    {formData.metaTitle.length}/60 characters
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    Meta Description
                  </label>
                  <textarea
                    value={formData.metaDescription}
                    onChange={(e) => handleInputChange('metaDescription', e.target.value)}
                    placeholder="Auto-generated from excerpt"
                    rows={3}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    {formData.metaDescription.length}/160 characters
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-slate-200 mt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setFormData(prev => ({ ...prev, status: 'draft' }));
                handleSubmit({ preventDefault: () => {} });
              }}
              className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Save as Draft
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save size={16} />
                  <span>{formData.status === 'published' ? 'Publish' : 'Save'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlogForm;