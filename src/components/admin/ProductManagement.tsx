import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, Filter, X, Save } from 'lucide-react';
import { Product } from '../../types';
import { mockProducts, mockCategories } from '../../data/mockData';
import { useLocalStorage } from '../../hooks/useLocalStorage';

interface ProductManagementProps {
  onBack: () => void;
}

interface ProductFormData {
  name: string;
  price: number;
  discount: number;
  images?: string[]; // Keep for backward compatibility
  description: string;
  category: string;
  stock: number;
  featured: boolean;
  variations: ProductVariation[];
}

interface ProductVariation {
  id: string;
  color: string;
  colorCode: string;
  images: string[];
  sizes: ProductSize[];
}

interface ProductSize {
  id: string;
  size: string;
  stock: number;
  priceAdjustment: number;
}

export function ProductManagement({ onBack }: ProductManagementProps) {
  const [products, setProducts] = useLocalStorage<Product[]>('admin-products', mockProducts);
  const [rawCategories] = useLocalStorage('admin-categories', mockCategories);

  // ✅ Ensure fallback
  const safeProducts = Array.isArray(products) ? products : [];
  const categories = Array.isArray(rawCategories) ? rawCategories : [];
  const availableCategories = categories.map(cat => cat.name);
  const filterCategories = ['all', ...availableCategories];

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    price: 0,
    discount: 12,
    images: [''], // Keep for backward compatibility
    description: '',
    category: '',
    stock: 0,
    featured: false,
    variations: []
  });

  const [useVariations, setUseVariations] = useState(false);

  const filteredProducts = safeProducts.filter(product => {
    const matchesSearch = product.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    const hasVariations = product.variations && product.variations.length > 0;
    setUseVariations(hasVariations);
    setFormData({
      name: product.name || '',
      price: product.price || 0,
      discount: product.discount || 0,
      images: product.images?.length ? product.images : [''], // Backward compatibility
      description: product.description || '',
      category: product.category || '',
      stock: product.stock || 0,
      featured: !!product.featured,
      variations: product.variations || []
    });
    setShowAddModal(true);
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setUseVariations(false);
    setFormData({
      name: '',
      price: 0,
      discount: 12,
      images: [''],
      description: '',
      category: '',
      stock: 0,
      featured: false,
      variations: []
    });
    setShowAddModal(true);
  };

  const addVariation = () => {
    const newVariation: ProductVariation = {
      id: Date.now().toString(),
      color: '',
      colorCode: '#000000',
      images: [''],
      sizes: [
        { id: Date.now().toString() + '_S', size: 'S', stock: 0, priceAdjustment: 0 },
        { id: Date.now().toString() + '_M', size: 'M', stock: 0, priceAdjustment: 0 },
        { id: Date.now().toString() + '_L', size: 'L', stock: 0, priceAdjustment: 0 },
        { id: Date.now().toString() + '_XL', size: 'XL', stock: 0, priceAdjustment: 0 },
        { id: Date.now().toString() + '_XXL', size: 'XXL', stock: 0, priceAdjustment: 0 },
        { id: Date.now().toString() + '_XXXL', size: 'XXXL', stock: 0, priceAdjustment: 0 }
      ]
    };
    setFormData(prev => ({
      ...prev,
      variations: [...prev.variations, newVariation]
    }));
  };

  const removeVariation = (variationId: string) => {
    setFormData(prev => ({
      ...prev,
      variations: prev.variations.filter(v => v.id !== variationId)
    }));
  };

  const updateVariation = (variationId: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      variations: prev.variations.map(v => 
        v.id === variationId ? { ...v, [field]: value } : v
      )
    }));
  };

  const updateVariationImage = (variationId: string, imageIndex: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      variations: prev.variations.map(v => 
        v.id === variationId 
          ? { ...v, images: v.images.map((img, i) => i === imageIndex ? value : img) }
          : v
      )
    }));
  };

  const addVariationImage = (variationId: string) => {
    setFormData(prev => ({
      ...prev,
      variations: prev.variations.map(v => 
        v.id === variationId 
          ? { ...v, images: [...v.images, ''] }
          : v
      )
    }));
  };

  const removeVariationImage = (variationId: string, imageIndex: number) => {
    setFormData(prev => ({
      ...prev,
      variations: prev.variations.map(v => 
        v.id === variationId 
          ? { ...v, images: v.images.filter((_, i) => i !== imageIndex) }
          : v
      )
    }));
  };

  const updateSizeStock = (variationId: string, sizeId: string, stock: number) => {
    setFormData(prev => ({
      ...prev,
      variations: prev.variations.map(v => 
        v.id === variationId 
          ? { 
              ...v, 
              sizes: v.sizes.map(s => 
                s.id === sizeId ? { ...s, stock } : s
              )
            }
          : v
      )
    }));
  };

  const updateSizePriceAdjustment = (variationId: string, sizeId: string, priceAdjustment: number) => {
    setFormData(prev => ({
      ...prev,
      variations: prev.variations.map(v => 
        v.id === variationId 
          ? { 
              ...v, 
              sizes: v.sizes.map(s => 
                s.id === sizeId ? { ...s, priceAdjustment } : s
              )
            }
          : v
      )
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name.trim() || !formData.category || formData.price <= 0) {
      alert('Please fill in all required fields with valid values');
      return;
    }
    
    // Validate variations if using them
    if (useVariations) {
      if (formData.variations.length === 0) {
        alert('Please add at least one color variation');
        return;
      }
      
      for (const variation of formData.variations) {
        if (!variation.color.trim()) {
          alert('Please fill in color name for all variations');
          return;
        }
        
        const hasStock = variation.sizes.some(size => size.stock > 0);
        if (!hasStock) {
          alert(`Please add stock for at least one size in ${variation.color} variation`);
          return;
        }
      }
    }
    
    let productData: any = { ...formData };
    
    if (!useVariations) {
      // Traditional product without variations
      const filteredImages = formData.images?.filter(img => img.trim() !== '') || [];
      const finalImages = filteredImages.length > 0 ? filteredImages : ['https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400'];
      productData.images = finalImages;
      delete productData.variations;
    } else {
      // Product with variations
      delete productData.images;
      delete productData.stock; // Stock is managed per size in variations
    }

    if (editingProduct) {
      // Update existing product
      setProducts(prev =>
        prev.map(p => (p.id === editingProduct.id ? { ...p, ...productData } : p))
      );
    } else {
      // Add new product
      const newProduct: Product = {
        id: Date.now().toString(),
        ...productData
      };
      setProducts(prev => [...prev, newProduct]);
    }

    setShowAddModal(false);
    setEditingProduct(null);
    
    // Force refresh of products in main app
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]:
        type === 'checkbox'
          ? (e.target as HTMLInputElement).checked
          : type === 'number'
          ? parseFloat(value) || 0
          : value
    }));
  };

  const handleImageChange = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.map((img, i) => (i === index ? value : img))
    }));
  };

  const addImageField = () => {
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, '']
    }));
  };

  const removeImageField = (index: number) => {
    if (formData.images.length > 1) {
      setFormData(prev => ({
        ...prev,
        images: prev.images.filter((_, i) => i !== index)
      }));
    }
  };

  const closeModal = () => {
    setShowAddModal(false);
    setEditingProduct(null);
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
          <h1 className="text-3xl font-bold text-gray-900">Product Management</h1>
          <p className="text-gray-600 mt-2">Manage your product catalog</p>
        </div>
        <button
          onClick={handleAddProduct}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {filterCategories.map((category) => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={product.images?.[0] || 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400'}
                        alt={product.name}
                        className="h-12 w-12 object-cover rounded-lg"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400';
                        }}
                      />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{product.name}</div>
                        <div className="text-sm text-gray-500 truncate max-w-xs">{product.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{product.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-900"><strong>৳</strong> {Math.round(product.price)}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{product.stock}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      product.stock > 10 ? 'bg-green-100 text-green-800' :
                      product.stock > 0 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {product.stock > 10 ? 'In Stock' : product.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditProduct(product)}
                        className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <Filter className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Add/Edit Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={closeModal} />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold">
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                  </h3>
                  <button
                    onClick={closeModal}
                    className="text-gray-400 hover:text-gray-600 p-1"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Product Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Category *
                      </label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      >
                        <option value="">Select Category</option>
                        {availableCategories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Price (৳) *
                      </label>
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        min="0"
                        step="0.01"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Discount (%)
                      </label>
                      <input
                        type="number"
                        name="discount"
                        value={formData.discount}
                        onChange={handleInputChange}
                        min="0"
                        max="100"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    {!useVariations && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Stock Quantity *
                        </label>
                        <input
                          type="number"
                          name="stock"
                          value={formData.stock}
                          onChange={handleInputChange}
                          min="0"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                    )}

                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        name="featured"
                        checked={formData.featured}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label className="ml-2 block text-sm text-gray-900">
                        Featured Product
                      </label>
                    </div>
                  </div>

                  {/* Product Type Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Product Type
                    </label>
                    <div className="flex space-x-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          checked={!useVariations}
                          onChange={() => setUseVariations(false)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <span className="ml-2 text-sm text-gray-900">Simple Product</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          checked={useVariations}
                          onChange={() => setUseVariations(true)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <span className="ml-2 text-sm text-gray-900">Product with Variations</span>
                      </label>
                    </div>
                  </div>

                  {/* Simple Product Images */}
                  {!useVariations && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Product Images
                      </label>
                      <div className="space-y-2">
                        {(formData.images || []).map((image, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <div className="flex-1 space-y-2">
                              <div className="flex items-center space-x-2">
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      const reader = new FileReader();
                                      reader.onload = (event) => {
                                        const result = event.target?.result as string;
                                        handleImageChange(index, result);
                                      };
                                      reader.readAsDataURL(file);
                                    }
                                  }}
                                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                />
                                <span className="text-sm text-gray-500">or</span>
                              </div>
                              <input
                                type="url"
                                value={image}
                                onChange={(e) => handleImageChange(index, e.target.value)}
                                placeholder="Enter image URL"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                            {(formData.images || []).length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeImageField(index)}
                                className="p-2 text-red-600 hover:text-red-800"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={addImageField}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          + Add Another Image
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Product Variations */}
                  {useVariations && (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                          Color Variations
                        </label>
                        <button
                          type="button"
                          onClick={addVariation}
                          className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          <Plus className="h-4 w-4" />
                          <span>Add Color</span>
                        </button>
                      </div>
                      
                      <div className="space-y-6">
                        {formData.variations.map((variation, variationIndex) => (
                          <div key={variation.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="text-lg font-medium text-gray-900">
                                Color Variation {variationIndex + 1}
                              </h4>
                              <button
                                type="button"
                                onClick={() => removeVariation(variation.id)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Color Name *
                                </label>
                                <input
                                  type="text"
                                  value={variation.color}
                                  onChange={(e) => updateVariation(variation.id, 'color', e.target.value)}
                                  placeholder="e.g., Red, Blue, Black"
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  required
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Color Code
                                </label>
                                <input
                                  type="color"
                                  value={variation.colorCode}
                                  onChange={(e) => updateVariation(variation.id, 'colorCode', e.target.value)}
                                  className="w-full h-10 px-1 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                              </div>
                            </div>
                            
                            {/* Variation Images */}
                            <div className="mb-4">
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Images for {variation.color || 'this color'}
                              </label>
                              <div className="space-y-2">
                                {variation.images.map((image, imageIndex) => (
                                  <div key={imageIndex} className="flex items-center space-x-2">
                                    <div className="flex-1 space-y-2">
                                      <div className="flex items-center space-x-2">
                                        <input
                                          type="file"
                                          accept="image/*"
                                          onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                              const reader = new FileReader();
                                              reader.onload = (event) => {
                                                const result = event.target?.result as string;
                                                updateVariationImage(variation.id, imageIndex, result);
                                              };
                                              reader.readAsDataURL(file);
                                            }
                                          }}
                                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                        />
                                        <span className="text-sm text-gray-500">or</span>
                                      </div>
                                      <input
                                        type="url"
                                        value={image}
                                        onChange={(e) => updateVariationImage(variation.id, imageIndex, e.target.value)}
                                        placeholder="Enter image URL"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                      />
                                    </div>
                                    {variation.images.length > 1 && (
                                      <button
                                        type="button"
                                        onClick={() => removeVariationImage(variation.id, imageIndex)}
                                        className="p-2 text-red-600 hover:text-red-800"
                                      >
                                        <X className="h-4 w-4" />
                                      </button>
                                    )}
                                  </div>
                                ))}
                                <button
                                  type="button"
                                  onClick={() => addVariationImage(variation.id)}
                                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                >
                                  + Add Image
                                </button>
                              </div>
                            </div>
                            
                            {/* Size and Stock Management */}
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Sizes & Stock
                              </label>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {variation.sizes.map((size) => (
                                  <div key={size.id} className="border border-gray-200 rounded-lg p-3">
                                    <div className="text-center font-medium text-gray-900 mb-2">
                                      {size.size}
                                    </div>
                                    <div className="space-y-2">
                                      <div>
                                        <label className="block text-xs text-gray-600 mb-1">Stock</label>
                                        <input
                                          type="number"
                                          value={size.stock}
                                          onChange={(e) => updateSizeStock(variation.id, size.id, parseInt(e.target.value) || 0)}
                                          min="0"
                                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-xs text-gray-600 mb-1">Price +/-</label>
                                        <input
                                          type="number"
                                          value={size.priceAdjustment}
                                          onChange={(e) => updateSizePriceAdjustment(variation.id, size.id, parseFloat(e.target.value) || 0)}
                                          step="0.01"
                                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description *
                    </label>
                    <div
                      contentEditable
                      name="description"
                      dangerouslySetInnerHTML={{ __html: formData.description }}
                      onInput={(e) => {
                        const target = e.target as HTMLDivElement;
                        setFormData(prev => ({
                          ...prev,
                          description: target.innerHTML
                        }));
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[100px] max-h-[300px] overflow-y-auto"
                      style={{ whiteSpace: 'pre-wrap' }}
                    />
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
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
                      <span>{editingProduct ? 'Update Product' : 'Add Product'}</span>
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
