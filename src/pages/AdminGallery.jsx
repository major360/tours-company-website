import React, { useState, useRef } from 'react';
import { 
  Camera, 
  Upload, 
  Grid, 
  List, 
  Search, 
  Filter, 
  Eye, 
  Edit3, 
  Trash2, 
  Download,
  Tag,
  Calendar,
  Image as ImageIcon,
  FolderPlus,
  Check,
  X,
  MoreVertical,
  Move,
  Copy
} from 'lucide-react';

const AdminGallery = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImages, setSelectedImages] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const [images, setImages] = useState([
    {
      id: 1,
      title: "Serengeti Sunset",
      category: "Safari",
      url: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      uploadDate: "2025-01-20",
      size: "2.4 MB",
      views: 245,
      tags: ["sunset", "serengeti", "wildlife"],
      description: "Beautiful sunset over the Serengeti plains with silhouettes of acacia trees"
    },
    {
      id: 2,
      title: "Mount Kilimanjaro Peak",
      category: "Trekking",
      url: "https://images.unsplash.com/photo-1589553416260-f586c8f1514f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      uploadDate: "2025-01-18",
      size: "3.1 MB",
      views: 189,
      tags: ["kilimanjaro", "mountain", "snow"],
      description: "Majestic view of Mount Kilimanjaro's snow-capped peak"
    },
    {
      id: 3,
      title: "Zanzibar Beach",
      category: "Beach",
      url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      uploadDate: "2025-01-15",
      size: "1.8 MB",
      views: 312,
      tags: ["zanzibar", "beach", "tropical"],
      description: "Crystal clear waters and white sand beaches of Zanzibar"
    },
    {
      id: 4,
      title: "Maasai Village",
      category: "Culture",
      url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      uploadDate: "2025-01-12",
      size: "2.7 MB",
      views: 156,
      tags: ["maasai", "culture", "traditional"],
      description: "Traditional Maasai village life and customs"
    },
    {
      id: 5,
      title: "Elephant Herd",
      category: "Wildlife",
      url: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      uploadDate: "2025-01-10",
      size: "2.9 MB",
      views: 278,
      tags: ["elephant", "wildlife", "family"],
      description: "Elephant family walking across the savanna"
    },
    {
      id: 6,
      title: "Ngorongoro Crater View",
      category: "Landscape",
      url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      uploadDate: "2025-01-08",
      size: "3.5 MB",
      views: 201,
      tags: ["ngorongoro", "crater", "conservation area", "landscape"],
      description: "Breathtaking view of Ngorongoro Conservation Area crater floor with wildlife"
    },
    {
      id: 7,
      title: "Hot Air Balloon Safari",
      category: "Adventure",
      url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      uploadDate: "2025-01-05",
      size: "2.8 MB",
      views: 334,
      tags: ["balloon", "safari", "aerial", "adventure"],
      description: "Hot air balloon floating over the Serengeti at sunrise"
    },
    {
      id: 8,
      title: "Stone Town Architecture",
      category: "Culture",
      url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      uploadDate: "2025-01-03",
      size: "2.2 MB",
      views: 198,
      tags: ["stone town", "zanzibar", "architecture", "swahili", "unesco"],
      description: "Traditional Swahili architecture in historic Stone Town, Zanzibar"
    },
    {
      id: 9,
      title: "Kilimanjaro Trek - Machame Route",
      category: "Trekking", 
      url: "https://images.unsplash.com/photo-1650668302197-7f556c34cb91?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      uploadDate: "2025-01-01",
      size: "3.4 MB",
      views: 267,
      tags: ["kilimanjaro", "machame route", "trekking", "mountain", "adventure"],
      description: "Trekkers on the scenic Machame Route ascending Mount Kilimanjaro"
    },
    {
      id: 10,
      title: "Masai Mara Migration",
      category: "Wildlife",
      url: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      uploadDate: "2024-12-28",
      size: "4.1 MB",
      views: 445,
      tags: ["migration", "wildebeest", "masai mara", "wildlife"],
      description: "Great Migration crossing the Mara River"
    },
    {
      id: 11,
      title: "Tarangire Baobab Trees",
      category: "Landscape",
      url: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      uploadDate: "2024-12-25",
      size: "3.2 MB",
      views: 178,
      tags: ["tarangire", "baobab", "trees", "landscape", "national park"],
      description: "Iconic baobab trees in Tarangire National Park at sunset"
    },
    {
      id: 12,
      title: "Lake Manyara Flamingos",
      category: "Wildlife",
      url: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      uploadDate: "2024-12-20",
      size: "2.9 MB",
      views: 234,
      tags: ["lake manyara", "flamingos", "wildlife", "birds", "national park"],
      description: "Pink flamingos gathering at Lake Manyara National Park"
    }
  ]);

  const categories = ['All', 'Safari', 'Trekking', 'Beach', 'Culture', 'Wildlife', 'Landscape', 'Adventure'];

  // Filter images based on search and category
  const filteredImages = images.filter(image => {
    const matchesSearch = image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         image.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         image.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || image.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const stats = {
    totalImages: images.length,
    totalViews: images.reduce((sum, img) => sum + img.views, 0),
    storageUsed: images.reduce((sum, img) => sum + parseFloat(img.size.replace(' MB', '')), 0).toFixed(1),
    categories: [...new Set(images.map(img => img.category))].length
  };

  const handleFileUpload = (files) => {
    setIsUploading(true);
    // Simulate file upload process
    setTimeout(() => {
      const newImages = Array.from(files).map((file, index) => ({
        id: images.length + index + 1,
        title: file.name.replace(/\.[^/.]+$/, ""),
        category: "Uncategorized",
        url: URL.createObjectURL(file),
        uploadDate: new Date().toISOString().split('T')[0],
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        views: 0,
        tags: [],
        description: ""
      }));
      setImages([...images, ...newImages]);
      setIsUploading(false);
    }, 2000);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const toggleImageSelection = (imageId) => {
    setSelectedImages(prev => 
      prev.includes(imageId) 
        ? prev.filter(id => id !== imageId)
        : [...prev, imageId]
    );
  };

  const handleBulkDelete = () => {
    setImages(images.filter(img => !selectedImages.includes(img.id)));
    setSelectedImages([]);
  };

  const handleBulkDownload = () => {
    selectedImages.forEach(id => {
      const image = images.find(img => img.id === id);
      if (image) {
        const link = document.createElement('a');
        link.href = image.url;
        link.download = `${image.title}.jpg`;
        link.click();
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gallery Management</h1>
          <p className="text-slate-600">Manage photos and media content</p>
        </div>
        <div className="flex items-center space-x-3">
          {selectedImages.length > 0 && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-slate-600">
                {selectedImages.length} selected
              </span>
              <button
                onClick={handleBulkDownload}
                className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
              >
                <Download size={16} />
              </button>
              <button
                onClick={handleBulkDelete}
                className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Upload size={20} />
            <span>Upload Images</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleFileUpload(e.target.files)}
            className="hidden"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-slate-900">{stats.totalImages}</p>
              <p className="text-slate-600 text-sm">Total Images</p>
            </div>
            <Camera className="text-blue-600" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-slate-900">{stats.storageUsed} MB</p>
              <p className="text-slate-600 text-sm">Storage Used</p>
            </div>
            <ImageIcon className="text-green-600" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-slate-900">{stats.totalViews.toLocaleString()}</p>
              <p className="text-slate-600 text-sm">Total Views</p>
            </div>
            <Eye className="text-purple-600" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-slate-900">{stats.categories}</p>
              <p className="text-slate-600 text-sm">Categories</p>
            </div>
            <FolderPlus className="text-orange-600" size={24} />
          </div>
        </div>
      </div>

      {/* Filters and View Controls */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search images..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-10 pr-8 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-3 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors ${
                viewMode === 'grid' ? 'bg-blue-50 border-blue-300 text-blue-600' : ''
              }`}
            >
              <Grid size={16} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-3 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors ${
                viewMode === 'list' ? 'bg-blue-50 border-blue-300 text-blue-600' : ''
              }`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      {isUploading && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <Upload className="animate-bounce mx-auto mb-4 text-blue-500" size={48} />
          <p className="text-blue-700">Uploading images...</p>
        </div>
      )}

      <div 
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-slate-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload className="mx-auto mb-4 text-slate-400" size={48} />
        <p className="text-slate-600 mb-2">Drag and drop images here, or click to browse</p>
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Choose Files
        </button>
      </div>
      {/* Gallery Grid */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <div key={image.id} className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={selectedImages.includes(image.id)}
                  onChange={() => toggleImageSelection(image.id)}
                  className="absolute top-3 left-3 w-4 h-4 text-blue-600 rounded focus:ring-blue-500 z-10"
                />
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                  <button className="p-2 bg-white/90 rounded-lg hover:bg-white transition-colors">
                    <Eye size={16} className="text-slate-700" />
                  </button>
                  <button className="p-2 bg-white/90 rounded-lg hover:bg-white transition-colors">
                    <Edit3 size={16} className="text-slate-700" />
                  </button>
                  <button className="p-2 bg-white/90 rounded-lg hover:bg-white transition-colors">
                    <Download size={16} className="text-slate-700" />
                  </button>
                  <button className="p-2 bg-white/90 rounded-lg hover:bg-white transition-colors">
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                </div>
                <div className="absolute top-2 right-2">
                  <span className="px-2 py-1 bg-slate-900/80 text-white text-xs rounded">
                    {image.category}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-900 mb-2">{image.title}</h3>
                <div className="flex flex-wrap gap-1 mb-2">
                  {image.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-600 mb-2 line-clamp-2">{image.description}</p>
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>{image.size}</span>
                  <span>{image.views} views</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {new Date(image.uploadDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    <input
                      type="checkbox"
                      checked={selectedImages.length === filteredImages.length && filteredImages.length > 0}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedImages(filteredImages.map(img => img.id));
                        } else {
                          setSelectedImages([]);
                        }
                      }}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Image</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Size</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Views</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {filteredImages.map((image) => (
                  <tr key={image.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={selectedImages.includes(image.id)}
                        onChange={() => toggleImageSelection(image.id)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <img src={image.url} alt={image.title} className="w-16 h-16 object-cover rounded-lg" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-slate-900">{image.title}</div>
                      <div className="text-sm text-slate-500 truncate max-w-xs">{image.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-800">
                        {image.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{image.size}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{image.views}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {new Date(image.uploadDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <Eye size={16} />
                        </button>
                        <button className="text-slate-600 hover:text-slate-900">
                          <Edit3 size={16} />
                        </button>
                        <button className="text-green-600 hover:text-green-900">
                          <Download size={16} />
                        </button>
                        <button className="text-red-600 hover:text-red-900">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredImages.length === 0 && (
        <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
          <ImageIcon className="mx-auto mb-4 text-slate-400" size={48} />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No images found</h3>
          <p className="text-slate-600 mb-4">
            {searchTerm || selectedCategory !== 'All' 
              ? 'Try adjusting your search or filter criteria.'
              : 'Upload your first images to get started.'
            }
          </p>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Upload Images
          </button>
        </div>
      )}

      {/* Enhanced Features Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
        <Camera className="mx-auto mb-4 text-blue-500" size={48} />
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Advanced Gallery Management</h3>
        <p className="text-blue-700">
          Complete media management with drag-and-drop upload, image editing, album organization, bulk operations, and advanced search capabilities.
        </p>
      </div>
    </div>
  );
};

export default AdminGallery;