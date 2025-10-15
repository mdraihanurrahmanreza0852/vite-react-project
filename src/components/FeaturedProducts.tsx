import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { useLanguage } from '../contexts/LanguageContext';

interface FeaturedProductsProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onViewAll: () => void;
  onBuyNow?: (product: Product) => void;
}

export function FeaturedProducts({ products, onProductClick, onViewAll, onBuyNow }: FeaturedProductsProps) {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('featured.title')}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('featured.description')}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6 mb-12">
          {featuredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onProductClick={onProductClick}
              onBuyNow={onBuyNow}
            />
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={onViewAll}
            className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            <span>{t('featured.viewAll')}</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}