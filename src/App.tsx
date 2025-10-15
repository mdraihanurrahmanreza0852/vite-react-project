import React, { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { SEO } from './components/SEO';
import { BreadcrumbStructuredData } from './components/StructuredData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedProducts } from './components/FeaturedProducts';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetail } from './components/ProductDetail';
import { Cart } from './components/Cart';
import { AuthModal } from './components/AuthModal';
import { Checkout } from './components/Checkout';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ProductManagement } from './components/admin/ProductManagement';
import { OrderManagement } from './components/admin/OrderManagement';
import { UserManagement } from './components/admin/UserManagement';
import { CategoryManagement } from './components/admin/CategoryManagement';
import { HeroImageManagement } from "./components/admin/HerolmageManagement";
import { SettingsManagement } from './components/admin/SettingsManagement';
import { LiveChat } from './components/LiveChat';
import { Product, Category } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { mockProducts, mockCategories } from './data/mockData';

type View = 'home' | 'products' | 'about' | 'contact' | 'admin' | 'admin-products' | 'admin-orders' | 'admin-users' | 'admin-categories' | 'admin-hero-images' | 'admin-settings';

const getPageSEO = (view: View, selectedProduct?: Product | null) => {
  switch (view) {
    case 'home':
      return {
        title: "ShopHub - বাংলাদেশের সেরা অনলাইন শপিং প্ল্যাটফর্ম",
        description: "সেরা দামে ইলেকট্রনিক্স, ফ্যাশন, এক্সেসরিজ এবং আরও অনেক কিছু কিনুন। ফ্রি ডেলিভারি এবং নিরাপদ পেমেন্ট।",
        url: "https://shophub.com"
      };
    case 'products':
      return {
        title: "সব পণ্য - ShopHub",
        description: "ShopHub এ সব ধরনের পণ্য দেখুন। ইলেকট্রনিক্স, ফ্যাশন, এক্সেসরিজ এবং আরও অনেক কিছু।",
        url: "https://shophub.com/products"
      };
    case 'about':
      return {
        title: "আমাদের সম্পর্কে - ShopHub",
        description: "ShopHub সম্পর্কে জানুন। আমাদের মিশন, ভিশন এবং কেন আমরা বাংলাদেশের সেরা অনলাইন শপিং প্ল্যাটফর্ম।",
        url: "https://shophub.com/about"
      };
    case 'contact':
      return {
        title: "যোগাযোগ - ShopHub",
        description: "ShopHub এর সাথে যোগাযোগ করুন। আমাদের ঠিকানা, ফোন নম্বর এবং ইমেইল।",
        url: "https://shophub.com/contact"
      };
    default:
      if (selectedProduct) {
        return {
          title: `${selectedProduct.name} - ShopHub`,
          description: selectedProduct.description,
          image: selectedProduct.images?.[0],
          url: `https://shophub.com/product/${selectedProduct.id}`
        };
      }
      return {
        title: "ShopHub - বাংলাদেশের সেরা অনলাইন শপিং প্ল্যাটফর্ম",
        description: "সেরা দামে ইলেকট্রনিক্স, ফ্যাশন, এক্সেসরিজ এবং আরও অনেক কিছু কিনুন।",
        url: "https://shophub.com"
      };
  }
};

const getBreadcrumbs = (view: View, selectedProduct?: Product | null) => {
  const breadcrumbs = [{ name: "হোম", url: "https://shophub.com" }];
  
  switch (view) {
    case 'products':
      breadcrumbs.push({ name: "পণ্যসমূহ", url: "https://shophub.com/products" });
      break;
    case 'about':
      breadcrumbs.push({ name: "আমাদের সম্পর্কে", url: "https://shophub.com/about" });
      break;
    case 'contact':
      breadcrumbs.push({ name: "যোগাযোগ", url: "https://shophub.com/contact" });
      break;
    default:
      if (selectedProduct) {
        breadcrumbs.push({ name: "পণ্যসমূহ", url: "https://shophub.com/products" });
        breadcrumbs.push({ name: selectedProduct.name, url: `https://shophub.com/product/${selectedProduct.id}` });
      }
      break;
  }
  
  return breadcrumbs;
};

