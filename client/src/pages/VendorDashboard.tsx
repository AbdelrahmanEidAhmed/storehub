import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationContext';
import { getProducts, getVendorAnalytics, getOrders } from '../services/api';
import { Product } from '../mock/products';
import { Order } from '../mock/orders';
import { Spinner } from '../components/common/Spinner';
import { formatCurrency } from '../utils/formatCurrency';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Package, TrendingUp, ShoppingBag, Bell, Plus } from 'lucide-react';
import { toast } from 'sonner';

interface VendorAnalytics {
  vendorId: string;
  vendorName: string;
  totalSales: number;
  totalRevenue: number;
  totalUnits: number;
  topProducts: any[];
  monthlySalesChart: any[];
}

export default function VendorDashboard() {
  const { user } = useAuth();
  const { notifications } = useNotifications();
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'sales' | 'analytics' | 'notifications'>('overview');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [analytics, setAnalytics] = useState<VendorAnalytics | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [productsRes, ordersRes, analyticsRes] = await Promise.all([
        getProducts(),
        getOrders(),
        getVendorAnalytics(user?.id || ''),
      ]);

      if (productsRes.data.success) {
        const vendorProducts = productsRes.data.data.filter((p: Product) => p.vendorId === user?.id);
        setProducts(vendorProducts);
      }

      if (ordersRes.data.success) {
        const vendorOrders = ordersRes.data.data.filter((o: Order) => o.vendorId === user?.id);
        setOrders(vendorOrders);
      }

      if (analyticsRes.data.success) {
        setAnalytics(analyticsRes.data.data);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
      toast.error('Failed to load data');
    } finally {
      setIsLoading(false);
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2 font-serif">Vendor Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.name}</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200 overflow-x-auto">
          {['overview', 'products', 'sales', 'analytics', 'notifications'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition whitespace-nowrap ${
                activeTab === tab
                  ? 'border-[#C9A84C] text-[#C9A84C]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab === 'overview' && <Package className="w-5 h-5" />}
              {tab === 'products' && <Package className="w-5 h-5" />}
              {tab === 'sales' && <ShoppingBag className="w-5 h-5" />}
              {tab === 'analytics' && <TrendingUp className="w-5 h-5" />}
              {tab === 'notifications' && <Bell className="w-5 h-5" />}
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            {analytics && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <p className="text-sm text-gray-600 mb-2">Total Sales</p>
                  <p className="text-3xl font-bold text-gray-900">{analytics.totalSales}</p>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <p className="text-sm text-gray-600 mb-2">Total Revenue</p>
                  <p className="text-3xl font-bold text-[#C9A84C]">{formatCurrency(analytics.totalRevenue)}</p>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <p className="text-sm text-gray-600 mb-2">Units Sold</p>
                  <p className="text-3xl font-bold text-gray-900">{analytics.totalUnits}</p>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <p className="text-sm text-gray-600 mb-2">Total Products</p>
                  <p className="text-3xl font-bold text-gray-900">{products.length}</p>
                </div>
              </div>
            )}

            {/* Top Products */}
            {analytics && analytics.topProducts.length > 0 && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Products</h2>
                <div className="space-y-3">
                  {analytics.topProducts.map((product) => (
                    <div key={product.id} className="flex items-center justify-between pb-3 border-b border-gray-200 last:border-b-0">
                      <div>
                        <p className="font-medium text-gray-900">{product.title}</p>
                        <p className="text-sm text-gray-600">{product.unitsSold} units sold</p>
                      </div>
                      <p className="font-semibold text-[#C9A84C]">{formatCurrency(product.revenue)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">My Products</h2>
              <button className="flex items-center gap-2 bg-[#C9A84C] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#B89A3C] transition">
                <Plus className="w-5 h-5" />
                Add Product
              </button>
            </div>

            {products.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No products yet</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Product</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Price</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Stock</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-900">{product.title}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{formatCurrency(product.price)}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{product.availableUnits}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            product.status === 'approved' ? 'bg-green-100 text-green-800' :
                            product.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <button className="text-[#C9A84C] hover:text-[#B89A3C] font-medium">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Sales Tab */}
        {activeTab === 'sales' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Sales History</h2>
            {orders.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                <ShoppingBag className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No sales yet</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Order ID</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Product</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Customer</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Qty</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Total</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-900">{order.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{order.productTitle}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{order.customerName}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{order.quantity}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{formatCurrency(order.totalPrice)}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                            order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                            order.status === 'confirmed' ? 'bg-purple-100 text-purple-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && analytics && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Monthly Sales</h2>
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analytics.monthlySalesChart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(value as number)} />
                  <Legend />
                  <Bar dataKey="revenue" fill="#C9A84C" name="Revenue (EGP)" />
                  <Bar dataKey="units" fill="#E8D4B8" name="Units Sold" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Recent Notifications</h2>
            {notifications.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No notifications</p>
              </div>
            ) : (
              <div className="space-y-4">
                {notifications.map((notif) => (
                  <div key={notif.id} className="bg-white rounded-lg border border-gray-200 p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">{notif.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                        {notif.data.amount && (
                          <p className="text-sm font-semibold text-[#C9A84C] mt-2">
                            Amount: {formatCurrency(notif.data.amount)}
                          </p>
                        )}
                      </div>
                      <p className="text-xs text-gray-500">{new Date(notif.timestamp).toLocaleDateString()}</p>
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
