import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { Menu, X, ShoppingCart, User, LogOut, Package } from 'lucide-react';
import logo from "/device.png";

export const Navbar: React.FC = () => {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setLocation('/');
    setMobileMenuOpen(false);
  };

  const navigateTo = (path: string) => {
    setLocation(path);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigateTo('/')}
          >
           <img src="/storehub/favicon/device.png" alt="StoreHub Logo" className="h-8 w-8 object-contain" />
            <span className="text-2xl font-bold text-gray-900">StoreHub</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => navigateTo('/')}
              className="text-gray-700 hover:text-[#C9A84C] transition"
            >
              Home
            </button>
            <button
              onClick={() => navigateTo('/products')}
              className="text-gray-700 hover:text-[#C9A84C] transition"
            >
              Products
            </button>

            {isAuthenticated && user?.role === 'vendor' && (
              <button
                onClick={() => navigateTo('/vendor/dashboard')}
                className="text-gray-700 hover:text-[#C9A84C] transition"
              >
                Vendor Dashboard
              </button>
            )}

            {isAuthenticated && user?.role === 'admin' && (
              <button
                onClick={() => navigateTo('/admin/dashboard')}
                className="text-gray-700 hover:text-[#C9A84C] transition"
              >
                Admin Dashboard
              </button>
            )}

            {isAuthenticated && user?.role === 'customer' && (
              <button
                onClick={() => navigateTo('/customer/dashboard')}
                className="text-gray-700 hover:text-[#C9A84C] transition"
              >
                My Account
              </button>
            )}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Cart Icon */}
            {isAuthenticated && user?.role === 'customer' && (
              <button
                onClick={() => navigateTo('/cart')}
                className="relative text-gray-700 hover:text-[#C9A84C] transition"
              >
                <ShoppingCart className="w-6 h-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#C9A84C] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            )}

            {/* Auth Buttons */}
            {!isAuthenticated ? (
              <div className="hidden md:flex gap-2">
                <button
                  onClick={() => navigateTo('/login')}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded hover:border-[#C9A84C] transition"
                >
                  Login
                </button>
                <button
                  onClick={() => navigateTo('/register')}
                  className="px-4 py-2 bg-[#C9A84C] text-white rounded hover:bg-[#B89A3C] transition"
                >
                  Register
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-4">
                <div className="flex items-center gap-2 text-gray-700">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{user?.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 border border-gray-300 rounded hover:border-red-500 transition"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4 space-y-3">
            <button
              onClick={() => navigateTo('/')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Home
            </button>
            <button
              onClick={() => navigateTo('/products')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Products
            </button>

            {isAuthenticated && user?.role === 'vendor' && (
              <button
                onClick={() => navigateTo('/vendor/dashboard')}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              >
                Vendor Dashboard
              </button>
            )}

            {isAuthenticated && user?.role === 'admin' && (
              <button
                onClick={() => navigateTo('/admin/dashboard')}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              >
                Admin Dashboard
              </button>
            )}

            {isAuthenticated && user?.role === 'customer' && (
              <>
                <button
                  onClick={() => navigateTo('/customer/dashboard')}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
                >
                  My Account
                </button>
                <button
                  onClick={() => navigateTo('/cart')}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
                >
                  Cart ({totalItems})
                </button>
              </>
            )}

            {!isAuthenticated ? (
              <div className="space-y-2 pt-2 border-t">
                <button
                  onClick={() => navigateTo('/login')}
                  className="block w-full px-4 py-2 text-gray-700 border border-gray-300 rounded hover:border-[#C9A84C]"
                >
                  Login
                </button>
                <button
                  onClick={() => navigateTo('/register')}
                  className="block w-full px-4 py-2 bg-[#C9A84C] text-white rounded hover:bg-[#B89A3C]"
                >
                  Register
                </button>
              </div>
            ) : (
              <div className="pt-2 border-t">
                <div className="px-4 py-2 text-gray-700 text-sm mb-2">
                  {user?.name}
                </div>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
