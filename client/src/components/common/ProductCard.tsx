import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { Product } from '../../mock/products';
import { formatCurrency } from '../../utils/formatCurrency';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  isFavorite?: boolean;
  onFavoriteToggle?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, isFavorite = false, onFavoriteToggle }) => {
  const [, setLocation] = useLocation();
  const { isAuthenticated, user } = useAuth();
  const { addToCart } = useCart();
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const handleViewProduct = () => {
    setLocation(`/products/${product.id}`);
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      setLocation('/login');
      return;
    }

    if (user?.role !== 'customer') {
      toast.error('Only customers can add items to cart');
      return;
    }

    setIsAddingToCart(true);
    try {
      addToCart(product, 1);
      toast.success(`${product.title} added to cart`);
    } catch (error) {
      toast.error('Failed to add to cart');
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleFavoriteToggle = () => {
    if (!isAuthenticated) {
      toast.error('Please login to add favorites');
      setLocation('/login');
      return;
    }

    if (user?.role !== 'customer') {
      toast.error('Only customers can add favorites');
      return;
    }

    onFavoriteToggle?.(product.id);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image Container */}
      <div className="relative bg-gray-100 aspect-square overflow-hidden group cursor-pointer" onClick={handleViewProduct}>
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Stock Status Badge */}
        {product.availableUnits === 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-semibold">Out of Stock</span>
          </div>
        )}

        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleViewProduct();
            }}
            className="bg-white text-gray-900 p-3 rounded-full hover:bg-[#C9A84C] hover:text-white transition"
            title="View Product"
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>

        {/* Viewer Count Badge */}
        <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs text-gray-700 flex items-center gap-1">
          <Eye className="w-3 h-3" />
          {product.viewerCount}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Vendor Name */}
        <p className="text-xs text-gray-500 mb-1">{product.vendorName}</p>

        {/* Title */}
        <h3
          className="font-semibold text-gray-900 text-sm line-clamp-2 mb-2 cursor-pointer hover:text-[#C9A84C] transition"
          onClick={handleViewProduct}
        >
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={`text-xs ${
                  i < Math.floor(product.averageRating) ? 'text-yellow-400' : 'text-gray-300'
                }`}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-600">({product.reviews.length})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-gray-900">{formatCurrency(product.price)}</span>
        </div>

        {/* Stock Status */}
        <p className="text-xs text-gray-600 mb-3">
          {product.availableUnits > 0 ? (
            <span className="text-green-600">
              {product.availableUnits} in stock
            </span>
          ) : (
            <span className="text-red-600">Out of stock</span>
          )}
        </p>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            disabled={product.availableUnits === 0 || isAddingToCart}
            className="flex-1 bg-[#C9A84C] text-white py-2 rounded font-medium text-sm hover:bg-[#B89A3C] disabled:bg-gray-400 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
          <button
            onClick={handleFavoriteToggle}
            className={`p-2 rounded border transition ${
              isFavorite
                ? 'bg-red-50 border-red-300 text-red-600'
                : 'border-gray-300 text-gray-600 hover:border-[#C9A84C]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
