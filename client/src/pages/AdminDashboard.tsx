import React, { useState, useEffect } from 'react';
import { getProducts, getOrders, approveVendor, rejectVendor, approveProduct, rejectProduct, updateVendorPermissions } from '../services/api';
import { mockUsers } from '../mock/users';
import { Product } from '../mock/products';
import { Order } from '../mock/orders';
import { Spinner } from '../components/common/Spinner';
import { formatCurrency } from '../utils/formatCurrency';
import { CheckCircle, XCircle, Users, Package, ShoppingBag, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'vendor' | 'customer';
  status: 'approved' | 'pending' | 'rejected';
  permissions?: {
    canPostProducts: boolean;
    canUpdatePricing: boolean;
    canDeleteProducts: boolean;
    canViewAnalytics: boolean;
  };
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'vendors' | 'products'>('overview');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [vendors, setVendors] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [productsRes, ordersRes] = await Promise.all([getProducts(), getOrders()]);

      if (productsRes.data.success) {
        setProducts(productsRes.data.data);
      }

      if (ordersRes.data.success) {
        setOrders(ordersRes.data.data);
      }

      const vendorList = mockUsers.filter((u) => u.role === 'vendor');
      setVendors(vendorList);
    } catch (error) {
      console.error('Failed to load data:', error);
      toast.error('Failed to load data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApproveVendor = async (vendorId: string) => {
    try {
      const response = await approveVendor(vendorId);
      if (response.data.success) {
        setVendors(vendors.map((v) => (v.id === vendorId ? { ...v, status: 'approved' } : v)));
        toast.success('Vendor approved');
      }
    } catch (error) {
      toast.error('Failed to approve vendor');
    }
  };

  const handleRejectVendor = async (vendorId: string) => {
    try {
      const response = await rejectVendor(vendorId);
      if (response.data.success) {
        setVendors(vendors.map((v) => (v.id === vendorId ? { ...v, status: 'rejected' } : v)));
        toast.success('Vendor rejected');
      }
    } catch (error) {
      toast.error('Failed to reject vendor');
    }
  };

  const handleApproveProduct = async (productId: string) => {
    try {
      const response = await approveProduct(productId);
      if (response.data.success) {
        setProducts(products.map((p) => (p.id === productId ? { ...p, status: 'approved' } : p)));
        toast.success('Product approved');
      }
    } catch (error) {
      toast.error('Failed to approve product');
    }
  };

  const handleRejectProduct = async (productId: string) => {
    try {
      const response = await rejectProduct(productId);
      if (response.data.success) {
        setProducts(products.map((p) => (p.id === productId ? { ...p, status: 'rejected' } : p)));
        toast.success('Product rejected');
      }
    } catch (error) {
      toast.error('Failed to reject product');
    }
  };

  const handleTogglePermission = async (vendorId: string, permission: string) => {
    const vendor = vendors.find((v) => v.id === vendorId);
    if (!vendor || !vendor.permissions) return;

    const updatedPermissions = {
      ...vendor.permissions,
      [permission]: !vendor.permissions[permission as keyof typeof vendor.permissions],
    };

    try {
      const response = await updateVendorPermissions(vendorId, updatedPermissions);
      if (response.data.success) {
        setVendors(
          vendors.map((v) =>
            v.id === vendorId ? { ...v, permissions: updatedPermissions } : v
          )
        );
        toast.success('Permissions updated');
      }
    } catch (error) {
      toast.error('Failed to update permissions');
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spinner size="lg" />
      </div>
    );
  }

  const pendingVendors = vendors.filter((v) => v.status === 'pending');
  const pendingProducts = products.filter((p) => p.status === 'pending');
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 font-serif">Admin Dashboard</h1>
          <p className="text-gray-600">Manage vendors, products, and approvals</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          {['overview', 'vendors', 'products'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition ${
                activeTab === tab
                  ? 'border-[#C9A84C] text-[#C9A84C]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab === 'overview' && <TrendingUp className="w-5 h-5" />}
              {tab === 'vendors' && <Users className="w-5 h-5" />}
              {tab === 'products' && <Package className="w-5 h-5" />}
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <p className="text-sm text-gray-600 mb-2">Total Vendors</p>
                <p className="text-3xl font-bold text-gray-900">{vendors.length}</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <p className="text-sm text-gray-600 mb-2">Total Products</p>
                <p className="text-3xl font-bold text-gray-900">{products.length}</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <p className="text-sm text-gray-600 mb-2">Total Orders</p>
                <p className="text-3xl font-bold text-gray-900">{orders.length}</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <p className="text-sm text-gray-600 mb-2">Total Revenue</p>
                <p className="text-3xl font-bold text-[#C9A84C]">{formatCurrency(totalRevenue)}</p>
              </div>
            </div>

            {/* Pending Approvals */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Pending Vendors */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Vendor Approvals ({pendingVendors.length})</h2>
                {pendingVendors.length === 0 ? (
                  <p className="text-gray-600">No pending approvals</p>
                ) : (
                  <div className="space-y-3">
                    {pendingVendors.map((vendor) => (
                      <div key={vendor.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <div>
                          <p className="font-medium text-gray-900">{vendor.name}</p>
                          <p className="text-sm text-gray-600">{vendor.email}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleApproveVendor(vendor.id)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded transition"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleRejectVendor(vendor.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pending Products */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Product Approvals ({pendingProducts.length})</h2>
                {pendingProducts.length === 0 ? (
                  <p className="text-gray-600">No pending approvals</p>
                ) : (
                  <div className="space-y-3">
                    {pendingProducts.map((product) => (
                      <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <div>
                          <p className="font-medium text-gray-900 line-clamp-1">{product.title}</p>
                          <p className="text-sm text-gray-600">{product.vendorName}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleApproveProduct(product.id)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded transition"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleRejectProduct(product.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Vendors Tab */}
        {activeTab === 'vendors' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Vendor Management</h2>
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Vendor</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Permissions</th>
                  </tr>
                </thead>
                <tbody>
                  {vendors.map((vendor) => (
                    <tr key={vendor.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{vendor.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{vendor.email}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          vendor.status === 'approved' ? 'bg-green-100 text-green-800' :
                          vendor.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {vendor.permissions && (
                          <div className="flex gap-2 flex-wrap">
                            {['canPostProducts', 'canUpdatePricing', 'canDeleteProducts', 'canViewAnalytics'].map((perm) => (
                              <button
                                key={perm}
                                onClick={() => handleTogglePermission(vendor.id, perm)}
                                className={`px-2 py-1 rounded text-xs font-medium transition ${
                                  vendor.permissions![perm as keyof typeof vendor.permissions]
                                    ? 'bg-green-100 text-green-800 hover:bg-green-200'
                                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                }`}
                              >
                                {perm.replace('can', '')}
                              </button>
                            ))}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Product Management</h2>
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Product</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Vendor</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Price</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 line-clamp-1">{product.title}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{product.vendorName}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">{formatCurrency(product.price)}</td>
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
                        {product.status === 'pending' && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleApproveProduct(product.id)}
                              className="text-green-600 hover:text-green-700 font-medium"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleRejectProduct(product.id)}
                              className="text-red-600 hover:text-red-700 font-medium"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
