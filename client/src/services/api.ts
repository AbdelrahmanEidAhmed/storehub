// API Service Layer for StoreHub
// This file provides all API functions with mock data currently.
// Future integration with .NET Core Web API: Replace mock returns with real Axios calls
// All responses follow the .NET-compatible envelope format: { success: bool, data: any, message: string }

import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { mockProducts } from '../mock/products';
import { mockUsers } from '../mock/users';
import { mockOrders } from '../mock/orders';
import { mockNotifications } from '../mock/notifications';
import { getAnalyticsResponse, mockAnalytics } from '../mock/analytics';

// Create Axios instance with base URL pointing to future .NET Core Web API
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: Attach JWT token from localStorage
axiosInstance.interceptors.request.use(
  (config: any) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor: Handle errors globally
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear auth and redirect to login
      localStorage.removeItem('authToken');
      localStorage.removeItem('currentUser');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ─────────────────────────────────────────────────────────────────
// PRODUCTS API
// ─────────────────────────────────────────────────────────────────

/**
 * GET /api/products
 * Fetch all approved products
 */
export const getProducts = async () => {
  // FUTURE: Replace with real API call
  // return axiosInstance.get('/products');
  return Promise.resolve({
    data: {
      success: true,
      data: mockProducts.filter((p) => p.status === 'approved'),
      message: '',
    },
  });
};

/**
 * GET /api/products/{id}
 * Fetch product by ID
 */
export const getProductById = async (id: string) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.get(`/products/${id}`);
  const product = mockProducts.find((p) => p.id === id);
  return Promise.resolve({
    data: {
      success: !!product,
      data: product || null,
      message: product ? '' : 'Product not found',
    },
  });
};

/**
 * POST /api/products
 * Create new product (vendor only)
 */
export const createProduct = async (data: any) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.post('/products', data);
  const newProduct = {
    ...data,
    id: `prod-${Date.now()}`,
    status: 'pending',
  };
  mockProducts.push(newProduct);
  return Promise.resolve({
    data: {
      success: true,
      data: newProduct,
      message: 'Product created successfully',
    },
  });
};

/**
 * PUT /api/products/{id}
 * Update product (vendor only)
 */
export const updateProduct = async (id: string, data: any) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.put(`/products/${id}`, data);
  const index = mockProducts.findIndex((p) => p.id === id);
  if (index !== -1) {
    mockProducts[index] = { ...mockProducts[index], ...data };
    return Promise.resolve({
      data: {
        success: true,
        data: mockProducts[index],
        message: 'Product updated successfully',
      },
    });
  }
  return Promise.resolve({
    data: {
      success: false,
      data: null,
      message: 'Product not found',
    },
  });
};

/**
 * DELETE /api/products/{id}
 * Delete product (vendor only)
 */
export const deleteProduct = async (id: string) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.delete(`/products/${id}`);
  const index = mockProducts.findIndex((p) => p.id === id);
  if (index !== -1) {
    mockProducts.splice(index, 1);
    return Promise.resolve({
      data: {
        success: true,
        data: null,
        message: 'Product deleted successfully',
      },
    });
  }
  return Promise.resolve({
    data: {
      success: false,
      data: null,
      message: 'Product not found',
    },
  });
};

// ─────────────────────────────────────────────────────────────────
// AUTH API
// ─────────────────────────────────────────────────────────────────

/**
 * POST /api/auth/login
 * User login
 */
export const login = async (credentials: { email: string; password: string }) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.post('/auth/login', credentials);
  const user = mockUsers.find((u) => u.email === credentials.email && u.password === credentials.password);
  if (user) {
    return Promise.resolve({
      data: {
        success: true,
        data: {
          user: { id: user.id, email: user.email, name: user.name, role: user.role },
          token: user.token,
        },
        message: 'Login successful',
      },
    });
  }
  return Promise.resolve({
    data: {
      success: false,
      data: null,
      message: 'Invalid email or password',
    },
  });
};

/**
 * POST /api/auth/register
 * User registration
 */
