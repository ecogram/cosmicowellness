import { Product, ProductRecommendation } from '../types';

/**
 * Content-based recommendation algorithm
 * Recommends products based on category and price similarity
 */
export const getContentBasedRecommendations = (
  currentProduct: Product,
  allProducts: Product[],
  limit: number = 4
): ProductRecommendation[] => {
  const recommendations: ProductRecommendation[] = [];

  for (const product of allProducts) {
    // Skip the current product and inactive products
    if (product.id === currentProduct.id || !product.active) continue;

    let score = 0;
    let reason = '';

    // Same category gets highest score
    if (product.category === currentProduct.category) {
      score += 50;
      reason = `Similar category: ${product.category}`;
    }

    // Price similarity (within 30% range)
    const priceDiff = Math.abs(product.price - currentProduct.price);
    const priceRatio = priceDiff / currentProduct.price;
    if (priceRatio <= 0.3) {
      score += 30 * (1 - priceRatio);
      if (reason) reason += ', ';
      reason += 'Similar price range';
    }

    // Name similarity (basic keyword matching)
    const currentWords = currentProduct.name.toLowerCase().split(' ');
    const productWords = product.name.toLowerCase().split(' ');
    const commonWords = currentWords.filter((word) => productWords.includes(word));
    if (commonWords.length > 0) {
      score += commonWords.length * 10;
      if (reason) reason += ', ';
      reason += 'Similar product';
    }

    if (score > 0) {
      recommendations.push({ product, score, reason });
    }
  }

  // Sort by score and return top N
  return recommendations
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
};

/**
 * Collaborative filtering recommendation (simplified)
 * Recommends popular products in the same category
 */
export const getPopularInCategory = (
  category: string,
  allProducts: Product[],
  excludeId?: number,
  limit: number = 4
): ProductRecommendation[] => {
  const categoryProducts = allProducts
    .filter(
      (p) => p.category === category && p.active && p.id !== excludeId
    )
    .slice(0, limit);

  return categoryProducts.map((product) => ({
    product,
    score: 80,
    reason: `Popular in ${category}`,
  }));
};

/**
 * Get trending products (newest products)
 */
export const getTrendingProducts = (
  allProducts: Product[],
  limit: number = 6
): Product[] => {
  return allProducts
    .filter((p) => p.active)
    .sort((a, b) => b.id - a.id) // Assuming higher ID means newer
    .slice(0, limit);
};

/**
 * Get featured products (products with good stock)
 */
export const getFeaturedProducts = (
  allProducts: Product[],
  limit: number = 8
): Product[] => {
  return allProducts
    .filter((p) => p.active && p.stockQuantity > 10)
    .sort((a, b) => b.stockQuantity - a.stockQuantity)
    .slice(0, limit);
};

/**
 * Search and filter products
 */
export const filterProducts = (
  products: Product[],
  filters: {
    search?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: 'name' | 'price' | 'newest';
    sortOrder?: 'asc' | 'desc';
  }
): Product[] => {
  let filtered = [...products].filter((p) => p.active);

  // Search filter
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.category.toLowerCase().includes(searchLower)
    );
  }

  // Category filter
  if (filters.category) {
    filtered = filtered.filter((p) => p.category === filters.category);
  }

  // Price range filter
  if (filters.minPrice !== undefined) {
    filtered = filtered.filter((p) => p.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
  }

  // Sorting
  if (filters.sortBy) {
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (filters.sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'newest':
          comparison = b.id - a.id;
          break;
      }
      return filters.sortOrder === 'desc' ? -comparison : comparison;
    });
  }

  return filtered;
};

/**
 * Get unique categories from products
 */
export const getCategories = (products: Product[]): string[] => {
  const categories = new Set(products.map((p) => p.category));
  return Array.from(categories).sort();
};

/**
 * Format price with currency
 */
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

/**
 * Calculate discount percentage
 */
export const calculateDiscount = (
  originalPrice: number,
  currentPrice: number
): number => {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};
