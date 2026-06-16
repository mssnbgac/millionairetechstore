import { Heart, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ProductCard, Product } from "../components/ProductCard";
import { ALL_PRODUCTS } from "../data/products";

interface WishlistPageProps {
  wishlist: string[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export function WishlistPage({
  wishlist,
  onAddToCart,
  onToggleWishlist,
}: WishlistPageProps) {
  // Resolve product IDs to full product objects
  const wishlistedProducts = ALL_PRODUCTS.filter((p) =>
    wishlist.includes(p.id)
  );

  // ── Empty state ───────────────────────────────────────────────────────────
  if (wishlistedProducts.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center text-center space-y-5 max-w-sm mx-auto">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
            <Heart className="h-10 w-10 text-muted-foreground" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground text-sm">
              Save items you love by clicking the heart icon on any product.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/shop">
              <ShoppingBag className="h-4 w-4 mr-2" /> Browse Products
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  // ── Wishlist grid ─────────────────────────────────────────────────────────
  return (
    <div className="container mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Heart className="h-6 w-6 text-red-500 fill-red-500" />
        <h1 className="text-2xl font-bold">My Wishlist</h1>
        <Badge variant="secondary" className="text-sm">
          {wishlistedProducts.length}{" "}
          {wishlistedProducts.length === 1 ? "item" : "items"}
        </Badge>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlistedProducts.map((product) => (
          <div key={product.id} className="relative group">
            {/* Remove button overlay */}
            <button
              onClick={() => onToggleWishlist(product.id)}
              className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-background/90 hover:bg-destructive hover:text-destructive-foreground border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-sm"
              aria-label={`Remove ${product.name} from wishlist`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>

            <ProductCard
              product={product}
              onAddToCart={onAddToCart}
              showAIBadge
            />
          </div>
        ))}
      </div>

      {/* Footer actions */}
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t">
        <p className="text-sm text-muted-foreground">
          {wishlistedProducts.length}{" "}
          {wishlistedProducts.length === 1 ? "product" : "products"} saved
        </p>
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link to="/shop">Continue Shopping</Link>
          </Button>
          <Button
            onClick={() => {
              wishlistedProducts.forEach((p) => onAddToCart(p));
            }}
          >
            <ShoppingBag className="h-4 w-4 mr-2" /> Add All to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
