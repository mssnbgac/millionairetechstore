import { useParams, useNavigate, Link } from "react-router";
import { useState } from "react";
import {
  Star, Heart, ShoppingCart, ArrowLeft, Check, AlertCircle,
  ChevronRight, ChevronLeft, Truck, Shield, RotateCcw, Minus, Plus,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Separator } from "../components/ui/separator";
import { Skeleton } from "../components/ui/skeleton";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductCard, Product } from "../components/ProductCard";
import { ALL_PRODUCTS } from "../data/products";
import { getSimilarProducts } from "../utils/aiRecommendations";
import { toast } from "sonner";

interface ProductDetailPageProps {
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const REVIEWS = [
  { id: 1, author: "Alex M.", rating: 5, date: "Jan 12, 2025", text: "Absolutely love this product. Build quality is exceptional and performance exceeds expectations. Would highly recommend to anyone looking for a premium experience." },
  { id: 2, author: "Sarah K.", rating: 4, date: "Feb 3, 2025", text: "Great product overall. Setup was easy and it works exactly as described. Took off one star because the packaging could be better, but the product itself is fantastic." },
  { id: 3, author: "James R.", rating: 5, date: "Mar 18, 2025", text: "Best purchase I've made this year. The quality is outstanding and customer support was very helpful when I had a question. Will definitely buy from Millionaire Tech Store again." },
  { id: 4, author: "Priya S.", rating: 4, date: "Apr 5, 2025", text: "Really impressed with the performance. It handles everything I throw at it without breaking a sweat. Battery life is also better than I expected." },
];

export function ProductDetailPage({ onAddToCart, onToggleWishlist, isWishlisted }: ProductDetailPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = ALL_PRODUCTS.find((p) => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-4">
        <AlertCircle className="h-16 w-16 text-muted-foreground mx-auto" />
        <h2 className="text-2xl font-bold">Product not found</h2>
        <p className="text-muted-foreground">The product you're looking for doesn't exist or has been removed.</p>
        <div className="flex gap-3 justify-center">
          <Button onClick={() => navigate(-1)} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" /> Go Back
          </Button>
          <Button asChild><Link to="/shop">Browse Shop</Link></Button>
        </div>
      </div>
    );
  }

  const similar = getSimilarProducts(product, ALL_PRODUCTS, 4);
  const discountPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;
  const stockStatus = !product.inStock ? "out" : product.stockCount < 10 ? "low" : "in";

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) onAddToCart(product);
    setAddedToCart(true);
    toast.success(`${product.name} added to cart`);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlist = () => {
    onToggleWishlist(product.id);
    toast(isWishlisted(product.id) ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/shop" className="hover:text-foreground transition-colors">{product.category}</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium line-clamp-1">{product.name}</span>
        </nav>

        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted group">
              <ImageWithFallback src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
              {product.images.length > 1 && (
                <>
                  <button onClick={() => setSelectedImage((i) => (i - 1 + product.images.length) % product.images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity shadow" aria-label="Previous image">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button onClick={() => setSelectedImage((i) => (i + 1) % product.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity shadow" aria-label="Next image">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
              {product.isOnSale && (
                <Badge variant="destructive" className="absolute top-4 left-4 text-sm px-3 py-1">-{discountPct}% OFF</Badge>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3 flex-wrap">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${selectedImage === i ? "border-primary" : "border-transparent hover:border-muted-foreground/30"}`}>
                    <ImageWithFallback src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <Badge variant="secondary">{product.category}</Badge>
                <Badge variant="outline">{product.brand}</Badge>
                {product.isOnSale && <Badge variant="destructive">Sale</Badge>}
              </div>
              <h1 className="text-3xl font-bold leading-tight mb-3">{product.name}</h1>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                  ))}
                </div>
                <span className="font-medium">{product.rating}</span>
                <span className="text-muted-foreground text-sm">({product.reviewCount.toLocaleString()} reviews)</span>
              </div>
            </div>

            <div className="flex items-end gap-3 flex-wrap">
              <span className="text-4xl font-bold">${product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-muted-foreground line-through">${product.originalPrice.toLocaleString()}</span>
                  <span className="text-green-600 font-medium">Save ${(product.originalPrice - product.price).toLocaleString()}</span>
                </>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed">{product.description}</p>

            <Separator />

            {/* Stock */}
            <div className="flex items-center gap-2 text-sm">
              {stockStatus === "out" && <><AlertCircle className="h-4 w-4 text-destructive" /><span className="text-destructive font-medium">Out of Stock</span></>}
              {stockStatus === "low" && <><AlertCircle className="h-4 w-4 text-amber-500" /><span className="text-amber-600 font-medium">Low Stock</span><span className="text-muted-foreground">— only {product.stockCount} left</span></>}
              {stockStatus === "in" && <><Check className="h-4 w-4 text-green-500" /><span className="text-green-600 font-medium">In Stock</span><span className="text-muted-foreground">— {product.stockCount} units available</span></>}
            </div>

            {/* Quantity + Actions */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center border rounded-lg overflow-hidden">
                <button className="px-3 py-2 hover:bg-muted transition-colors" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 py-2 font-medium min-w-[3rem] text-center">{quantity}</span>
                <button className="px-3 py-2 hover:bg-muted transition-colors" onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))} aria-label="Increase quantity">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={stockStatus === "out"}>
                {addedToCart ? <><Check className="h-4 w-4 mr-2" /> Added!</> : <><ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart</>}
              </Button>
              <Button size="lg" variant="outline" onClick={handleWishlist} aria-label={isWishlisted(product.id) ? "Remove from wishlist" : "Add to wishlist"}>
                <Heart className={`h-5 w-5 ${isWishlisted(product.id) ? "fill-red-500 text-red-500" : ""}`} />
              </Button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: Truck, label: "Free Shipping", sub: "On orders over $50" },
                { icon: Shield, label: "2-Year Warranty", sub: "Full coverage" },
                { icon: RotateCcw, label: "30-Day Returns", sub: "Hassle-free" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/40 gap-1">
                  <Icon className="h-5 w-5 text-primary" />
                  <span className="text-xs font-medium">{label}</span>
                  <span className="text-xs text-muted-foreground">{sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="description" className="mb-16">
          <TabsList className="mb-6">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="specs">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({REVIEWS.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="description">
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              <div className="grid sm:grid-cols-2 gap-3 mt-4">
                {["Premium build quality with attention to detail", "Designed for everyday use and durability", "Backed by manufacturer warranty", "Compatible with a wide range of accessories"].map((point) => (
                  <div key={point} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="specs">
            <div className="grid sm:grid-cols-2 gap-3">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className="flex justify-between p-4 rounded-lg bg-muted/40 border">
                  <span className="text-muted-foreground text-sm font-medium">{key}</span>
                  <span className="text-sm font-semibold text-right max-w-[60%]">{val}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews">
            <div className="space-y-4">
              {REVIEWS.map((review) => (
                <div key={review.id} className="p-5 rounded-xl border bg-card">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold">{review.author}</p>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{review.text}</p>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        {similar.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similar.map((p) => (
                <div key={p.id} onClick={() => navigate(`/product/${p.id}`)} className="cursor-pointer">
                  <ProductCard product={p} onAddToCart={onAddToCart} showAIBadge />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
