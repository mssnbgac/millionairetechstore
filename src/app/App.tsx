import { useMemo, useEffect, useState } from "react";
import { Routes, Route, useNavigate, useLocation, Navigate } from "react-router";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProductGrid } from "./components/ProductGrid";
import { ProductListingPage } from "./components/ProductListingPage";
import { ShoppingCart } from "./components/ShoppingCart";
import { Footer } from "./components/Footer";
import { AboutSection } from "./components/AboutSection";
import { AIRecommendations } from "./components/AIRecommendations";
import { AIInsightsBanner } from "./components/AIInsightsBanner";
import { AIFeatureShowcase } from "./components/AIFeatureShowcase";
import { AuthPage } from "./pages/AuthPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { WishlistPage } from "./pages/WishlistPage";
import { ShippingInfoPage } from "./pages/ShippingInfoPage";
import { ReturnsPage } from "./pages/ReturnsPage";
import { FAQPage } from "./pages/FAQPage";
import { SupportPage } from "./pages/SupportPage";
import { AdminPage } from "./pages/AdminPage";
import { useCart, useWishlist, useAuth } from "./store/useStore";
import { ALL_PRODUCTS } from "./data/products";
import { toast } from "sonner";
import { Toaster } from "./components/ui/sonner";
import {
  getCartBasedRecommendations,
  getTrendingProducts,
  getPersonalizedRecommendations,
} from "./utils/aiRecommendations";

// ── Deals redirect ────────────────────────────────────────────────────────────
function DealsRedirect() {
  return <Navigate to="/shop?deals=1" replace />;
}

// ── Dark mode ─────────────────────────────────────────────────────────────────
function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    try {
      const stored = localStorage.getItem("mts_theme");
      if (stored) return stored === "dark";
    } catch {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("mts_theme", isDark ? "dark" : "light");
    } catch {}
  }, [isDark]);

  return { isDark, toggleDark: () => setIsDark((d) => !d) };
}

