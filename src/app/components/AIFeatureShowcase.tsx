import { Brain, Sparkles, TrendingUp, Zap, Target, ShoppingBag, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface AIFeatureShowcaseProps {
  onFeatureClick: (feature: "recommendations" | "trending" | "personalized" | "compatibility") => void;
}

const features = [
  {
    id: "recommendations" as const,
    icon: Brain,
    title: "Smart Recommendations",
    description: "AI analyzes your cart to suggest perfect matches",
    cta: "See recommendations",
    color: "from-purple-500 to-pink-500",
    glowColor: "rgba(147, 51, 234, 0.12)",
    badgeColor: "text-purple-600 bg-purple-500/10",
  },
  {
    id: "trending" as const,
    icon: TrendingUp,
    title: "Trending Insights",
    description: "Discover what's popular based on AI analysis",
    cta: "View trending",
    color: "from-blue-500 to-cyan-500",
    glowColor: "rgba(59, 130, 246, 0.12)",
    badgeColor: "text-blue-600 bg-blue-500/10",
  },
  {
    id: "personalized" as const,
    icon: Target,
    title: "Personalized For You",
    description: "Tailored suggestions from your browsing history",
    cta: "Browse picks",
    color: "from-green-500 to-emerald-500",
    glowColor: "rgba(34, 197, 94, 0.12)",
    badgeColor: "text-green-600 bg-green-500/10",
  },
  {
    id: "compatibility" as const,
    icon: Zap,
    title: "Instant Compatibility",
    description: "Find products that work perfectly together",
    cta: "Find matches",
    color: "from-orange-500 to-red-500",
    glowColor: "rgba(249, 115, 22, 0.12)",
    badgeColor: "text-orange-600 bg-orange-500/10",
  },
];

export function AIFeatureShowcase({ onFeatureClick }: AIFeatureShowcaseProps) {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-purple-500/5 to-blue-500/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 mb-4">
            <Sparkles className="h-5 w-5 text-purple-500" />
            <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
              Powered by AI
            </span>
          </div>
          <h2 className="text-3xl font-bold mb-4">Shopping Made Smarter</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered platform learns from your preferences to deliver personalized product recommendations and insights
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <button
                  onClick={() => onFeatureClick(feature.id)}
                  className="w-full text-left p-6 rounded-lg border bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} p-2.5 mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-full w-full text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {feature.description}
                  </p>
                  <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${feature.badgeColor} group-hover:gap-2 transition-all duration-200`}>
                    {feature.cta}
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </button>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <ShoppingBag className="h-4 w-4" />
            <span>Add items to your cart to unlock personalized AI recommendations</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
