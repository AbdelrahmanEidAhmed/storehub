import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getOrders, getFavorites } from '../services/api';
import { Order } from '../mock/orders';
import { Product } from '../mock/products';
import { Spinner } from '../components/common/Spinner';
import { formatCurrency } from '../utils/formatCurrency';
import { Package, Heart, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'orders' | 'favorites'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [ordersRes, favoritesRes] = await Promise.all([getOrders(), getFavorites()]);

      if (ordersRes.data.success) {
        // Filter orders for current customer
        const customerOrders = ordersRes.data.data.filter((o: Order) => o.customerId === user?.id);
        setOrders(customerOrders);
      }

      if (favoritesRes.data.success) {
        setFavorites(favoritesRes.data.data);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
      toast.error('Failed to load data');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 font-serif">My Account</h1>
          <p className="text-gray-600">Welcome back, {user?.name}</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition ${
              activeTab === 'orders'
                ? 'border-[#C9A84C] text-[#C9A84C]'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Package className="w-5 h-5" />
            My Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition ${
              activeTab === 'favorites'
                ? 'border-[#C9A84C] text-[#C9A84C]'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Heart className="w-5 h-5" />
            Favorites ({favorites.length})
          </button>
        </div>

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            {orders.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                <ShoppingBag className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">No orders yet</p>
                <p className="text-gray-500 text-sm">Start shopping to place your first order</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="bg-white rounded-lg border border-gray-200 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{order.productTitle}</h3>
                        <p className="text-sm text-gray-600">Order ID: {order.id}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-b border-gray-200">
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Quantity</p>
                        <p className="font-semibold text-gray-900">{order.quantity}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Total Price</p>
                        <p className="font-semibold text-gray-900">{formatCurrency(order.totalPrice)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Vendor</p>
                        <p className="font-semibold text-gray-900">{order.vendorName}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Order Date</p>
                        <p className="font-semibold text-gray-900">{order.createdAt}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button className="px-4 py-2 text-sm text-[#C9A84C] border border-[#C9A84C] rounded hover:bg-[#C9A84C] hover:text-white transition">
                        View Details
                      </button>
                      {order.status === 'delivered' && (
                        <button className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded hover:bg-gray-100 transition">
                          Write Review
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Favorites Tab */}
        {activeTab === 'favorites' && (
          <div>
            {favorites.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">No favorites yet</p>
                <p className="text-gray-500 text-sm">Add products to your favorites to see them here</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((product) => (
                  <div key={product.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition">
                    <div className="bg-gray-100 aspect-square overflow-hidden">
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-gray-500 mb-1">{product.vendorName}</p>
                      <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2">{product.title}</h3>
                      <p className="text-lg font-bold text-gray-900 mb-3">{formatCurrency(product.price)}</p>
                      <button className="w-full px-4 py-2 bg-[#C9A84C] text-white rounded font-medium hover:bg-[#B89A3C] transition">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
