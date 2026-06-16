import { X } from "lucide-react";
import { ProductCard, Product } from "./ProductCard";
import { Button } from "./ui/button";

interface ProductGridProps {
  products: Product[];
  allProducts: Product[];
  onAddToCart: (product: Product) => void;
  selectedCategory: string | null;
  showDealsOnly: boolean;
  onSelectCategory: (category: string | null) => void;
  onClearDeals: () => void;
  showAIBadges?: boolean;
}

export function ProductGrid({
  products,
  allProducts,
  onAddToCart,
  selectedCategory,
  showDealsOnly,
  onSelectCategory,
  onClearDeals,
  showAIBadges = true,
}: ProductGridProps) {
  const categories = Array.from(new Set(allProducts.map((p) => p.category))).sort();
  const hasFilter = selectedCategory !== null || showDealsOnly;

  return (
    <section id="products" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">
            {showDealsOnly ? "Deals & Sale Items" : selectedCategory ? selectedCategory : "Featured Products"}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {showDealsOnly
              ? "Shop our best discounts and limited-time offers"
              : selectedCategory
              ? `Browsing ${selectedCategory} — ${products.length} product${products.length !== 1 ? "s" : ""} found`
              : "Discover our hand-picked selection of the latest and greatest tech products"}
          </p>
        </div>

        {/* Category filter pills */}
        <div id="categories" className="flex flex-wrap gap-2 justify-center mb-8">
          <button
            onClick={() => onSelectCategory(null)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              selectedCategory === null && !showDealsOnly
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background text-foreground border-border hover:bg-accent"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-foreground border-border hover:bg-accent"
              }`}
            >
              {cat}
            </button>
          ))}
          {showDealsOnly && (
            <button
              onClick={onClearDeals}
              className="px-4 py-1.5 rounded-full text-sm font-medium border bg-destructive/10 text-destructive border-destructive/30 hover:bg-destructive/20 transition-colors flex items-center gap-1"
            >
              Deals only <X className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Active filter banner */}
        {hasFilter && (
          <div className="flex items-center justify-between mb-6 px-2">
            <span className="text-sm text-muted-foreground">
              Showing {products.length} of {allProducts.length} products
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => { onSelectCategory(null); onClearDeals(); }}
              className="text-sm"
            >
              Clear all filters <X className="h-3 w-3 ml-1" />
            </Button>
          </div>
        )}

        {products.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg">No products match your filters.</p>
            <Button variant="outline" className="mt-4" onClick={() => { onSelectCategory(null); onClearDeals(); }}>
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                showAIBadge={showAIBadges}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