export const register = async (userData: {
  email: string;
  password: string;
  name: string;
  role: 'customer' | 'vendor';
}) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.post('/auth/register', userData);
  const existingUser = mockUsers.find((u) => u.email === userData.email);
  if (existingUser) {
    return Promise.resolve({
      data: {
        success: false,
        data: null,
        message: 'Email already exists',
      },
    });
  }
  const newUser = {
    id: `${userData.role}-${Date.now()}`,
    email: userData.email,
    password: userData.password,
    name: userData.name,
    role: userData.role,
    token: `mock_token_${Date.now()}`,
    status: (userData.role === 'vendor' ? 'pending' : 'approved') as 'approved' | 'pending' | 'rejected',
  };
  mockUsers.push(newUser);
  return Promise.resolve({
    data: {
      success: true,
      data: {
        user: { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role },
        token: newUser.token,
      },
      message: 'Registration successful',
    },
  });
};

// ─────────────────────────────────────────────────────────────────
// ORDERS API
// ─────────────────────────────────────────────────────────────────

/**
 * GET /api/orders
 * Fetch all orders for current user
 */
export const getOrders = async () => {
  // FUTURE: Replace with real API call
  // return axiosInstance.get('/orders');
  return Promise.resolve({
    data: {
      success: true,
      data: mockOrders,
      message: '',
    },
  });
};

/**
 * GET /api/orders/{id}
 * Fetch order by ID
 */
export const getOrderById = async (id: string) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.get(`/orders/${id}`);
  const order = mockOrders.find((o) => o.id === id);
  return Promise.resolve({
    data: {
      success: !!order,
      data: order || null,
      message: order ? '' : 'Order not found',
    },
  });
};

/**
 * POST /api/orders
 * Create new order
 */
