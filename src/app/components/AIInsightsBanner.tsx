import { Brain, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface AIInsightsBannerProps {
  message: string;
  type?: "info" | "success" | "recommendation";
}

export function AIInsightsBanner({ message, type = "info" }: AIInsightsBannerProps) {
  const bgColor = {
    info: "bg-blue-500/10 border-blue-500/20",
    success: "bg-green-500/10 border-green-500/20",
    recommendation: "bg-purple-500/10 border-purple-500/20",
  }[type];

  const iconColor = {
    info: "text-blue-500",
    success: "text-green-500",
    recommendation: "text-purple-500",
  }[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`relative overflow-hidden rounded-lg border ${bgColor} p-4 mb-6`}
    >
      <div className="flex items-start gap-3">
        <div className="relative flex-shrink-0">
          <Brain className={`h-5 w-5 ${iconColor}`} />
          <motion.div
            className="absolute -top-1 -right-1"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Sparkles className={`h-3 w-3 ${iconColor}`} />
          </motion.div>
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium">
            <span className="font-semibold">AI Insight:</span> {message}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
