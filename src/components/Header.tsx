import React, { useState, useMemo, useCallback } from 'react';
import { ShoppingCart, User, Search, Menu, X, Globe } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Category } from '../types';
import { mockCategories } from '../data/mockData';

interface HeaderProps {
  onCartClick: () => void;
  onAuthClick: () => void;
  currentView: string;
  onViewChange: (view: string) => void;
}

export function Header({ onCartClick, onAuthClick, currentView, onViewChange }: HeaderProps) {
  const { itemCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const { language, toggleLanguage } = useLanguage();
  const [categories] = useLocalStorage<Category[]>('admin-categories', mockCategories);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAuthAction = useCallback(() => {
    if (isAuthenticated) {
      logout();
    } else {
      onAuthClick();
    }
  }, [isAuthenticated, logout, onAuthClick]);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onViewChange('products');
      // Pass search term to products view
      window.dispatchEvent(new CustomEvent('search', { detail: searchTerm }));
    }
  }, [searchTerm, onViewChange]);

  const navigation = useMemo(() => [
    { name: 'Home', id: 'home' },
    { name: 'Products', id: 'products' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' }
  ], []);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 overflow-hidden">
          {/* Logo */}
          <div className="flex-shrink-0 min-w-0">
            {/* Language Toggle */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-1 px-1 sm:px-2 py-1 text-xs sm:text-sm text-gray-700 hover:text-blue-600 transition-colors"
                title={language === 'bn' ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'}
              >
                <Globe className="h-4 w-4" />
                <span className="font-medium hidden xs:inline">{language === 'bn' ? 'বাং' : 'EN'}</span>
              </button>
              
            <h1 
              className="text-lg sm:text-2xl font-bold text-blue-600 cursor-pointer truncate"
              onClick={() => onViewChange('home')}
            >
              ShopHub
            </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <div key={item.id} className="relative">
                {item.id === 'products' ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setShowCategoryDropdown(true)}
                    onMouseLeave={() => setShowCategoryDropdown(false)}
                  >
                    <button
                      onClick={() => onViewChange(item.id)}
                      className={`px-3 py-2 text-sm font-medium transition-colors ${
                        currentView === item.id
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-700 hover:text-blue-600'
                      }`}
                    >
                      {item.name}
                    </button>
                    
                    {/* Category Dropdown */}
                    {showCategoryDropdown && (
                      <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                        <button
                          onClick={() => {
                            onViewChange('products');
                            setShowCategoryDropdown(false);
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          All Categories
                        </button>
                        {categories.map((category) => (
                          <button
                            key={category.id}
                            onClick={() => {
                              onViewChange('products');
                              setShowCategoryDropdown(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            {category.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => onViewChange(item.id)}
                    className={`px-3 py-2 text-sm font-medium transition-colors ${
                      currentView === item.id
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {item.name}
                  </button>
                )}
              </div>
            ))}
          </nav>

          {/* Right side icons */}
          <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
            {/* Search */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2 w-48 lg:w-64 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </form>

            {/* Cart */}
            <button 
              onClick={onCartClick}
              className="relative p-1 sm:p-2 text-gray-700 hover:text-blue-600 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center text-xs">
                  {itemCount}
                </span>
              )}
            </button>

            {/* User Account */}
            <div className="relative">
              <button 
                onClick={handleAuthAction}
                className="flex items-center space-x-1 sm:space-x-2 p-1 sm:p-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <User className="h-5 w-5" />
                <span className="hidden md:block text-sm">
                  {isAuthenticated ? user?.name : 'Admin'}
                </span>
              </button>
            </div>

            {/* Admin Panel Access */}
            {user?.role === 'admin' && (
              <button
                onClick={() => onViewChange('admin')}
                className="hidden lg:block bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors"
              >
                Admin
              </button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-1 text-gray-700 hover:text-blue-600"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            {/* Mobile Search */}
            <div className="px-4 py-3 border-b border-gray-200">
              <form onSubmit={handleSearch} className="flex items-center">
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 w-full text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </form>
            </div>
            
            <div className="py-2 space-y-1">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onViewChange(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 text-base font-medium transition-colors ${
                    currentView === item.id
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              {user?.role === 'admin' && (
                <button
                  onClick={() => {
                    onViewChange('admin');
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-blue-600 hover:bg-blue-50"
                >
                  Admin Panel
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}