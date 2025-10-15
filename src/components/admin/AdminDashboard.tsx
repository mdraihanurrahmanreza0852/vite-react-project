import React from 'react';
import { Package, Users, ShoppingCart, DollarSign, TrendingUp, Eye, Tag, Image, Settings } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockProducts, mockOrders } from '../../data/mockData';
import { Product, Order } from '../../types';

interface AdminDashboardProps {
  onViewProducts: () => void;
  onViewOrders: () => void;
  onViewUsers: () => void;
  onViewCategories: () => void;
  onViewHeroImages: () => void;
  onViewSettings: () => void;
}

export function AdminDashboard({ onViewProducts, onViewOrders, onViewUsers, onViewCategories, onViewHeroImages, onViewSettings }: AdminDashboardProps) {
  const [products] = useLocalStorage<Product[]>('admin-products', mockProducts);
  const [orders] = useLocalStorage<Order[]>('admin-orders', mockOrders);

  const safeProducts = Array.isArray(products) ? products : [];
  const safeOrders = Array.isArray(orders) ? orders : [];

  const totalProducts = safeProducts.length;
  const totalOrders = safeOrders.length;
  const totalRevenue = safeOrders.reduce((sum, order) => sum + (order.total || 0), 0);
  const totalUsers = 150; // Mock number

  const stats = [
    {
      name: 'Total Products',
      value: totalProducts,
      icon: Package,
      color: 'bg-blue-500',
      change: '+12%',
      onClick: onViewProducts
    },
    {
      name: 'Total Orders',
      value: totalOrders,
      icon: ShoppingCart,
      color: 'bg-green-500',
      change: '+8%',
      onClick: onViewOrders
    },
    {
      name: 'Total Revenue',
      value: `৳ ${Math.round(totalRevenue)}`,
      icon: DollarSign,
      color: 'bg-yellow-500',
      change: '+15%',
      onClick: () => {}
    },
    {
      name: 'Total Users',
      value: totalUsers,
      icon: Users,
      color: 'bg-purple-500',
      change: '+5%',
      onClick: onViewUsers
    }
  ];

  const recentOrders = safeOrders.slice(0, 5);
  const topProducts = safeProducts.slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Overview of your e-commerce platform</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          onClick={onViewProducts}
          className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <Package className="h-8 w-8 text-blue-600" />
          <span className="font-medium text-gray-900">Manage Products</span>
        </button>
        <button
          onClick={onViewProducts}
          className="flex items-center space-x-3 bg-green-600 text-white p-4 rounded-lg shadow-md hover:shadow-lg hover:bg-green-700 transition-all"
        >
          <Package className="h-8 w-8" />
          <span className="font-medium">Add New Product</span>
        </button>
        <button
          onClick={onViewCategories}
          className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <Tag className="h-8 w-8 text-green-600" />
          <span className="font-medium text-gray-900">Manage Categories</span>
        </button>
        <button
          onClick={onViewHeroImages}
          className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <Image className="h-8 w-8 text-purple-600" />
          <span className="font-medium text-gray-900">Manage Hero Images</span>
        </button>
        <button
          onClick={onViewSettings}
          className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <Settings className="h-8 w-8 text-gray-600" />
          <span className="font-medium text-gray-900">Settings</span>
        </button>
        <button
          onClick={onViewOrders}
          className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <ShoppingCart className="h-8 w-8 text-orange-600" />
          <span className="font-medium text-gray-900">Manage Orders</span>
        </button>
        <button
          onClick={onViewUsers}
          className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <Users className="h-8 w-8 text-purple-600" />
          <span className="font-medium text-gray-900">Manage Users</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={stat.onClick}
          >
            <div className="flex items-center">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="flex items-center text-sm text-green-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
            <button
              onClick={onViewOrders}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
            >
              <Eye className="h-4 w-4 mr-1" />
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Order #{order.id}</p>
                  <p className="text-sm text-gray-600">{order.items?.length || 0} items</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">
                    <strong>৳</strong> {Math.round(order.total || 0)}
                  </p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                    order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {order.status || 'unknown'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Top Products</h3>
            <button
              onClick={onViewProducts}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
            >
              <Eye className="h-4 w-4 mr-1" />
              View All
            </button>
          </div>
          <div className="space-y-3">
            {topProducts.map((product) => (
              <div key={product.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <img
                  src={product.images && product.images.length > 0 ? product.images[0] : 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400'}
                  alt={product.name}
                  className="h-12 w-12 object-cover rounded-lg"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400';
                  }}
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900 truncate">{product.name}</p>
                  <p className="text-sm text-gray-600">
                    <strong>৳</strong> {Math.round(product.price || 0)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">Stock: {product.stock ?? 0}</p>
                  <p className="text-xs text-gray-600">{product.category || 'Uncategorized'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
