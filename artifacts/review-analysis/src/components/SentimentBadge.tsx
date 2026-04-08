import { motion } from "framer-motion";

interface SentimentBadgeProps {
  sentiment: "Positive" | "Negative" | "Neutral";
  size?: "sm" | "md" | "lg" | "xl";
  showIcon?: boolean;
  animated?: boolean;
}

const config = {
  Positive: {
    gradient: "linear-gradient(135deg, #059669, #10b981, #34d399)",
    border: "hsla(142,71%,50%,0.4)",
    glow: "0 0 24px hsla(142,71%,50%,0.45), 0 0 60px hsla(142,71%,50%,0.15)",
    text: "#34d399",
    bg: "hsla(142,71%,50%,0.12)",
    icon: "😊",
    label: "POSITIVE",
    dot: "#10b981",
  },
  Negative: {
    gradient: "linear-gradient(135deg, #dc2626, #f87171, #fca5a5)",
    border: "hsla(0,84%,62%,0.4)",
    glow: "0 0 24px hsla(0,84%,62%,0.45), 0 0 60px hsla(0,84%,62%,0.15)",
    text: "#f87171",
    bg: "hsla(0,84%,62%,0.12)",
    icon: "😞",
    label: "NEGATIVE",
    dot: "#f87171",
  },
  Neutral: {
    gradient: "linear-gradient(135deg, #0284c7, #38bdf8, #7dd3fc)",
    border: "hsla(199,89%,58%,0.4)",
    glow: "0 0 24px hsla(199,89%,58%,0.45), 0 0 60px hsla(199,89%,58%,0.15)",
    text: "#38bdf8",
    bg: "hsla(199,89%,58%,0.12)",
    icon: "😐",
    label: "NEUTRAL",
    dot: "#38bdf8",
  },
};

export default function SentimentBadge({
  sentiment,
  size = "md",
  showIcon = true,
  animated = true,
}: SentimentBadgeProps) {
  const c = config[sentiment];

  const sizeClasses = {
    sm:  "px-2 py-0.5 text-[10px] gap-1",
    md:  "px-3 py-1 text-xs gap-1.5",
    lg:  "px-4 py-1.5 text-sm gap-2",
    xl:  "px-6 py-2.5 text-base gap-2.5",
  };

  return (
    <motion.span
      initial={animated ? { scale: 0.7, opacity: 0 } : false}
      animate={animated ? { scale: 1, opacity: 1 } : {}}
      transition={{ type: "spring", stiffness: 350, damping: 22 }}
      className={`
        inline-flex items-center rounded-full font-bold tracking-wider uppercase relative overflow-hidden
        ${sizeClasses[size]}
      `}
      style={{
        background: c.bg,
        border: `1px solid ${c.border}`,
        boxShadow: c.glow,
        color: c.text,
      }}
    >
      {/* Animated shimmer overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent, ${c.dot}15, transparent)`,
          backgroundSize: "200% 100%",
        }}
        animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
      />

      {/* Pulse dot */}
      <span className="relative flex-shrink-0">
        <span className="w-2 h-2 rounded-full block" style={{ backgroundColor: c.dot, boxShadow: `0 0 8px ${c.dot}` }} />
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{ backgroundColor: c.dot }}
          animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </span>

      {showIcon && <span className="relative z-10">{c.icon}</span>}
      <span className="relative z-10">{c.label}</span>
    </motion.span>
  );
}