// ── Home page ─────────────────────────────────────────────────────────────────
function HomePage({
  cartItems,
  viewedProducts,
  onAddToCart,
  onSetViewedProducts,
}: {
  cartItems: ReturnType<typeof useCart>["cartItems"];
  viewedProducts: ReturnType<typeof useCart>["cartItems"];
  onAddToCart: (p: (typeof ALL_PRODUCTS)[0]) => void;
  onSetViewedProducts: (p: (typeof ALL_PRODUCTS)[0][]) => void;
}) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showDealsOnly, setShowDealsOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    let list = ALL_PRODUCTS;
    if (showDealsOnly) list = list.filter((p) => p.isOnSale);
    if (selectedCategory) list = list.filter((p) => p.category === selectedCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }
    return list;
  }, [showDealsOnly, selectedCategory, searchQuery]);

  const cartRecommendations = useMemo(
    () => getCartBasedRecommendations(cartItems, ALL_PRODUCTS, 4),
    [cartItems]
  );
  const trendingProducts = useMemo(() => getTrendingProducts(ALL_PRODUCTS, 4), []);
  const personalizedRecommendations = useMemo(
    () => getPersonalizedRecommendations({ cartItems, viewedProducts, allProducts: ALL_PRODUCTS }, 6),
    [cartItems, viewedProducts]
  );

  const aiInsight = useMemo(() => {
    if (cartItems.length === 0) return "Discover our trending products curated just for you";
    const categories = new Set(cartItems.map((item) => item.category));
    if (categories.size > 1) return "Based on your diverse interests, we've found some great complementary products";
    const totalValue = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    if (totalValue > 1000) return "You're building an amazing tech collection! Check out these premium accessories";
    return "We've found some products you might love based on your cart";
  }, [cartItems]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main>
      <Hero
        onShopNow={() => { setSelectedCategory(null); setShowDealsOnly(false); scrollTo("products"); }}
        onViewDeals={() => { setShowDealsOnly(true); setSelectedCategory(null); scrollTo("products"); }}
      />

      <AIFeatureShowcase
        onFeatureClick={(feature) => {
          if (feature === "recommendations") {
            if (cartItems.length === 0) { toast("Add items to your cart first!"); scrollTo("products"); }
            else scrollTo("section-recommendations");
          } else if (feature === "trending") {
            scrollTo("section-trending");
          } else if (feature === "personalized") {
            if (cartItems.length === 0 && viewedProducts.length === 0) { toast("Browse or add products first!"); scrollTo("products"); }
            else scrollTo("section-personalized");
          } else if (feature === "compatibility") {
            if (cartItems.length === 0) { toast("Add a product to your cart first!"); scrollTo("products"); }
            else scrollTo("section-recommendations");
          }
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <AIInsightsBanner message={aiInsight} type="recommendation" />
      </div>

      <ProductGrid
        products={filteredProducts}
        allProducts={ALL_PRODUCTS}
        onAddToCart={onAddToCart}
        selectedCategory={selectedCategory}
        showDealsOnly={showDealsOnly}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onClearDeals={() => setShowDealsOnly(false)}
      />

      {cartItems.length > 0 && (
        <AIRecommendations
          id="section-recommendations"
          title="Recommended for You"
          subtitle="Based on items in your cart"
          products={cartRecommendations}
          onAddToCart={onAddToCart}
          icon="sparkles"
        />
      )}

      <AIRecommendations
        id="section-trending"
        title="Trending Now"
        subtitle="Popular products loved by our customers"
        products={trendingProducts}
        onAddToCart={onAddToCart}
        icon="trending"
      />

      {(cartItems.length > 0 || viewedProducts.length > 0) && (
        <AIRecommendations
          id="section-personalized"
          title="Picked Just for You"
          subtitle="Personalized based on your browsing and shopping"
          products={personalizedRecommendations}
          onAddToCart={onAddToCart}
          icon="zap"
        />
      )}

      <div id="about">
        <AboutSection />
      </div>
    </main>
  );
}

// ── Root App ──────────────────────────────────────────────────────────────────
export default function App() {
  const { isDark, toggleDark } = useDarkMode();
  const { cartItems, addToCart, removeFromCart, updateQuantity, clearCart, totalItems } = useCart();
  const { wishlist, toggleWishlist, isWishlisted } = useWishlist();
  const { user, signIn, signOut } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [viewedProducts, setViewedProducts] = useState<typeof ALL_PRODUCTS>([]);
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const handleAddToCart = (product: (typeof ALL_PRODUCTS)[0]) => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
    if (!viewedProducts.find((p) => p.id === product.id)) {
      setViewedProducts((prev) => [...prev, product].slice(-10));
    }
  };

  const handleRemoveFromCart = (productId: string) => {
    removeFromCart(productId);
    toast.success("Item removed from cart");
  };

  const cartRecommendations = useMemo(
    () => getCartBasedRecommendations(cartItems, ALL_PRODUCTS, 4),
    [cartItems]
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        cartItemsCount={totalItems}
        wishlistCount={wishlist.length}
        onCartClick={() => setIsCartOpen(true)}
        user={user}
        onSignOut={signOut}
        isDark={isDark}
        onToggleDark={toggleDark}
      />

      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <HomePage
              cartItems={cartItems}
              viewedProducts={viewedProducts}
              onAddToCart={handleAddToCart}
              onSetViewedProducts={setViewedProducts}
            />
          }
        />

        {/* Shop / Product listing */}
        <Route
          path="/shop"
          element={
            <ProductListingPage
              products={ALL_PRODUCTS}
              onAddToCart={handleAddToCart}
              onToggleWishlist={toggleWishlist}
              isWishlisted={isWishlisted}
            />
          }
        />

        {/* Deals (shop pre-filtered) */}
        <Route
          path="/deals"
          element={<DealsRedirect />}
        />

        {/* Product detail */}
        <Route
          path="/product/:id"
          element={
            <ProductDetailPage
              onAddToCart={handleAddToCart}
              onToggleWishlist={toggleWishlist}
              isWishlisted={isWishlisted}
            />
          }
        />

        {/* Wishlist */}
        <Route
          path="/wishlist"
          element={
            <WishlistPage
              wishlist={wishlist}
              onAddToCart={handleAddToCart}
              onToggleWishlist={toggleWishlist}
            />
          }
        />

        {/* Checkout */}
        <Route
          path="/checkout"
          element={
            cartItems.length === 0 ? (
              // Redirect to home if cart is empty
              <div className="container mx-auto px-4 py-20 text-center space-y-4">
                <h2 className="text-2xl font-bold">Your cart is empty</h2>
                <p className="text-muted-foreground">Add some products before checking out.</p>
                <button
                  onClick={() => navigate("/shop")}
                  className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-6 py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  Browse Shop
                </button>
              </div>
            ) : (
              <CheckoutPage cartItems={cartItems} onClearCart={clearCart} />
            )
          }
        />

        {/* Auth */}
        <Route path="/auth" element={<AuthPage onAuth={signIn} />} />

        {/* Support pages */}
        <Route path="/shipping" element={<ShippingInfoPage />} />
        <Route path="/returns" element={<ReturnsPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/support" element={<SupportPage />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminPage />} />

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="container mx-auto px-4 py-20 text-center space-y-4">
              <h2 className="text-4xl font-bold">404</h2>
              <p className="text-muted-foreground">Page not found.</p>
              <button
                onClick={() => navigate("/")}
                className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-6 py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Go Home
              </button>
            </div>
          }
        />
      </Routes>

      <Footer />

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={handleRemoveFromCart}
        recommendations={cartRecommendations}
        onAddToCart={handleAddToCart}
      />

      <Toaster />
    </div>
  );
}
