import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroProps {
  onShopNow: () => void;
  onViewDeals: () => void;
}

export function Hero({ onShopNow, onViewDeals }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-r from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Latest Tech at
              <span className="text-primary block">Unbeatable Prices</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-md">
              Discover the newest gadgets, electronics, and accessories. From smartphones to laptops, find everything you need with fast shipping and great deals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8" onClick={onShopNow}>
                Shop Now
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8" onClick={onViewDeals}>
                View Deals
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1713618651165-a3cf7f85506c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBoZWFkcGhvbmVzfGVufDF8fHx8MTc1ODk2NjkxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Featured product"
                className="object-cover rounded-lg w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
