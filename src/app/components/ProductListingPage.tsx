import { useState, useMemo, useEffect, useCallback } from "react";
import { useSearchParams, useNavigate } from "react-router";
import {
  SlidersHorizontal, X, ChevronDown, Star, LayoutGrid, List,
  ChevronLeft, ChevronRight,
} from "lucide-react";
import { ProductCard } from "./ProductCard";
import { ProductDetail } from "../data/products";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Slider } from "./ui/slider";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { Input } from "./ui/input";
import { ProductGridSkeleton } from "./ProductSkeleton";

interface ProductListingPageProps {
  products: ProductDetail[];
  onAddToCart: (product: ProductDetail) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

type SortOption = "popular" | "newest" | "price-asc" | "price-desc" | "rating";
type ViewMode = "grid" | "list";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "popular", label: "Most Popular" },
  { value: "newest", label: "Newest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

const PAGE_SIZE = 6;

// ── Star rating filter ────────────────────────────────────────────────────────
function StarRatingFilter({ value, onChange }: { value: number[]; onChange: (v: number[]) => void }) {
  return (
    <div className="flex flex-col gap-2">
      {[4, 3, 2, 1].map((r) => (
        <div key={r} className="flex items-center gap-2">
          <Checkbox
            id={`rating-${r}`}
            checked={value.includes(r)}
            onCheckedChange={(c) =>
              onChange(c ? [...value, r] : value.filter((v) => v !== r))
            }
          />
          <Label htmlFor={`rating-${r}`} className="flex items-center gap-1 cursor-pointer">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-3 w-3 ${i < r ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
            ))}
            <span className="text-sm text-muted-foreground ml-1">& up</span>
          </Label>
        </div>
      ))}
    </div>
  );
}

// ── Collapsible filter section ────────────────────────────────────────────────
function FilterSection({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between w-full py-2 text-sm font-semibold hover:text-primary transition-colors"
      >
        {title}
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="mt-2 mb-4">{children}</div>}
      <Separator />
    </div>
  );
}

