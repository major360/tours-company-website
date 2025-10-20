import React, { useState, useEffect } from 'react';
import { 
  X, 
  Upload, 
  Plus, 
  Minus, 
  MapPin, 
  Clock, 
  Users, 
  DollarSign,
  Star,
  Tag,
  FileText,
  Image as ImageIcon,
  Save,
  AlertCircle
} from 'lucide-react';

const TourForm = ({ tour, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    duration: '',
    groupSize: '',
    location: '',
    category: 'Safari',
    image: '',
    highlights: [''],
    status: 'active'
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState('');
  const [imageInputType, setImageInputType] = useState('url'); // 'url' or 'upload'

  const categories = ['Safari', 'Trekking', 'Beach', 'Culture', 'Adventure', 'Wildlife'];

  useEffect(() => {
    if (tour) {
      setFormData({
        title: tour.title || '',
        description: tour.description || '',
        price: tour.price || '',
        duration: tour.duration || '',
        groupSize: tour.groupSize || '',
        location: tour.location || '',
        category: tour.category || 'Safari',
        image: tour.image || '',
        highlights: tour.highlights || [''],
        status: tour.status || 'active'
      });
      setImagePreview(tour.image || '');
    }
  }, [tour]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Tour title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Tour description is required';
    } else if (formData.description.length < 50) {
      newErrors.description = 'Description must be at least 50 characters';
    }

    if (!formData.price.trim()) {
      newErrors.price = 'Price is required';
    } else if (isNaN(formData.price.replace(/,/g, ''))) {
      newErrors.price = 'Price must be a valid number';
    }

    if (!formData.duration.trim()) {
      newErrors.duration = 'Duration is required';
    }

    if (!formData.groupSize.trim()) {
      newErrors.groupSize = 'Group size is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData.image.trim()) {
      newErrors.image = 'Tour image is required';
    }

    const validHighlights = formData.highlights.filter(h => h.trim());
    if (validHighlights.length < 2) {
      newErrors.highlights = 'At least 2 highlights are required';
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
    handleInputChange('image', value);
    setImagePreview(value);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Create a URL for the uploaded file to use as preview
      const fileURL = URL.createObjectURL(file);
      setImagePreview(fileURL);
      // In a real application, you would upload this file to your server
      // For now, we'll just use a placeholder URL
      handleInputChange('image', `uploaded://${file.name}`);
    }
  };

  const handleHighlightChange = (index, value) => {
    const newHighlights = [...formData.highlights];
    newHighlights[index] = value;
    handleInputChange('highlights', newHighlights);
  };

  const addHighlight = () => {
    handleInputChange('highlights', [...formData.highlights, '']);
  };

  const removeHighlight = (index) => {
    if (formData.highlights.length > 1) {
      const newHighlights = formData.highlights.filter((_, i) => i !== index);
      handleInputChange('highlights', newHighlights);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Filter out empty highlights
      const cleanedHighlights = formData.highlights.filter(h => h.trim());
      
      const tourData = {
        ...formData,
        highlights: cleanedHighlights,
        id: tour?.id || Date.now(), // Generate ID for new tours
        rating: tour?.rating || 4.5,
        reviews: tour?.reviews || 0,
        created: tour?.created || new Date().toISOString().split('T')[0],
        bookings: tour?.bookings || 0
      };

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      onSave(tourData);
      onClose();
    } catch (error) {
      console.error('Error saving tour:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {tour ? 'Edit Tour' : 'Add New Tour'}
            </h2>
            <p className="text-slate-600 text-sm">
              {tour ? 'Update tour information' : 'Create a new safari tour package'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Tour Title */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Tour Title *
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Enter tour title"
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none transition-colors ${
                      errors.title ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                    }`}
                  />
                </div>
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle size={14} className="mr-1" />
                    {errors.title}
                  </p>
                )}
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Location *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    placeholder="e.g., Serengeti National Park"
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none transition-colors ${
                      errors.location ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                    }`}
                  />
                </div>
                {errors.location && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle size={14} className="mr-1" />
                    {errors.location}
                  </p>
                )}
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Category *
                </label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                  <select
                    value={formData.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Duration and Group Size */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    Duration *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                    <input
                      type="text"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      placeholder="e.g., 5 Days"
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none transition-colors ${
                        errors.duration ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                      }`}
                    />
                  </div>
                  {errors.duration && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle size={14} className="mr-1" />
                      {errors.duration}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    Group Size *
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                    <input
                      type="text"
                      value={formData.groupSize}
                      onChange={(e) => handleInputChange('groupSize', e.target.value)}
                      placeholder="e.g., 2-8 People"
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none transition-colors ${
                        errors.groupSize ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                      }`}
                    />
                  </div>
                  {errors.groupSize && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle size={14} className="mr-1" />
                      {errors.groupSize}
                    </p>
                  )}
                </div>
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Price (USD) *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="text"
                    value={formData.price}
                    onChange={(e) => handleInputChange('price', e.target.value)}
                    placeholder="e.g., 2,450"
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none transition-colors ${
                      errors.price ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                    }`}
                  />
                </div>
                {errors.price && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle size={14} className="mr-1" />
                    {errors.price}
                  </p>
                )}
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Status
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="status"
                      value="active"
                      checked={formData.status === 'active'}
                      onChange={(e) => handleInputChange('status', e.target.value)}
                      className="mr-2 text-blue-600"
                    />
                    <span className="text-sm">Active</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="status"
                      value="inactive"
                      checked={formData.status === 'inactive'}
                      onChange={(e) => handleInputChange('status', e.target.value)}
                      className="mr-2 text-blue-600"
                    />
                    <span className="text-sm">Inactive</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Tour Image */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Tour Image *
                </label>
                
                {/* Image Input Type Toggle */}
                <div className="flex space-x-4 mb-3">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="imageType"
                      value="url"
                      checked={imageInputType === 'url'}
                      onChange={(e) => setImageInputType(e.target.value)}
                      className="mr-2 text-blue-600"
                    />
                    <span className="text-sm">Image URL</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="imageType"
                      value="upload"
                      checked={imageInputType === 'upload'}
                      onChange={(e) => setImageInputType(e.target.value)}
                      className="mr-2 text-blue-600"
                    />
                    <span className="text-sm">Upload Image</span>
                  </label>
                </div>

                {/* URL Input */}
                {imageInputType === 'url' && (
                  <div className="relative">
                    <ImageIcon className="absolute left-3 top-3 text-slate-400" size={20} />
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => handleImageChange(e.target.value)}
                      placeholder="https://example.com/image.jpg"
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none transition-colors ${
                        errors.image ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                      }`}
                    />
                  </div>
                )}

                {/* File Upload */}
                {imageInputType === 'upload' && (
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="imageUpload"
                    />
                    <label
                      htmlFor="imageUpload"
                      className={`w-full flex items-center justify-center px-4 py-3 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                        errors.image ? 'border-red-300 hover:border-red-400' : 'border-slate-300 hover:border-blue-400'
                      }`}
                    >
                      <div className="text-center">
                        <Upload className="mx-auto mb-2 text-slate-400" size={24} />
                        <p className="text-sm text-slate-600">
                          {formData.image && formData.image.startsWith('uploaded://') 
                            ? `Selected: ${formData.image.replace('uploaded://', '')}`
                            : 'Click to upload image or drag and drop'
                          }
                        </p>
                        <p className="text-xs text-slate-500 mt-1">PNG, JPG, GIF up to 10MB</p>
                      </div>
                    </label>
                  </div>
                )}

                {errors.image && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle size={14} className="mr-1" />
                    {errors.image}
                  </p>
                )}
                
                {/* Image Preview */}
                {imagePreview && (
                  <div className="mt-3">
                    <div className="relative w-full h-48 rounded-lg overflow-hidden border border-slate-200">
                      <img
                        src={imagePreview}
                        alt="Tour preview"
                        className="w-full h-full object-cover"
                        onError={() => setImagePreview('')}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Tour Description */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Tour Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Provide a detailed description of the tour experience..."
                  rows={6}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors resize-none ${
                    errors.description ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-blue-500'
                  }`}
                />
                <div className="flex justify-between items-center mt-2">
                  {errors.description ? (
                    <p className="text-sm text-red-600 flex items-center">
                      <AlertCircle size={14} className="mr-1" />
                      {errors.description}
                    </p>
                  ) : (
                    <p className="text-sm text-slate-500">
                      {formData.description.length} characters (minimum 50)
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Tour Highlights */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <label className="block text-sm font-medium text-slate-900">
                Tour Highlights *
              </label>
              <button
                type="button"
                onClick={addHighlight}
                className="text-blue-600 hover:text-blue-700 flex items-center space-x-1 text-sm"
              >
                <Plus size={16} />
                <span>Add Highlight</span>
              </button>
            </div>

            <div className="space-y-3">
              {formData.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="flex-1">
                    <input
                      type="text"
                      value={highlight}
                      onChange={(e) => handleHighlightChange(index, e.target.value)}
                      placeholder={`Highlight ${index + 1}`}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  {formData.highlights.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeHighlight(index)}
                      className="p-2 text-red-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            {errors.highlights && (
              <p className="mt-2 text-sm text-red-600 flex items-center">
                <AlertCircle size={14} className="mr-1" />
                {errors.highlights}
              </p>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancel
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
                  <span>{tour ? 'Update Tour' : 'Create Tour'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TourForm;