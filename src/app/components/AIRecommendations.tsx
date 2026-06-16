import { Product } from "./ProductCard";
import { ProductCard } from "./ProductCard";
import { Sparkles, TrendingUp, ShoppingBag, Zap } from "lucide-react";
import { motion } from "motion/react";

interface AIRecommendationsProps {
  id?: string;
  title: string;
  products: Product[];
  onAddToCart: (product: Product) => void;
  icon?: "sparkles" | "trending" | "shopping" | "zap";
  subtitle?: string;
}

const iconMap = {
  sparkles: Sparkles,
  trending: TrendingUp,
  shopping: ShoppingBag,
  zap: Zap,
};

export function AIRecommendations({
  id,
  title,
  products,
  onAddToCart,
  icon = "sparkles",
  subtitle
}: AIRecommendationsProps) {
  const Icon = iconMap[icon];

  if (products.length === 0) {
    return null;
  }

  return (
    <section id={id} className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-3"
        >
          <div className="relative">
            <Icon className="h-8 w-8 text-primary" />
            <motion.div
              className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
            {subtitle && (
              <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
            )}
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard product={product} onAddToCart={onAddToCart} showAIBadge={true} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}