export const createOrder = async (orderData: any) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.post('/orders', orderData);
  const newOrder = {
    ...orderData,
    id: `order-${Date.now()}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  mockOrders.push(newOrder);
  return Promise.resolve({
    data: {
      success: true,
      data: newOrder,
      message: 'Order created successfully',
    },
  });
};

// ─────────────────────────────────────────────────────────────────
// ADMIN API
// ─────────────────────────────────────────────────────────────────

/**
 * PUT /api/admin/vendors/{id}/approve
 * Approve vendor account
 */
export const approveVendor = async (id: string) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.put(`/admin/vendors/${id}/approve`);
  const vendor = mockUsers.find((u) => u.id === id && u.role === 'vendor');
  if (vendor) {
    vendor.status = 'approved';
    return Promise.resolve({
      data: {
        success: true,
        data: vendor,
        message: 'Vendor approved successfully',
      },
    });
  }
  return Promise.resolve({
    data: {
      success: false,
      data: null,
      message: 'Vendor not found',
    },
  });
};

/**
 * PUT /api/admin/vendors/{id}/reject
 * Reject vendor account
 */
export const rejectVendor = async (id: string) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.put(`/admin/vendors/${id}/reject`);
  const vendor = mockUsers.find((u) => u.id === id && u.role === 'vendor');
  if (vendor) {
    vendor.status = 'rejected';
    return Promise.resolve({
      data: {
        success: true,
        data: vendor,
        message: 'Vendor rejected successfully',
      },
    });
  }
  return Promise.resolve({
    data: {
      success: false,
      data: null,
      message: 'Vendor not found',
    },
  });
};

/**
 * PUT /api/admin/products/{id}/approve
 * Approve product
 */
export const approveProduct = async (id: string) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.put(`/admin/products/${id}/approve`);
  const product = mockProducts.find((p) => p.id === id);
  if (product) {
    product.status = 'approved';
    return Promise.resolve({
      data: {
        success: true,
        data: product,
        message: 'Product approved successfully',
      },
    });
  }
  return Promise.resolve({
    data: {
      success: false,
      data: null,
      message: 'Product not found',
    },
  });
};

/**
 * PUT /api/admin/products/{id}/reject
 * Reject product
 */
export const rejectProduct = async (id: string) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.put(`/admin/products/${id}/reject`);
  const product = mockProducts.find((p) => p.id === id);
  if (product) {
    product.status = 'rejected';
    return Promise.resolve({
      data: {
        success: true,
        data: product,
        message: 'Product rejected successfully',
      },
    });
  }
  return Promise.resolve({
    data: {
      success: false,
      data: null,
      message: 'Product not found',
    },
  });
};

/**
 * PUT /api/admin/vendors/{id}/permissions
 * Update vendor permissions
 */
export const updateVendorPermissions = async (id: string, permissions: any) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.put(`/admin/vendors/${id}/permissions`, permissions);
  const vendor = mockUsers.find((u) => u.id === id && u.role === 'vendor');
  if (vendor) {
    vendor.permissions = permissions;
    return Promise.resolve({
      data: {
        success: true,
        data: vendor,
        message: 'Permissions updated successfully',
      },
    });
  }
  return Promise.resolve({
    data: {
      success: false,
      data: null,
      message: 'Vendor not found',
    },
  });
};

// ─────────────────────────────────────────────────────────────────
// VENDOR ANALYTICS API
// ─────────────────────────────────────────────────────────────────

/**
 * GET /api/vendor/analytics
 * Fetch vendor analytics
 */
export const getVendorAnalytics = async (vendorId: string) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.get(`/vendor/analytics?vendorId=${vendorId}`);
  const analytics = mockAnalytics[vendorId];
  return Promise.resolve({
    data: {
      success: !!analytics,
      data: analytics || null,
      message: analytics ? '' : 'Analytics not found',
    },
  });
};

// ─────────────────────────────────────────────────────────────────
// REVIEWS API
// ─────────────────────────────────────────────────────────────────

/**
 * POST /api/products/{id}/reviews
 * Submit review for product
 */
export const submitReview = async (productId: string, reviewData: any) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.post(`/products/${productId}/reviews`, reviewData);
  const product = mockProducts.find((p) => p.id === productId);
  if (product) {
    const newReview = {
      id: `rev-${Date.now()}`,
      ...reviewData,
      date: new Date().toISOString().split('T')[0],
    };
    product.reviews.push(newReview);
    // Recalculate average rating
    const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
    product.averageRating = parseFloat((totalRating / product.reviews.length).toFixed(1));
    return Promise.resolve({
      data: {
        success: true,
        data: newReview,
        message: 'Review submitted successfully',
      },
    });
  }
  return Promise.resolve({
    data: {
      success: false,
      data: null,
      message: 'Product not found',
    },
  });
};

// ─────────────────────────────────────────────────────────────────
// FAVORITES API
// ─────────────────────────────────────────────────────────────────

/**
 * GET /api/favorites
 * Fetch user favorites
 */
export const getFavorites = async () => {
  // FUTURE: Replace with real API call
  // return axiosInstance.get('/favorites');
  const favorites = localStorage.getItem('favorites') || '[]';
  const favoriteIds = JSON.parse(favorites);
  const favoriteProducts = mockProducts.filter((p) => favoriteIds.includes(p.id));
  return Promise.resolve({
    data: {
      success: true,
      data: favoriteProducts,
      message: '',
    },
  });
};

/**
 * POST /api/favorites/{productId}
 * Add product to favorites
 */
export const addToFavorites = async (productId: string) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.post(`/favorites/${productId}`);
  const favorites = localStorage.getItem('favorites') || '[]';
  const favoriteIds = JSON.parse(favorites);
  if (!favoriteIds.includes(productId)) {
    favoriteIds.push(productId);
    localStorage.setItem('favorites', JSON.stringify(favoriteIds));
  }
  return Promise.resolve({
    data: {
      success: true,
      data: { productId, added: true },
      message: 'Added to favorites',
    },
  });
};

/**
 * DELETE /api/favorites/{productId}
 * Remove product from favorites
 */
export const removeFromFavorites = async (productId: string) => {
  // FUTURE: Replace with real API call
  // return axiosInstance.delete(`/favorites/${productId}`);
  const favorites = localStorage.getItem('favorites') || '[]';
  const favoriteIds = JSON.parse(favorites);
  const index = favoriteIds.indexOf(productId);
  if (index !== -1) {
    favoriteIds.splice(index, 1);
    localStorage.setItem('favorites', JSON.stringify(favoriteIds));
  }
  return Promise.resolve({
    data: {
      success: true,
      data: { productId, removed: true },
      message: 'Removed from favorites',
    },
  });
};

export default axiosInstance;
