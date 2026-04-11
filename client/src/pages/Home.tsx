import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { getProducts } from '../services/api';
import { Product } from '../mock/products';
import ProductCard from '../components/common/ProductCard';
import { Spinner } from '../components/common/Spinner';
import { Laptop, Smartphone, Headphones, HardDrive, Watch, Tablet, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const categories = [
  { name: 'Laptops', icon: Laptop },
  { name: 'Mobile Phones', icon: Smartphone },
  { name: 'Headphones', icon: Headphones },
  { name: 'Storage Devices', icon: HardDrive },
  { name: 'Smartwatches', icon: Watch },
  { name: 'Tablets', icon: Tablet },
];

export default function Home() {
  const [, setLocation] = useLocation();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    loadProducts();
    loadFavorites();
  }, []);

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      const response = await getProducts();
      if (response.data.success) {
        setProducts(response.data.data.slice(0, 6)); // Show first 6 products
      }
    } catch (error) {
      console.error('Failed to load products:', error);
      toast.error('Failed to load products');
    } finally {
      setIsLoading(false);
    }
  };

  const loadFavorites = () => {
    const storedFavorites = localStorage.getItem('favorites') || '[]';
    setFavorites(JSON.parse(storedFavorites));
  };

  const handleFavoriteToggle = (productId: string) => {
    const newFavorites = favorites.includes(productId)
      ? favorites.filter((id) => id !== productId)
      : [...favorites, productId];
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
    toast.success(
      favorites.includes(productId) ? 'Removed from favorites' : 'Added to favorites'
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-50 to-gray-100 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-gray-900 mb-4 font-serif">
              Welcome to StoreHub
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Discover premium electronics from trusted vendors. Quality products, exceptional prices, and reliable service.
            </p>
            <button
              onClick={() => setLocation('/products')}
              className="inline-flex items-center gap-2 bg-[#C9A84C] text-white px-8 py-3 rounded font-semibold hover:bg-[#B89A3C] transition"
            >
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 font-serif">Browse Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.name}
                  onClick={() => setLocation(`/products?category=${encodeURIComponent(category.name)}`)}
                  className="flex flex-col items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-[#C9A84C] hover:bg-gray-50 transition"
                >
                  <Icon className="w-8 h-8 text-[#C9A84C]" />
                  <span className="text-sm font-medium text-gray-900 text-center">{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-gray-900 font-serif">Featured Products</h2>
            <button
              onClick={() => setLocation('/products')}
              className="text-[#C9A84C] hover:text-[#B89A3C] font-semibold flex items-center gap-2 transition"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Spinner size="lg" />
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No products available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFavorite={favorites.includes(product.id)}
                  onFavoriteToggle={handleFavoriteToggle}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center font-serif">Why Choose StoreHub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#C9A84C] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">✓</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Trusted Vendors</h3>
              <p className="text-gray-600">
                All vendors are verified and approved to ensure quality products and reliable service.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#C9A84C] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">✓</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Best Prices</h3>
              <p className="text-gray-600">
                Competitive pricing from multiple vendors means you always get the best deal.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#C9A84C] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">✓</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Quick order processing and reliable shipping to get your products on time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
