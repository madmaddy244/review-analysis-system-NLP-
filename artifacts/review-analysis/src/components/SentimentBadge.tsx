import { motion } from "framer-motion";

interface SentimentBadgeProps {
  sentiment: "Positive" | "Negative" | "Neutral";
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
}

const config = {
  Positive: {
    bg: "bg-emerald-500/15",
    border: "border-emerald-500/30",
    text: "text-emerald-400",
    glow: "0 0 20px hsla(142,71%,45%,0.3)",
    icon: "😊",
    dot: "bg-emerald-500",
  },
  Negative: {
    bg: "bg-red-500/15",
    border: "border-red-500/30",
    text: "text-red-400",
    glow: "0 0 20px hsla(0,84%,60%,0.3)",
    icon: "😞",
    dot: "bg-red-500",
  },
  Neutral: {
    bg: "bg-blue-500/15",
    border: "border-blue-500/30",
    text: "text-blue-400",
    glow: "0 0 20px hsla(199,89%,58%,0.3)",
    icon: "😐",
    dot: "bg-blue-500",
  },
};

export default function SentimentBadge({
  sentiment,
  size = "md",
  showIcon = true,
}: SentimentBadgeProps) {
  const c = config[sentiment];
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-5 py-2 text-base font-bold",
  };

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`
        inline-flex items-center gap-1.5 rounded-full border font-semibold
        ${c.bg} ${c.border} ${c.text} ${sizeClasses[size]}
      `}
      style={{ boxShadow: c.glow }}
    >
      <span
        className={`w-2 h-2 rounded-full ${c.dot} flex-shrink-0`}
        style={{ boxShadow: `0 0 6px ${c.dot.replace("bg-", "")}` }}
      />
      {showIcon && <span>{c.icon}</span>}
      {sentiment}
    </motion.span>
  );
}
