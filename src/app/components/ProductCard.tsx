import { Star, Plus, TrendingUp, Award } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  category: string;
  isOnSale?: boolean;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  showAIBadge?: boolean;
}

export function ProductCard({ product, onAddToCart, showAIBadge = false }: ProductCardProps) {
  const navigate = useNavigate();
  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // Determine if product is trending (high rating + many reviews)
  const isTrending = product.rating >= 4.7 && product.reviewCount > 1500;
  const isTopRated = product.rating >= 4.8;

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg">
      <CardContent className="p-0">
        <div className="relative aspect-square overflow-hidden cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
          
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isOnSale && (
              <Badge 
                variant="destructive" 
              >
                -{discountPercentage}%
              </Badge>
            )}
            {showAIBadge && isTrending && (
              <Badge 
                className="bg-purple-500/90 hover:bg-purple-500"
              >
                <TrendingUp className="h-3 w-3 mr-1" />
                Trending
              </Badge>
            )}
            {showAIBadge && isTopRated && !isTrending && (
              <Badge 
                className="bg-amber-500/90 hover:bg-amber-500"
              >
                <Award className="h-3 w-3 mr-1" />
                Top Rated
              </Badge>
            )}
          </div>
          
          <Button
            size="icon"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={() => onAddToCart(product)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="p-4">
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
            <span className="text-sm text-muted-foreground ml-1">
              ({product.reviewCount})
            </span>
          </div>
          
          <h3 className="font-medium line-clamp-2 mb-2 cursor-pointer hover:text-primary transition-colors" onClick={() => navigate(`/product/${product.id}`)}>{product.name}</h3>
          <p className="text-sm text-muted-foreground mb-3">{product.category}</p>
          
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full" 
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}