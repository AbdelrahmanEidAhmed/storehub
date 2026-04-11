import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { useCart } from '../contexts/CartContext';
import { createOrder } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { formatCurrency } from '../utils/formatCurrency';
import { Trash2, ShoppingCart, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function Cart() {
  const [, setLocation] = useLocation();
  const { items, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart();
  const { user } = useAuth();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setIsCheckingOut(true);
    try {
      // Create orders for each item
      for (const item of items) {
        const orderData = {
          customerId: user?.id,
          customerName: user?.name,
          vendorId: item.product.vendorId,
          vendorName: item.product.vendorName,
          productId: item.product.id,
          productTitle: item.product.title,
          quantity: item.quantity,
          totalPrice: item.product.price * item.quantity,
        };

        const response = await createOrder(orderData);
        if (!response.data.success) {
          throw new Error('Failed to create order');
        }
      }

      toast.success('Order placed successfully!');
      clearCart();
      setLocation('/customer/dashboard');
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Failed to complete checkout');
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => setLocation('/products')}
            className="flex items-center gap-2 text-[#C9A84C] hover:text-[#B89A3C] font-semibold mb-4 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </button>
          <h1 className="text-3xl font-bold text-gray-900 font-serif">Shopping Cart</h1>
        </div>

        {items.length === 0 ? (
          // Empty Cart
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">Your cart is empty</p>
            <p className="text-gray-500 text-sm mb-6">Add some products to get started</p>
            <button
              onClick={() => setLocation('/products')}
              className="inline-block px-6 py-2 bg-[#C9A84C] text-white rounded-lg font-semibold hover:bg-[#B89A3C] transition"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          // Cart Items
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items List */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                {items.map((cartItem) => (
                  <div key={cartItem.product.id} className="flex gap-4 p-6 border-b border-gray-200 last:border-b-0">
                    {/* Product Image */}
                    <div className="w-24 h-24 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                      <img
                        src={cartItem.product.images[0]}
                        alt={cartItem.product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                        {cartItem.product.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{cartItem.product.vendorName}</p>
                      <p className="text-lg font-bold text-gray-900">
                        {formatCurrency(cartItem.product.price)}
                      </p>
                    </div>

                    {/* Quantity & Actions */}
                    <div className="flex flex-col items-end gap-3">
                      <div className="flex items-center border border-gray-300 rounded">
                        <button
                          onClick={() => updateQuantity(cartItem.product.id, cartItem.quantity - 1)}
                          className="px-2 py-1 text-gray-600 hover:text-gray-900"
                        >
                          −
                        </button>
                        <span className="px-3 py-1 border-l border-r border-gray-300">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(cartItem.product.id, cartItem.quantity + 1)}
                          className="px-2 py-1 text-gray-600 hover:text-gray-900"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(cartItem.product.id)}
                        className="text-red-600 hover:text-red-700 transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>

                      <p className="text-sm text-gray-600 text-right">
                        Subtotal: {formatCurrency(cartItem.product.price * cartItem.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatCurrency(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax</span>
                    <span>Calculated at checkout</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg font-semibold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-[#C9A84C]">{formatCurrency(totalPrice)}</span>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-[#C9A84C] text-white py-3 rounded-lg font-semibold hover:bg-[#B89A3C] disabled:bg-gray-400 disabled:cursor-not-allowed transition"
                >
                  {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
                </button>

                <button
                  onClick={() => setLocation('/products')}
                  className="w-full mt-3 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
