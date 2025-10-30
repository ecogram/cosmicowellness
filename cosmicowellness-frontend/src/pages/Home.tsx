import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Sparkles, Shield, Truck } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import { getTrendingProducts, getFeaturedProducts } from '../utils/recommendations';

const Home: React.FC = () => {
  const { products, loading } = useProducts();

  const trendingProducts = getTrendingProducts(products, 4);
  const featuredProducts = getFeaturedProducts(products, 8);

  if (loading) return <Loading fullScreen />;

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-500 to-primary-700 rounded-3xl overflow-hidden">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Discover Your Natural Beauty
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Premium cosmetic products for radiant, healthy skin. Shop the latest in skincare, makeup, and wellness.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center bg-white text-primary-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Shop Now
            </Link>
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800"
            alt="Beauty products"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center p-6">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
          <p className="text-gray-600">
            Only the finest ingredients for your skin
          </p>
        </div>
        <div className="text-center p-6">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Dermatologist Tested</h3>
          <p className="text-gray-600">
            Safe and effective for all skin types
          </p>
        </div>
        <div className="text-center p-6">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Truck className="w-8 h-8 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
          <p className="text-gray-600">
            On orders over $50
          </p>
        </div>
      </section>

      {/* Trending Products */}
      {trendingProducts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Trending Now</h2>
            <Link
              to="/products"
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Category Showcase */}
      <section>
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {['Skincare', 'Makeup', 'Haircare', 'Fragrance'].map((category) => (
            <Link
              key={category}
              to={`/products?category=${category}`}
              className="group relative aspect-square rounded-2xl overflow-hidden"
            >
              <img
                src={`https://source.unsplash.com/400x400/?${category.toLowerCase()},cosmetics`}
                alt={category}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <h3 className="text-white text-2xl font-bold p-6">{category}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="bg-gray-100 -mx-4 px-4 py-12 rounded-3xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
            <Link
              to="/products"
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="bg-primary-600 rounded-3xl p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          Subscribe to Our Newsletter
        </h2>
        <p className="text-primary-100 mb-8 max-w-xl mx-auto">
          Get the latest updates on new products and exclusive offers
        </p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
          />
          <button
            type="submit"
            className="bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
};

export default Home;