// ── List view product row ─────────────────────────────────────────────────────
function ProductListRow({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}: {
  product: ProductDetail;
  onAddToCart: (p: ProductDetail) => void;
  onToggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
}) {
  const navigate = useNavigate();
  const discountPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="flex gap-4 p-4 border rounded-xl bg-card hover:shadow-md transition-shadow">
      <div
        className="w-28 h-28 sm:w-36 sm:h-36 rounded-lg overflow-hidden flex-shrink-0 bg-muted cursor-pointer"
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">{product.category} · {product.brand}</p>
              <h3
                className="font-semibold text-base leading-tight cursor-pointer hover:text-primary transition-colors"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                {product.name}
              </h3>
            </div>
            {product.isOnSale && (
              <Badge variant="destructive" className="flex-shrink-0">-{discountPct}%</Badge>
            )}
          </div>
          <div className="flex items-center gap-1 mt-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-3 w-3 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
            ))}
            <span className="text-xs text-muted-foreground ml-1">({product.reviewCount.toLocaleString()})</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2 hidden sm:block">{product.description}</p>
        </div>
        <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">${product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">${product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted(product.id) ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Star className={`h-4 w-4 ${isWishlisted(product.id) ? "fill-yellow-400 text-yellow-400" : ""}`} />
            </Button>
            <Button size="sm" onClick={() => onAddToCart(product)}>
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export function ProductListingPage({
  products,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}: ProductListingPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [loading, setLoading] = useState(true);

  // Simulate initial load
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const maxPrice = Math.max(...products.map((p) => p.price));

  // ── URL-synced filter state ─────────────────────────────────────────────
  const selectedCategories = useMemo(
    () => searchParams.getAll("cat"),
    [searchParams]
  );
  const selectedBrands = useMemo(
    () => searchParams.getAll("brand"),
    [searchParams]
  );
  const selectedRatings = useMemo(
    () => searchParams.getAll("rating").map(Number),
    [searchParams]
  );
  const priceMin = Number(searchParams.get("pmin") ?? 0);
  const priceMax = Number(searchParams.get("pmax") ?? maxPrice);
  const dealsOnly = searchParams.get("deals") === "1";
  const searchQuery = searchParams.get("q") ?? "";
  const sortBy = (searchParams.get("sort") as SortOption) ?? "popular";
  const page = Number(searchParams.get("page") ?? 1);

  const updateParam = useCallback(
    (updates: Record<string, string | string[] | null>) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, val] of Object.entries(updates)) {
          next.delete(key);
          if (val === null) continue;
          if (Array.isArray(val)) val.forEach((v) => next.append(key, v));
          else next.set(key, val);
        }
        // Reset page on filter change
        if (!("page" in updates)) next.set("page", "1");
        return next;
      });
    },
    [setSearchParams]
  );

  const toggleCategory = (cat: string) =>
    updateParam({
      cat: selectedCategories.includes(cat)
        ? selectedCategories.filter((c) => c !== cat)
        : [...selectedCategories, cat],
    });

  const toggleBrand = (brand: string) =>
    updateParam({
      brand: selectedBrands.includes(brand)
        ? selectedBrands.filter((b) => b !== brand)
        : [...selectedBrands, brand],
    });

  const clearAllFilters = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams();
      const q = prev.get("q");
      if (q) next.set("q", q);
      return next;
    });
  };

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))).sort(),
    [products]
  );
  const brands = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand))).sort(),
    [products]
  );

  const activeFilterCount =
    selectedCategories.length +
    selectedBrands.length +
    selectedRatings.length +
    (dealsOnly ? 1 : 0) +
    (priceMin > 0 || priceMax < maxPrice ? 1 : 0);

  // ── Filter + sort ───────────────────────────────────────────────────────
  const filteredAndSorted = useMemo(() => {
    let list = products.filter((p) => {
      if (selectedCategories.length && !selectedCategories.includes(p.category)) return false;
      if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false;
      if (p.price < priceMin || p.price > priceMax) return false;
      if (selectedRatings.length && !selectedRatings.some((r) => p.rating >= r)) return false;
      if (dealsOnly && !p.isOnSale) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        if (!p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q))
          return false;
      }
      return true;
    });

    switch (sortBy) {
      case "price-asc": list = [...list].sort((a, b) => a.price - b.price); break;
      case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
      case "rating": list = [...list].sort((a, b) => b.rating - a.rating); break;
      case "newest": list = [...list].sort((a, b) => Number(b.id) - Number(a.id)); break;
      default: list = [...list].sort((a, b) => b.reviewCount - a.reviewCount); break;
    }
    return list;
  }, [products, selectedCategories, selectedBrands, priceMin, priceMax, selectedRatings, dealsOnly, sortBy, searchQuery]);

  // ── Pagination ──────────────────────────────────────────────────────────
  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filteredAndSorted.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const goToPage = (p: number) => updateParam({ page: String(p) });

  // ── Sidebar content ─────────────────────────────────────────────────────
  const SidebarContent = () => (
    <div className="space-y-1">
      {/* Search */}
      <div className="relative mb-4">
        <Input
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => updateParam({ q: e.target.value || null })}
        />
      </div>

      {/* Deals toggle */}
      <div className="flex items-center gap-2 py-3">
        <Checkbox
          id="deals-only"
          checked={dealsOnly}
          onCheckedChange={(c) => updateParam({ deals: c ? "1" : null })}
        />
        <Label htmlFor="deals-only" className="cursor-pointer font-medium text-sm">
          On Sale Only
        </Label>
      </div>
      <Separator />

      <FilterSection title="Category">
        <div className="flex flex-col gap-2">
          {categories.map((cat) => (
            <div key={cat} className="flex items-center gap-2">
              <Checkbox
                id={`cat-${cat}`}
                checked={selectedCategories.includes(cat)}
                onCheckedChange={() => toggleCategory(cat)}
              />
              <Label htmlFor={`cat-${cat}`} className="cursor-pointer text-sm">{cat}</Label>
            </div>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="px-1">
          <Slider
            min={0}
            max={maxPrice}
            step={50}
            value={[priceMin, priceMax]}
            onValueChange={([min, max]) =>
              updateParam({ pmin: min > 0 ? String(min) : null, pmax: max < maxPrice ? String(max) : null })
            }
            className="mb-3"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>${priceMin}</span>
            <span>${priceMax}</span>
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Customer Rating">
        <StarRatingFilter
          value={selectedRatings}
          onChange={(v) => updateParam({ rating: v.map(String) })}
        />
      </FilterSection>

      <FilterSection title="Brand">
        <div className="flex flex-col gap-2">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center gap-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => toggleBrand(brand)}
              />
              <Label htmlFor={`brand-${brand}`} className="cursor-pointer text-sm">{brand}</Label>
            </div>
          ))}
        </div>
      </FilterSection>

      {activeFilterCount > 0 && (
        <Button variant="outline" size="sm" className="w-full mt-2" onClick={clearAllFilters}>
          <X className="h-3 w-3 mr-1" /> Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <section className="py-10">
      <div className="container mx-auto px-4">
        {/* Page header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-1">
            {dealsOnly ? "Deals & Sale Items" : searchQuery ? `Results for "${searchQuery}"` : "All Products"}
          </h2>
          <p className="text-muted-foreground">
            {filteredAndSorted.length} product{filteredAndSorted.length !== 1 ? "s" : ""} found
          </p>
        </div>

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <div className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 bg-card border rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-base flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                </span>
                {activeFilterCount > 0 && <Badge variant="secondary">{activeFilterCount}</Badge>}
              </div>
              <SidebarContent />
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              {/* Mobile filter toggle */}
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden flex items-center gap-2"
                onClick={() => setSidebarOpen((o) => !o)}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {activeFilterCount > 0 && <Badge variant="secondary" className="ml-1">{activeFilterCount}</Badge>}
              </Button>

              {/* Sort */}
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-sm text-muted-foreground hidden sm:inline">Sort:</span>
                <Select value={sortBy} onValueChange={(v) => updateParam({ sort: v })}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SORT_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* View toggle */}
              <div className="flex border rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 transition-colors ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 transition-colors ${viewMode === "list" ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Active filter chips */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {selectedCategories.map((cat) => (
                  <Badge key={cat} variant="secondary" className="flex items-center gap-1 cursor-pointer" onClick={() => toggleCategory(cat)}>
                    {cat} <X className="h-3 w-3" />
                  </Badge>
                ))}
                {selectedBrands.map((brand) => (
                  <Badge key={brand} variant="secondary" className="flex items-center gap-1 cursor-pointer" onClick={() => toggleBrand(brand)}>
                    {brand} <X className="h-3 w-3" />
                  </Badge>
                ))}
                {selectedRatings.map((r) => (
                  <Badge key={r} variant="secondary" className="flex items-center gap-1 cursor-pointer"
                    onClick={() => updateParam({ rating: selectedRatings.filter((v) => v !== r).map(String) })}>
                    {r}★ & up <X className="h-3 w-3" />
                  </Badge>
                ))}
                {dealsOnly && (
                  <Badge variant="secondary" className="flex items-center gap-1 cursor-pointer" onClick={() => updateParam({ deals: null })}>
                    On Sale <X className="h-3 w-3" />
                  </Badge>
                )}
                {(priceMin > 0 || priceMax < maxPrice) && (
                  <Badge variant="secondary" className="flex items-center gap-1 cursor-pointer"
                    onClick={() => updateParam({ pmin: null, pmax: null })}>
                    ${priceMin}–${priceMax} <X className="h-3 w-3" />
                  </Badge>
                )}
              </div>
            )}

            {/* Mobile sidebar */}
            {sidebarOpen && (
              <div className="lg:hidden mb-6 bg-card border rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4" /> Filters
                  </span>
                  <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <SidebarContent />
              </div>
            )}

            {/* Product grid / list */}
            {loading ? (
              <ProductGridSkeleton count={PAGE_SIZE} columns="3" />
            ) : filteredAndSorted.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">
                <p className="text-lg font-medium mb-2">No products match your filters</p>
                <p className="text-sm mb-4">Try adjusting or clearing your filters</p>
                <Button variant="outline" onClick={clearAllFilters}>Clear all filters</Button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginated.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    showAIBadge
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {paginated.map((product) => (
                  <ProductListRow
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    onToggleWishlist={onToggleWishlist}
                    isWishlisted={isWishlisted}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                {[...Array(totalPages)].map((_, i) => {
                  const p = i + 1;
                  const isNear = Math.abs(p - currentPage) <= 1 || p === 1 || p === totalPages;
                  if (!isNear) {
                    if (p === 2 || p === totalPages - 1) return <span key={p} className="text-muted-foreground px-1">…</span>;
                    return null;
                  }
                  return (
                    <Button
                      key={p}
                      variant={p === currentPage ? "default" : "outline"}
                      size="icon"
                      onClick={() => goToPage(p)}
                      aria-label={`Page ${p}`}
                      aria-current={p === currentPage ? "page" : undefined}
                    >
                      {p}
                    </Button>
                  );
                })}

                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
