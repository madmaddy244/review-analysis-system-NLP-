import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { id: "home",          label: "Home & Quick Predict",   icon: "⚡", desc: "Analyze" },
  { id: "preprocessing", label: "Preprocessing Explorer", icon: "🔬", desc: "Pipeline" },
  { id: "batch",         label: "Batch Analysis",         icon: "📊", desc: "Bulk CSV" },
  { id: "train",         label: "Train & Evaluate",       icon: "🧠", desc: "ML Model" },
  { id: "insights",      label: "Model Insights",         icon: "💡", desc: "Visualize" },
  { id: "about",         label: "Naive Bayes Theory",     icon: "📚", desc: "Theory" },
];

const COLORS: Record<string, string> = {
  home: "hsl(265,85%,72%)",
  preprocessing: "hsl(195,100%,60%)",
  batch: "hsl(45,93%,58%)",
  train: "hsl(142,71%,50%)",
  insights: "hsl(265,85%,72%)",
  about: "hsl(195,100%,60%)",
};

export default function Sidebar({ activePage, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1, width: collapsed ? 68 : 252 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      style={{ minWidth: collapsed ? 68 : 252 }}
      className="relative flex flex-col h-full overflow-hidden"
    >
      {/* Glass background */}
      <div className="absolute inset-0 bg-sidebar/80 backdrop-blur-xl border-r border-sidebar-border" />

      {/* Animated gradient accent top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Subtle vertical glow line on right edge */}
      <div className="sidebar-glow-line absolute" />

      {/* Content */}
      <div className="relative flex flex-col h-full z-10">

        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border/60">
          <motion.div
            animate={{ rotate: collapsed ? 0 : [0, 360] }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="relative flex-shrink-0"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
              style={{
                background: "linear-gradient(135deg, hsla(265,85%,72%,0.2), hsla(195,100%,60%,0.15))",
                border: "1px solid hsla(265,85%,72%,0.3)",
                boxShadow: "0 0 16px hsla(265,85%,72%,0.2)",
              }}
            >
              🧠
            </div>
            {/* Orbit dot */}
            <motion.div
              className="absolute w-1.5 h-1.5 rounded-full bg-primary"
              style={{ top: -2, right: -2, boxShadow: "0 0 6px hsl(265,85%,72%)" }}
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="text-xs font-black tracking-wide text-sidebar-foreground leading-none">
                  Review Analysis
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5 tracking-wider uppercase">
                  Naive Bayes · AI
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`${collapsed ? "mx-auto" : "ml-auto"} w-6 h-6 rounded-md flex items-center justify-center text-muted-foreground hover:text-sidebar-foreground transition-all hover:bg-sidebar-accent`}
          >
            <motion.span animate={{ rotate: collapsed ? 0 : 180 }} transition={{ duration: 0.3 }} className="text-xs">
              ‹
            </motion.span>
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item, idx) => {
            const isActive = activePage === item.id;
            const color = COLORS[item.id];
            return (
              <motion.div key={item.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.06 }}>
                <motion.button
                  onClick={() => onNavigate(item.id)}
                  whileHover={{ x: collapsed ? 0 : 3, scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                  className={`w-full flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-left transition-all duration-200 relative overflow-hidden ${
                    isActive
                      ? "text-sidebar-foreground"
                      : "text-sidebar-foreground/60 hover:text-sidebar-foreground"
                  } ${collapsed ? "justify-center" : ""}`}
                  style={isActive ? {
                    background: `linear-gradient(135deg, ${color}18, ${color}08)`,
                    border: `1px solid ${color}30`,
                    boxShadow: `0 0 16px ${color}15, inset 0 0 12px ${color}05`,
                  } : {
                    border: "1px solid transparent",
                  }}
                >
                  {/* Active background shimmer */}
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${color}06, transparent)`,
                        backgroundSize: "200% 100%",
                      }}
                      animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />
                  )}

                  {/* Icon */}
                  <span className={`text-base flex-shrink-0 relative z-10 ${isActive ? "" : ""}`}
                    style={isActive ? { filter: `drop-shadow(0 0 6px ${color})` } : {}}
                  >
                    {item.icon}
                  </span>

                  {/* Label */}
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        className="flex-1 overflow-hidden relative z-10"
                      >
                        <span className="text-sm font-semibold block truncate">{item.label}</span>
                        {isActive && (
                          <span className="text-[10px] tracking-wider uppercase" style={{ color }}>
                            {item.desc}
                          </span>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Active dot */}
                  {isActive && !collapsed && (
                    <motion.div
                      layoutId="activeNavDot"
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0 relative z-10"
                      style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
                    />
                  )}
                </motion.button>
              </motion.div>
            );
          })}
        </nav>

        {/* Footer formula */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="px-3 pb-5 space-y-3"
            >
              <div className="rounded-xl p-3 border border-primary/20 relative overflow-hidden"
                style={{ background: "linear-gradient(135deg, hsla(265,85%,72%,0.08), hsla(195,100%,60%,0.04))" }}
              >
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(90deg, transparent, hsla(265,85%,72%,0.06), transparent)",
                    backgroundSize: "200% 100%",
                  }}
                  animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                <p className="text-xs font-bold font-mono text-center shimmer-text-fast relative z-10">
                  P(C|X) ∝ P(X|C) × P(C)
                </p>
                <p className="text-[10px] text-muted-foreground text-center mt-0.5 relative z-10">
                  Bayesian Posterior
                </p>
              </div>

              {/* Live indicator */}
              <div className="flex items-center gap-2 px-1">
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <motion.div
                    className="absolute inset-0 rounded-full bg-emerald-500"
                    animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  />
                </div>
                <span className="text-[10px] text-emerald-400 font-semibold tracking-wide uppercase">Model Active</span>
              </div>

              <p className="text-[10px] text-muted-foreground/40 text-center">College Mini Project · 2024</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
