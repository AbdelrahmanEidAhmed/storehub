import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { getProductById, submitReview } from '../services/api';
import { Product, Review } from '../mock/products';
import { Spinner } from '../components/common/Spinner';
import { formatCurrency } from '../utils/formatCurrency';
import { validateRating, validateReviewComment } from '../utils/validators';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import { toast } from 'sonner';

export default function ProductDetail() {
  const [location, setLocation] = useLocation();
  const { isAuthenticated, user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  // Extract product ID from URL
  const productId = location.split('/').pop();

  useEffect(() => {
    if (productId) {
      loadProduct();
      loadFavoriteStatus();
    }
  }, [productId]);

  const loadProduct = async () => {
    try {
      setIsLoading(true);
      const response = await getProductById(productId!);
      if (response.data.success && response.data.data) {
        setProduct(response.data.data);
      } else {
        toast.error('Product not found');
        setLocation('/products');
      }
    } catch (error) {
      console.error('Failed to load product:', error);
      toast.error('Failed to load product');
    } finally {
      setIsLoading(false);
    }
  };

  const loadFavoriteStatus = () => {
    const favorites = localStorage.getItem('favorites') || '[]';
    const favoriteIds = JSON.parse(favorites);
    setIsFavorite(favoriteIds.includes(productId));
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

    if (product && quantity > product.availableUnits) {
      toast.error('Not enough items in stock');
      return;
    }

    if (product) {
      addToCart(product, quantity);
      toast.success(`${product.title} added to cart`);
      setQuantity(1);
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

    const favorites = localStorage.getItem('favorites') || '[]';
    const favoriteIds = JSON.parse(favorites);
    const newFavorites = isFavorite
      ? favoriteIds.filter((id: string) => id !== productId)
      : [...favoriteIds, productId];
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please login to submit a review');
      return;
    }

    const ratingValidation = validateRating(reviewRating);
    if (!ratingValidation.valid) {
      toast.error(ratingValidation.errors[0]);
      return;
    }

    const commentValidation = validateReviewComment(reviewComment);
    if (!commentValidation.valid) {
      toast.error(commentValidation.errors[0]);
      return;
    }

    setIsSubmittingReview(true);
    try {
      const response = await submitReview(productId!, {
        userId: user?.id,
        username: user?.name,
        rating: reviewRating,
        comment: reviewComment,
      });

      if (response.data.success) {
        toast.success('Review submitted successfully');
        setReviewRating(5);
        setReviewComment('');
        // Reload product to show new review
        loadProduct();
      } else {
        toast.error(response.data.message || 'Failed to submit review');
      }
    } catch (error) {
      console.error('Failed to submit review:', error);
      toast.error('Failed to submit review');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Product not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Image Section */}
          <div>
            <div className="bg-gray-100 rounded-lg overflow-hidden mb-4 aspect-square flex items-center justify-center">
              <img
                src={product.images[selectedImageIndex]}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-16 h-16 rounded border-2 overflow-hidden ${
                      selectedImageIndex === idx ? 'border-[#C9A84C]' : 'border-gray-300'
                    }`}
                  >
                    <img src={img} alt={`${product.title} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info Section */}
          <div>
            {/* Vendor */}
            <p className="text-sm text-gray-500 mb-2">Sold by {product.vendorName}</p>

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-900 mb-4 font-serif">{product.title}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.averageRating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {product.averageRating} ({product.reviews.length} reviews)
              </span>
              <div className="flex items-center gap-1 text-gray-600 text-sm">
                <Eye className="w-4 h-4" />
                {product.viewerCount} views
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <p className="text-4xl font-bold text-gray-900">{formatCurrency(product.price)}</p>
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

            {/* Stock Status */}
            <div className="mb-6">
              {product.availableUnits > 0 ? (
                <p className="text-green-600 font-semibold">
                  ✓ {product.availableUnits} in stock
                </p>
              ) : (
                <p className="text-red-600 font-semibold">Out of stock</p>
              )}
            </div>

            {/* Quantity & Actions */}
            <div className="flex gap-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-12 text-center border-l border-r border-gray-300 py-2"
                  min="1"
                  max={product.availableUnits}
                />
                <button
                  onClick={() => setQuantity(Math.min(product.availableUnits, quantity + 1))}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.availableUnits === 0}
                className="flex-1 bg-[#C9A84C] text-white py-3 rounded-lg font-semibold hover:bg-[#B89A3C] disabled:bg-gray-400 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>

              <button
                onClick={handleFavoriteToggle}
                className={`px-6 py-3 rounded-lg border-2 transition ${
                  isFavorite
                    ? 'bg-red-50 border-red-300 text-red-600'
                    : 'border-gray-300 text-gray-600 hover:border-[#C9A84C]'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="border-t pt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 font-serif">Customer Reviews</h2>

          {/* Review Form */}
          {isAuthenticated && user?.role === 'customer' && (
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Write a Review</h3>
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="text-3xl transition"
                      >
                        <Star
                          className={`w-8 h-8 ${
                            star <= reviewRating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
                  <textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your experience with this product..."
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingReview}
                  className="bg-[#C9A84C] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#B89A3C] disabled:bg-gray-400 disabled:cursor-not-allowed transition"
                >
                  {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>
          )}

          {/* Reviews List */}
          {product.reviews.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-6">
              {product.reviews.map((review: Review) => (
                <div key={review.id} className="border-b pb-6">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-900">{review.username}</p>
                      <div className="flex gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
