import { Product } from "../components/ProductCard";

/**
 * AI-powered recommendation engine
 * Simulates intelligent product suggestions based on various factors
 */

export interface RecommendationContext {
  cartItems?: Product[];
  viewedProducts?: Product[];
  currentProduct?: Product;
  allProducts: Product[];
}

/**
 * Calculate similarity score between two products
 */
function calculateSimilarity(product1: Product, product2: Product): number {
  let score = 0;
  
  // Same category gets high score
  if (product1.category === product2.category) {
    score += 40;
  }
  
  // Similar price range (within 20%)
  const priceDiff = Math.abs(product1.price - product2.price) / Math.max(product1.price, product2.price);
  if (priceDiff < 0.2) {
    score += 30;
  } else if (priceDiff < 0.5) {
    score += 15;
  }
  
  // Similar rating
  const ratingDiff = Math.abs(product1.rating - product2.rating);
  if (ratingDiff < 0.3) {
    score += 15;
  }
  
  // Both on sale
  if (product1.isOnSale && product2.isOnSale) {
    score += 10;
  }
  
  // Add some randomness for diversity
  score += Math.random() * 5;
  
  return score;
}

/**
 * Get complementary products (products that go well together)
 */
function getComplementaryProducts(product: Product, allProducts: Product[]): Product[] {
  const complementaryRules: Record<string, string[]> = {
    "Smartphones": ["Audio", "Wearables", "Tablets"],
    "Laptops": ["Audio", "Cameras", "Tablets"],
    "Audio": ["Smartphones", "Laptops", "Tablets"],
    "Cameras": ["Laptops", "Tablets"],
    "Wearables": ["Smartphones", "Audio"],
    "Tablets": ["Audio", "Wearables"]
  };
  
  const complementaryCategories = complementaryRules[product.category] || [];
  
  return allProducts.filter(p => 
    p.id !== product.id && 
    complementaryCategories.includes(p.category)
  );
}

/**
 * Get similar products based on AI analysis
 */
export function getSimilarProducts(product: Product, allProducts: Product[], limit = 4): Product[] {
  const productsWithScores = allProducts
    .filter(p => p.id !== product.id)
    .map(p => ({
      product: p,
      score: calculateSimilarity(product, p)
    }))
    .sort((a, b) => b.score - a.score);
  
  return productsWithScores.slice(0, limit).map(item => item.product);
}

/**
 * Get personalized recommendations based on cart items
 */
export function getCartBasedRecommendations(
  cartItems: Product[], 
  allProducts: Product[], 
  limit = 4
): Product[] {
  if (cartItems.length === 0) {
    // Return trending/high-rated products if cart is empty
    return getTrendingProducts(allProducts, limit);
  }
  
  const cartProductIds = new Set(cartItems.map(item => item.id));
  const recommendationScores = new Map<string, number>();
  
  // For each cart item, find complementary and similar products
  cartItems.forEach(cartItem => {
    const complementary = getComplementaryProducts(cartItem, allProducts);
    const similar = getSimilarProducts(cartItem, allProducts, 6);
    
    // Score complementary products higher
    complementary.forEach(p => {
      if (!cartProductIds.has(p.id)) {
        const currentScore = recommendationScores.get(p.id) || 0;
        recommendationScores.set(p.id, currentScore + 50);
      }
    });
    
    // Score similar products
    similar.forEach((p, index) => {
      if (!cartProductIds.has(p.id)) {
        const currentScore = recommendationScores.get(p.id) || 0;
        // Earlier items get higher score
        recommendationScores.set(p.id, currentScore + (30 - index * 3));
      }
    });
  });
  
  // Sort by score and return top recommendations
  const recommendations = Array.from(recommendationScores.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([productId]) => allProducts.find(p => p.id === productId)!)
    .filter(Boolean);
  
  return recommendations;
}

/**
 * Get trending products based on AI analysis
 */
export function getTrendingProducts(allProducts: Product[], limit = 4): Product[] {
  return allProducts
    .map(p => ({
      product: p,
      trendScore: (p.rating * 20) + (Math.log(p.reviewCount) * 10) + (p.isOnSale ? 15 : 0) + (Math.random() * 10)
    }))
    .sort((a, b) => b.trendScore - a.trendScore)
    .slice(0, limit)
    .map(item => item.product);
}

/**
 * Get "frequently bought together" suggestions
 */
export function getFrequentlyBoughtTogether(
  product: Product, 
  allProducts: Product[], 
  limit = 3
): Product[] {
  // Combine complementary and similar products with different weights
  const complementary = getComplementaryProducts(product, allProducts);
  const similar = getSimilarProducts(product, allProducts, 4);
  
  const combined = [
    ...complementary.map(p => ({ product: p, score: 60 + Math.random() * 20 })),
    ...similar.map((p, i) => ({ product: p, score: 40 - i * 5 + Math.random() * 10 }))
  ];
  
  // Deduplicate and sort
  const uniqueProducts = new Map<string, { product: Product; score: number }>();
  combined.forEach(item => {
    if (!uniqueProducts.has(item.product.id)) {
      uniqueProducts.set(item.product.id, item);
    }
  });
  
  return Array.from(uniqueProducts.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.product);
}

/**
 * Get personalized "for you" recommendations
 * Based on multiple signals: cart, viewed products, ratings, etc.
 */
export function getPersonalizedRecommendations(
  context: RecommendationContext,
  limit = 6
): Product[] {
  const { cartItems = [], viewedProducts = [], allProducts } = context;
  
  // Combine signals from cart and viewed products
  const allInteractedProducts = [...cartItems, ...viewedProducts];
  
  if (allInteractedProducts.length === 0) {
    return getTrendingProducts(allProducts, limit);
  }
  
  // Build recommendation scores
  const scores = new Map<string, number>();
  const interactedIds = new Set([
    ...cartItems.map(p => p.id),
    ...viewedProducts.map(p => p.id)
  ]);
  
  allInteractedProducts.forEach((product, index) => {
    const weight = cartItems.includes(product) ? 2 : 1; // Cart items weighted more
    const recency = 1 / (index + 1); // More recent interactions weighted more
    
    const similar = getSimilarProducts(product, allProducts, 5);
    const complementary = getComplementaryProducts(product, allProducts);
    
    similar.forEach((p, i) => {
      if (!interactedIds.has(p.id)) {
        const current = scores.get(p.id) || 0;
        scores.set(p.id, current + (40 - i * 5) * weight * recency);
      }
    });
    
    complementary.forEach(p => {
      if (!interactedIds.has(p.id)) {
        const current = scores.get(p.id) || 0;
        scores.set(p.id, current + 30 * weight * recency);
      }
    });
  });
  
  // Boost high-rated and on-sale products
  allProducts.forEach(p => {
    if (!interactedIds.has(p.id) && scores.has(p.id)) {
      const current = scores.get(p.id)!;
      const ratingBoost = (p.rating - 4.5) * 10;
      const saleBoost = p.isOnSale ? 15 : 0;
      scores.set(p.id, current + ratingBoost + saleBoost);
    }
  });
  
  return Array.from(scores.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id]) => allProducts.find(p => p.id === id)!)
    .filter(Boolean);
}