function App() {
  const [products, setProducts] = useLocalStorage<Product[]>('admin-products', mockProducts);
  const [categories] = useLocalStorage<Category[]>('admin-categories', mockCategories);
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const [buyNowProduct, setBuyNowProduct] = useState<Product | null>(null);

  // Clear buyNowProduct when switching to cart checkout
  const handleCheckout = () => {
    setBuyNowProduct(null); // Clear buy now product
    setIsCartOpen(false);
    setShowCheckout(true);
  };

  const refreshProducts = () => {
    try {
      const storedProducts = localStorage.getItem('admin-products');
      if (storedProducts) {
        const parsedProducts = JSON.parse(storedProducts);
        if (Array.isArray(parsedProducts) && parsedProducts.length > 0) {
          setProducts(parsedProducts);
        } else {
          setProducts(mockProducts);
        }
      } else {
        setProducts(mockProducts);
      }
    } catch (error) {
      console.error('Error loading products:', error);
      setProducts(mockProducts);
    }
  };

  // Listen for storage changes to refresh products
  React.useEffect(() => {
    const handleStorageChange = () => {
      refreshProducts();
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('productsUpdated', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('productsUpdated', handleStorageChange);
    };
  }, []);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleBuyNow = (product: Product) => {
    setBuyNowProduct(product);
    setIsCartOpen(false);
    setShowCheckout(true);
  };

  const handleBackToProducts = () => {
    setSelectedProduct(null);
  };

  const handleCartClick = () => {
    setIsCartOpen(true);
  };

  const handleOrderSuccess = () => {
    setShowCheckout(false);
    setBuyNowProduct(null);
    setShowOrderSuccess(true);
    setTimeout(() => {
      setShowOrderSuccess(false);
      setCurrentView('home');
    }, 3000);
  };

  const seoData = getPageSEO(currentView, selectedProduct);
  const breadcrumbs = getBreadcrumbs(currentView, selectedProduct);

  React.useEffect(() => {
    const handleBuyNow = (e: CustomEvent) => {
      setBuyNowProduct(e.detail);
      setShowCheckout(true);
    };
    window.addEventListener('buyNow', handleBuyNow as EventListener);
    return () => window.removeEventListener('buyNow', handleBuyNow as EventListener);
  }, []);

  const renderContent = () => {
    if (showOrderSuccess) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-green-50">
          <div className="text-center p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">অর্ডার সফল!</h2>
            <p className="text-gray-600">আপনার ক্রয়ের জন্য ধন্যবাদ। আপনি শীঘ্রই একটি নিশ্চিতকরণ ইমেইল পাবেন।</p>
            <p className="text-gray-600">Thank you for your purchase. You will receive a confirmation email shortly.</p>
          </div>
        </div>
      );
    }

    if (showCheckout) {
      return (
        <Checkout
          onBack={() => setShowCheckout(false)}
          onSuccess={handleOrderSuccess}
          buyNowProduct={buyNowProduct}
        />
      );
    }

    if (selectedProduct) {
      return (
        <ProductDetail
          product={selectedProduct}
          onBack={handleBackToProducts}
        />
      );
    }

    switch (currentView) {
      case 'home':
        return (
          <div>
            <Hero onShopNow={() => setCurrentView('products')} />
            <FeaturedProducts
              products={products}
              onProductClick={handleProductClick}
              onViewAll={() => setCurrentView('products')}
              onBuyNow={handleBuyNow}
            />
          </div>
        );

      case 'products':
        return (
          <ProductGrid
            products={products}
            onProductClick={handleProductClick}
            onBuyNow={handleBuyNow}
          />
        );

      case 'about':
        return (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">About ShopHub</h1>
            <div className="prose prose-lg mx-auto">
              <p className="text-xl text-gray-600 mb-6">
                Welcome to ShopHub, your premier destination for high-quality products and exceptional shopping experiences.
              </p>
              <p className="text-gray-700 mb-4">
                Founded with a vision to revolutionize online shopping, ShopHub combines cutting-edge technology with 
                personalized service to bring you the best products at competitive prices.
              </p>
              <p className="text-gray-700">
                Our team is dedicated to curating a diverse selection of products that meet the highest standards of 
                quality and value. From electronics to fashion, we've got everything you need.
              </p>
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Contact Us</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">Get in Touch</h2>
                <div className="space-y-4">
                  <p className="flex items-center text-gray-700">
                    <span className="font-medium">Address:</span>
                    <span className="ml-2">123 Shopping St, City, State 12345</span>
                  </p>
                  <p className="flex items-center text-gray-700">
                    <span className="font-medium">Phone:</span>
                    <span className="ml-2">+88 01616356955</span>
                  </p>
                  <p className="flex items-center text-gray-700">
                    <span className="font-medium">Email:</span>
                    <span className="ml-2">support@shophub.com</span>
                  </p>
                </div>
              </div>
              <div>
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <textarea
                    rows={4}
                    placeholder="Your Message"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  ></textarea>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        );

      case 'admin':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AdminDashboard
              onViewProducts={() => setCurrentView('admin-products')}
              onViewOrders={() => setCurrentView('admin-orders')}
              onViewUsers={() => setCurrentView('admin-users')}
              onViewCategories={() => setCurrentView('admin-categories')}
              onViewHeroImages={() => setCurrentView('admin-hero-images')}
              onViewSettings={() => setCurrentView('admin-settings')}
            />
          </div>
        );

      case 'admin-products':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <ProductManagement onBack={() => setCurrentView('admin')} />
          </div>
        );

      case 'admin-orders':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <OrderManagement onBack={() => setCurrentView('admin')} />
          </div>
        );

      case 'admin-users':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <UserManagement onBack={() => setCurrentView('admin')} />
          </div>
        );

      case 'admin-categories':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <CategoryManagement onBack={() => setCurrentView('admin')} />
          </div>
        );

      case 'admin-hero-images':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <HeroImageManagement onBack={() => setCurrentView('admin')} />
          </div>
        );

      case 'admin-settings':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <SettingsManagement onBack={() => setCurrentView('admin')} />
          </div>
        );

      default:
        return (
          <div>
            <Hero onShopNow={() => setCurrentView('products')} />
            <FeaturedProducts
              products={products}
              onProductClick={handleProductClick}
              onViewAll={() => setCurrentView('products')}
              onBuyNow={handleBuyNow}
            />
          </div>
        );
    }
  };

  return (
    <LanguageProvider>
      <AuthProvider>
        <CartProvider>
          <SEO {...seoData} />
          <BreadcrumbStructuredData items={breadcrumbs} />
          <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header
              onCartClick={handleCartClick}
              onAuthClick={() => setIsAuthModalOpen(true)}
              currentView={currentView}
              onViewChange={setCurrentView}
            />
            <main className="flex-1">
              {renderContent()}
            </main>
            <Footer onViewChange={setCurrentView} />
            <Cart
              isOpen={isCartOpen}
              onClose={() => setIsCartOpen(false)}
              onCheckout={handleCheckout}
            />
            <AuthModal
              isOpen={isAuthModalOpen}
              onClose={() => setIsAuthModalOpen(false)}
            />
          </div>
          <LiveChat />
        </CartProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
