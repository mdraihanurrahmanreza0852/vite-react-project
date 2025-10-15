import React, { useState } from 'react';
import { Plus, Edit, Trash2, X, Save, Upload } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

interface HeroImage {
  id: string;
  url: string;
  createdAt: string;
}

interface HeroImageManagementProps {
  onBack: () => void;
}

interface ImageFormData {
  url: string;
}

export function HeroImageManagement({ onBack }: HeroImageManagementProps) {
  const [heroImages, setHeroImages] = useLocalStorage<HeroImage[]>('hero-images', [
    {
      id: '1',
      url: 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=1200',
      createdAt: '2024-01-01'
    },
    {
      id: '2',
      url: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1200',
      createdAt: '2024-01-02'
    },
    {
      id: '3',
      url: 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=1200',
      createdAt: '2024-01-03'
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingImage, setEditingImage] = useState<HeroImage | null>(null);
  const [formData, setFormData] = useState<ImageFormData>({
    url: ''
  });

  const handleDeleteImage = (id: string) => {
    if (confirm('Are you sure you want to delete this hero image?')) {
      setHeroImages(prev => prev.filter(img => img.id !== id));
    }
  };

  const handleEditImage = (image: HeroImage) => {
    setEditingImage(image);
    setFormData({
      url: image.url
    });
    setShowAddModal(true);
  };

  const handleAddImage = () => {
    setEditingImage(null);
    setFormData({
      url: ''
    });
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.url.trim()) {
      alert('Please provide an image URL or upload a file');
      return;
    }
    
    if (editingImage) {
      // Update existing image
      setHeroImages(prev => prev.map(img => 
        img.id === editingImage.id 
          ? { ...img, url: formData.url }
          : img
      ));
    } else {
      // Add new image
      const newImage: HeroImage = {
        id: Date.now().toString(),
        url: formData.url,
        createdAt: new Date().toISOString()
      };
      setHeroImages(prev => [...prev, newImage]);
    }
    
    setShowAddModal(false);
    setEditingImage(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setFormData(prev => ({ ...prev, url: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const closeModal = () => {
    setShowAddModal(false);
    setEditingImage(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <button
            onClick={onBack}
            className="text-blue-600 hover:text-blue-800 mb-2"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Hero Image Management</h1>
          <p className="text-gray-600 mt-2">Manage slideshow images for the homepage</p>
        </div>
        <button
          onClick={handleAddImage}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Add Hero Image</span>
        </button>
      </div>

      {/* Hero Images Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {heroImages.map((image, index) => (
          <div key={image.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="relative">
              <img
                src={image.url}
                alt={`Hero Image ${index + 1}`}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400';
                }}
              />
              <div className="absolute top-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                Image {index + 1}
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-3">
                Added: {new Date(image.createdAt).toLocaleDateString()}
              </p>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditImage(image)}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDeleteImage(image.id)}
                  className="flex items-center space-x-1 text-red-600 hover:text-red-800 text-sm"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {heroImages.length === 0 && (
        <div className="text-center py-12">
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No hero images</h3>
          <p className="text-gray-600">Add some images to create a slideshow</p>
        </div>
      )}

      {/* Add/Edit Image Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={closeModal} />
          <div className="absolute inset-0 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto my-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold">
                    {editingImage ? 'Edit Hero Image' : 'Add New Hero Image'}
                  </h3>
                  <button
                    onClick={closeModal}
                    className="text-gray-400 hover:text-gray-600 p-1 flex-shrink-0"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 min-h-0">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Upload Image File
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <p className="text-sm text-gray-500 mt-1">or</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Image URL
                    </label>
                    <input
                      type="url"
                      value={formData.url}
                      onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                      placeholder="Enter image URL"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  {formData.url && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Preview
                      </label>
                      <img
                        src={formData.url}
                        alt="Preview"
                        className="w-full h-32 object-cover rounded-lg border flex-shrink-0"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400';
                        }}
                      />
                    </div>
                  )}

                  <div className="flex justify-end space-x-3 pt-4 sticky bottom-0 bg-white border-t border-gray-100 -mx-6 px-6 py-4 mt-6">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Save className="h-4 w-4" />
                      <span>{editingImage ? 'Update Image' : 'Add Image'}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}