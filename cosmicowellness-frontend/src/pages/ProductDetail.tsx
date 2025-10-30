import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star, Minus, Plus, ChevronLeft } from 'lucide-react';
import { useProduct, useProducts } from '../hooks/useProducts';
import { useCartStore } from '../context/cartStore';
import { useWishlistStore } from '../context/wishlistStore';
import Loading from '../components/Loading';
import ProductCard from '../components/ProductCard';
import { formatPrice, getContentBasedRecommendations } from '../utils/recommendations';
import clsx from 'clsx';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { product, loading } = useProduct(Number(id));
  const { products } = useProducts();
  const { addItem } = useCartStore();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const inWishlist = product ? isInWishlist(product.id) : false;

  const recommendations = useMemo(() => {
    if (!product) return [];
    return getContentBasedRecommendations(product, products, 4);
  }, [product, products]);

  if (loading) return <Loading fullScreen />;
  if (!product) return <div className="text-center py-12">Product not found</div>;

  const handleAddToCart = () => {
    addItem(String(product.id), quantity);
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const incrementQuantity = () => {
    if (quantity < product.stockQuantity) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // Mock images - in real app, product would have multiple images
  const images = [product.imageUrl, product.imageUrl, product.imageUrl];

  return (
    <div className="space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600">
        <Link to="/" className="hover:text-primary-600">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-primary-600">Products</Link>
        <span>/</span>
        <Link to={`/products?category=${product.category}`} className="hover:text-primary-600">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
            <img
              src={images[selectedImage] || 'https://via.placeholder.com/600'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnail Images */}
          <div className="grid grid-cols-3 gap-4">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={clsx(
                  'aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 transition',
                  selectedImage === index
                    ? 'border-primary-600'
                    : 'border-transparent hover:border-gray-300'
                )}
              >
                <img
                  src={image || 'https://via.placeholder.com/200'}
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Category Badge */}
          <span className="inline-block text-sm font-semibold text-primary-600 uppercase tracking-wide">
            {product.category}
          </span>

          {/* Product Name */}
          <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center space-x-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <span className="text-gray-600">(4.5) • 128 reviews</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline space-x-4">
            <span className="text-4xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>

          {/* Stock Status */}
          <div>
            {product.stockQuantity > 0 ? (
              <p className="text-green-600 font-semibold">
                In Stock ({product.stockQuantity} available)
              </p>
            ) : (
              <p className="text-red-600 font-semibold">Out of Stock</p>
            )}
          </div>

          {/* Quantity Selector */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Quantity</label>
            <div className="flex items-center space-x-4">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={decrementQuantity}
                  className="p-3 hover:bg-gray-100 transition"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="px-6 py-3 font-semibold">{quantity}</span>
                <button
                  onClick={incrementQuantity}
                  className="p-3 hover:bg-gray-100 transition"
                  disabled={quantity >= product.stockQuantity}
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button
              onClick={handleAddToCart}
              disabled={product.stockQuantity === 0}
              className={clsx(
                'flex-1 flex items-center justify-center space-x-2 px-8 py-4 rounded-full font-semibold transition',
                product.stockQuantity === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-primary-600 text-white hover:bg-primary-700'
              )}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Add to Cart</span>
            </button>

            <button
              onClick={handleWishlistToggle}
              className={clsx(
                'p-4 rounded-full border-2 transition',
                inWishlist
                  ? 'border-primary-600 bg-primary-50 text-primary-600'
                  : 'border-gray-300 hover:border-primary-600'
              )}
            >
              <Heart className={clsx('w-6 h-6', inWishlist && 'fill-current')} />
            </button>
          </div>

          {/* Product Features */}
          <div className="border-t pt-6 space-y-4">
            <h3 className="font-semibold text-lg">Key Benefits</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                Dermatologist tested and approved
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                Suitable for all skin types
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                Cruelty-free and vegan
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                Made with natural ingredients
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Recommended for You
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendations.map(({ product: recProduct, reason }) => (
              <div key={recProduct.id} className="relative">
                <ProductCard product={recProduct} />
                <p className="text-xs text-gray-500 mt-2 px-2">{reason}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Back to Products */}
      <div className="text-center">
        <Link
          to="/products"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Products
        </Link>
      </div>
    </div>
  );
};

export default ProductDetail;
