import React, { useState, useMemo, useCallback } from 'react';
import { ArrowLeft, ShoppingCart, Heart, Share2, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { ProductStructuredData } from './StructuredData';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

export function ProductDetail({ product, onBack }: ProductDetailProps) {
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  // Calculate old price based on discount
  const oldPrice = useMemo(() => 
    product.price / (1 - product.discount / 100), 
    [product.price, product.discount]
  );

  const images = useMemo(() => 
    product.images && product.images.length > 0 
      ? product.images 
      : ['https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400'],
    [product.images]
  );

  const handleAddToCart = useCallback(() => {
    addToCart(product, quantity);
  }, [addToCart, product, quantity]);

  const handleBuyNow = useCallback(() => {
    const productWithQuantity = { ...product, selectedQuantity: quantity };
    window.dispatchEvent(new CustomEvent('buyNow', { detail: productWithQuantity }));
  }, [product, quantity]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ProductStructuredData product={product} />
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="h-5 w-5" />
        <span>{t('common.backToProducts')}</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
            {images[selectedImage]?.includes('youtube.com') || images[selectedImage]?.includes('youtu.be') ? (
              <iframe
                src={images[selectedImage]}
                className="w-full h-full"
                frameBorder="0"
                allowFullScreen
              />
            ) : (
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400';
                }}
              />
            )}
          </div>
          <div className={`grid gap-2 ${images.length <= 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square rounded-lg overflow-hidden border-2 ${
                  selectedImage === index ? 'border-blue-600' : 'border-gray-200'
                }`}
              >
                {image?.includes('youtube.com') || image?.includes('youtu.be') ? (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <span className="text-xs text-gray-600">Video</span>
                  </div>
                ) : (
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400';
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-4xl font-bold text-blue-600">
                <strong>৳</strong>{Math.round(product.price)}
              </span>
              <span className="text-2xl text-gray-500 line-through">
                <strong>৳</strong>{Math.round(oldPrice)}
              </span>
              <span className="bg-red-500 text-white px-3 py-1 text-sm font-bold rounded">
                -{product.discount}% OFF
              </span>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-900">{t('product.quantity')}</span>
            </div>
            
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-gray-600 hover:text-gray-900"
                >
                  -
                </button>
                <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-3 py-2 text-gray-600 hover:text-gray-900"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className={`col-span-3 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-colors ${
                  product.stock === 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-orange-600 text-white hover:bg-orange-700'
                }`}
              >
                <span>{t('product.buyNow')}</span>
              </button>
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`col-span-3 flex items-center justify-center space-x-1 py-3 px-4 rounded-lg font-medium transition-colors ${
                  product.stock === 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="hidden sm:inline">{t('product.addToCart')}</span>
                <span className="sm:hidden">Add</span>
              </button>
              <button className="col-span-1 flex items-center justify-center py-3 px-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Product Features */}
          <div className="border-t border-gray-200 pt-6">
            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center space-x-3">
                <Truck className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-700">{t('common.freeShipping')}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-700">{t('common.warranty')}</span>
              </div>
              <div className="flex items-center space-x-3">
                <RotateCcw className="h-5 w-5 text-orange-600" />
                <span className="text-sm text-gray-700">{t('common.returnPolicy')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Description - Moved to bottom */}
      <div className="mt-16 max-w-4xl mx-auto">
        <div className="border-t border-gray-200 pt-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('product.description')}</h3>
          <div className="prose prose-lg max-w-none">
            <div 
              className="text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: product.description }}
              style={{ whiteSpace: 'pre-wrap' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
