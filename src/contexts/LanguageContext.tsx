import React, { createContext, useContext, useState, ReactNode } from 'react';

interface LanguageContextType {
  language: 'bn' | 'en';
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  bn: {
    // Hero Section
    'hero.title': 'আশ্চর্যজনক পণ্য আবিষ্কার করুন',
    'hero.description': 'অপ্রতিরোধ্য দামে এবং ব্যতিক্রমী গুণমানের সাথে সর্বশেষ ট্রেন্ড কিনুন। আপনার সন্তুষ্টিই আমাদের অগ্রাধিকার।',
    'hero.shopNow': 'এখনই কিনুন',
    'hero.learnMore': 'আরও জানুন',
    'hero.freeShipping': 'ফ্রি শিপিং',
    'hero.freeShippingDesc': '৫০ টাকার উপরে অর্ডারে',
    'hero.securePayment': 'নিরাপদ পেমেন্ট',
    'hero.securePaymentDesc': '১০০% সুরক্ষিত',
    'hero.topQuality': 'উচ্চ মানের',
    'hero.topQualityDesc': 'প্রিমিয়াম পণ্য',
    'hero.rating': '৪.৯/৫ রেটিং',
    'hero.reviews': '২,০০০+ রিভিউ',
    'hero.customers': '৫০হাজার+',
    'hero.happyCustomers': 'খুশি গ্রাহক',

    // Featured Products
    'featured.title': 'বিশেষ পণ্যসমূহ',
    'featured.description': 'আমাদের হাতে বাছাই করা প্রিমিয়াম পণ্যের নির্বাচন আবিষ্কার করুন',
    'featured.viewAll': 'সব পণ্য দেখুন',

    // Product Actions
    'product.buyNow': 'এখনই কিনুন',
    'product.addToCart': 'কার্টে যোগ করুন',
    'product.share': 'শেয়ার',
    'product.save': 'সেভ',
    'product.stock': 'স্টক',
    'product.inStock': 'স্টকে আছে',
    'product.lowStock': 'কম স্টক',
    'product.outOfStock': 'স্টক নেই',
    'product.quantity': 'পরিমাণ',
    'product.description': 'পণ্যের বিবরণ',

    // Cart
    'cart.title': 'শপিং কার্ট',
    'cart.empty': 'আপনার কার্ট খালি',
    'cart.emptyDesc': 'শুরু করতে কিছু পণ্য যোগ করুন!',
    'cart.total': 'মোট',
    'cart.checkout': 'চেকআউট',
    'cart.clearCart': 'কার্ট খালি করুন',

    // Checkout
    'checkout.title': 'চেকআউট',
    'checkout.contactInfo': 'যোগাযোগের তথ্য',
    'checkout.shippingAddress': 'শিপিং ঠিকানা',
    'checkout.paymentInfo': 'পেমেন্ট তথ্য',
    'checkout.orderSummary': 'অর্ডার সারসংক্ষেপ',
    'checkout.subtotal': 'সাবটোটাল',
    'checkout.shipping': 'শিপিং',
    'checkout.total': 'মোট',
    'checkout.completeOrder': 'অর্ডার সম্পন্ন করুন',
    'checkout.backToCart': 'কার্টে ফিরুন',

    // Form Fields
    'form.email': 'ইমেইল ঠিকানা',
    'form.name': 'নাম',
    'form.phone': 'ফোন নম্বর',
    'form.division': 'বিভাগ নির্বাচন করুন',
    'form.district': 'জেলা নির্বাচন করুন',
    'form.upazila': 'উপজেলা/এলাকা নির্বাচন করুন',
    'form.detailsAddress': 'বিস্তারিত ঠিকানা',
    'form.cardNumber': 'কার্ড নম্বর',
    'form.expiryDate': 'MM/YY',
    'form.cvv': 'CVV',
    'form.nameOnCard': 'কার্ডে নাম',

    // Search
    'search.placeholder': 'পণ্য খুঁজুন...',
    'search.noResults': 'কোন পণ্য পাওয়া যায়নি',
    'search.noResultsDesc': 'আপনার অনুসন্ধান বা ফিল্টার মানদণ্ড সামঞ্জস্য করার চেষ্টা করুন',

    // Product Grid
    'products.title': 'আমাদের পণ্যসমূহ',
    'products.showing': 'দেখানো হচ্ছে',
    'products.of': 'এর মধ্যে',
    'products.products': 'পণ্য',
    'products.allCategories': 'সব ক্যাটেগরি',
    'products.featured': 'বিশেষ',
    'products.nameAZ': 'নাম ক-য',
    'products.priceLowHigh': 'দাম: কম থেকে বেশি',
    'products.priceHighLow': 'দাম: বেশি থেকে কম',

    // Messages
    'message.orderSuccess': 'অর্ডার সফল!',
    'message.orderSuccessDesc': 'আপনার ক্রয়ের জন্য ধন্যবাদ। আপনি শীঘ্রই একটি নিশ্চিতকরণ ইমেইল পাবেন।',
    'message.fillAllFields': 'অনুগ্রহ করে সব প্রয়োজনীয় ক্ষেত্র পূরণ করুন',

    // Common
    'common.backToProducts': 'পণ্যে ফিরুন',
    'common.freeShipping': 'ফ্রি শিপিং সব অর্ডারে',
    'common.secureCheckout': 'এনক্রিপশন সহ নিরাপদ চেকআউট',
    'common.warranty': '২-বছরের ওয়ারেন্টি অন্তর্ভুক্ত',
    'common.returnPolicy': '৩০-দিনের রিটার্ন নীতি'
  },
  en: {
    // Hero Section
    'hero.title': 'Discover Amazing Products',
    'hero.description': 'Shop the latest trends with unbeatable prices and exceptional quality. Your satisfaction is our priority.',
    'hero.shopNow': 'Shop Now',
    'hero.learnMore': 'Learn More',
    'hero.freeShipping': 'Free Shipping',
    'hero.freeShippingDesc': 'On orders over ৳50',
    'hero.securePayment': 'Secure Payment',
    'hero.securePaymentDesc': '100% protected',
    'hero.topQuality': 'Top Quality',
    'hero.topQualityDesc': 'Premium products',
    'hero.rating': '4.9/5 Rating',
    'hero.reviews': '2,000+ Reviews',
    'hero.customers': '50k+',
    'hero.happyCustomers': 'Happy Customers',

    // Featured Products
    'featured.title': 'Featured Products',
    'featured.description': 'Discover our handpicked selection of premium products',
    'featured.viewAll': 'View All Products',

    // Product Actions
    'product.buyNow': 'Buy Now',
    'product.addToCart': 'Add to Cart',
    'product.share': 'Share',
    'product.save': 'Save',
    'product.stock': 'Stock',
    'product.inStock': 'In Stock',
    'product.lowStock': 'Low Stock',
    'product.outOfStock': 'Out of Stock',
    'product.quantity': 'Quantity',
    'product.description': 'Product Description',

    // Cart
    'cart.title': 'Shopping Cart',
    'cart.empty': 'Your cart is empty',
    'cart.emptyDesc': 'Add some products to get started!',
    'cart.total': 'Total',
    'cart.checkout': 'Checkout',
    'cart.clearCart': 'Clear Cart',

    // Checkout
    'checkout.title': 'Checkout',
    'checkout.contactInfo': 'Contact Information',
    'checkout.shippingAddress': 'Shipping Address',
    'checkout.paymentInfo': 'Payment Information',
    'checkout.orderSummary': 'Order Summary',
    'checkout.subtotal': 'Subtotal',
    'checkout.shipping': 'Shipping',
    'checkout.total': 'Total',
    'checkout.completeOrder': 'Complete Order',
    'checkout.backToCart': 'Back to Cart',

    // Form Fields
    'form.email': 'Email address',
    'form.name': 'Name',
    'form.phone': 'Phone number',
    'form.division': 'Select Division',
    'form.district': 'Select District',
    'form.upazila': 'Select Area',
    'form.detailsAddress': 'Details Address',
    'form.cardNumber': 'Card number',
    'form.expiryDate': 'MM/YY',
    'form.cvv': 'CVV',
    'form.nameOnCard': 'Name on card',

    // Search
    'search.placeholder': 'Search products...',
    'search.noResults': 'No products found',
    'search.noResultsDesc': 'Try adjusting your search or filter criteria',

    // Product Grid
    'products.title': 'Our Products',
    'products.showing': 'Showing',
    'products.of': 'of',
    'products.products': 'products',
    'products.allCategories': 'All Categories',
    'products.featured': 'Featured',
    'products.nameAZ': 'Name A-Z',
    'products.priceLowHigh': 'Price: Low to High',
    'products.priceHighLow': 'Price: High to Low',

    // Messages
    'message.orderSuccess': 'Order Successful!',
    'message.orderSuccessDesc': 'Thank you for your purchase. You will receive a confirmation email shortly.',
    'message.fillAllFields': 'Please fill in all required fields',

    // Common
    'common.backToProducts': 'Back to Products',
    'common.freeShipping': 'Free shipping on all orders',
    'common.secureCheckout': 'Secure checkout with encryption',
    'common.warranty': '2-year warranty included',
    'common.returnPolicy': '30-day return policy'
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<'bn' | 'en'>('bn'); // Default to Bengali

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'bn' ? 'en' : 'bn');
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}