import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '../context/wishlistStore';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';

const Wishlist: React.FC = () => {
  const { items: wishlistItems } = useWishlistStore();
  const { products, loading } = useProducts();

  const wishlistProducts = useMemo(() => {
    return products.filter((product) =>
      wishlistItems.some((item) => item.productId === product.id)
    );
  }, [products, wishlistItems]);

  if (loading) return <Loading fullScreen />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
        <p className="text-gray-600">{wishlistProducts.length} items</p>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-6">
            Save your favorite products to your wishlist
          </p>
          <Link
            to="/products"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-full hover:bg-primary-700"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
