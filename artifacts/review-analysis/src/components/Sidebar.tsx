import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { id: "home", label: "Home & Quick Predict", icon: "⚡" },
  { id: "preprocessing", label: "Preprocessing Explorer", icon: "🔬" },
  { id: "batch", label: "Batch Analysis", icon: "📊" },
  { id: "train", label: "Train & Evaluate", icon: "🧠" },
  { id: "insights", label: "Model Insights", icon: "💡" },
  { id: "about", label: "Naive Bayes Theory", icon: "📚" },
];

export default function Sidebar({ activePage, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1, width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="relative flex flex-col h-full bg-sidebar border-r border-sidebar-border overflow-hidden neural-bg"
      style={{ minWidth: collapsed ? 72 : 260 }}
    >
      {/* Logo / Header */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border">
        <div className="relative flex-shrink-0">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-primary/20 border border-primary/30">
            <span className="text-lg">🧠</span>
          </div>
          <div className="absolute -inset-1 rounded-xl bg-primary/10 blur-sm -z-10" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-xs font-bold text-sidebar-foreground leading-none">Review Analysis</p>
              <p className="text-xs text-muted-foreground mt-0.5">Naive Bayes AI</p>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto text-muted-foreground hover:text-sidebar-foreground transition-colors"
        >
          {collapsed ? "→" : "←"}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200
                ${isActive
                  ? "bg-primary/15 text-sidebar-foreground border border-primary/20 shadow-sm"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground border border-transparent"
                }
              `}
            >
              <span className="text-base flex-shrink-0">{item.icon}</span>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm font-medium truncate"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className={`px-4 py-4 border-t border-sidebar-border ${collapsed ? "hidden" : ""}`}>
        <div className="bg-primary/10 rounded-lg p-3 border border-primary/20">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <span className="text-primary font-semibold">P(C|X)</span> ∝ P(X|C) × P(C)
          </p>
          <p className="text-xs text-muted-foreground mt-1">Bayesian Posterior</p>
        </div>
        <p className="text-xs text-muted-foreground/50 mt-3 text-center">College Mini Project · 2024</p>
      </div>
    </motion.aside>
  );
}
