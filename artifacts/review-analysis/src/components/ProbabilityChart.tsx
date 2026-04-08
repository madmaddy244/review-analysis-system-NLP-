import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from "recharts";

interface ProbabilityChartProps {
  positive: number;
  neutral: number;
  negative: number;
}

const BARS = [
  { key: "positive", label: "Positive", color: "#10b981", glow: "hsla(142,71%,50%,0.5)" },
  { key: "neutral",  label: "Neutral",  color: "#38bdf8", glow: "hsla(199,89%,58%,0.5)" },
  { key: "negative", label: "Negative", color: "#f87171", glow: "hsla(0,84%,62%,0.5)" },
];

const CustomBar = (props: any) => {
  const { x, y, width, height, fill } = props;
  return (
    <g>
      {/* Glow rectangle */}
      <rect x={x - 2} y={y} width={width + 4} height={height} rx={6} fill={fill} opacity={0.15} />
      {/* Main bar */}
      <rect x={x} y={y} width={width} height={height} rx={6} fill={fill} />
      {/* Top highlight */}
      <rect x={x + 2} y={y + 2} width={width - 4} height={4} rx={2} fill="white" opacity={0.15} />
    </g>
  );
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const color = payload[0].fill;
    return (
      <div className="rounded-xl p-3 shadow-2xl border backdrop-blur-xl"
        style={{
          background: "hsla(220,22%,9%,0.95)",
          borderColor: `${color}40`,
          boxShadow: `0 8px 32px hsla(0,0%,0%,0.4), 0 0 20px ${color}20`,
        }}
      >
        <p className="text-xs font-bold uppercase tracking-wider" style={{ color }}>{payload[0].name}</p>
        <p className="text-2xl font-black mt-1" style={{ color }}>{payload[0].value.toFixed(1)}%</p>
        <p className="text-[10px] text-muted-foreground mt-0.5">Bayesian Posterior P(C|X)</p>
      </div>
    );
  }
  return null;
};

export default function ProbabilityChart({ positive, neutral, negative }: ProbabilityChartProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(false); const t = setTimeout(() => setMounted(true), 80); return () => clearTimeout(t); }, [positive, neutral, negative]);

  const vals: Record<string, number> = { positive, neutral, negative };
  const chartData = BARS.map(b => ({ name: b.label, value: vals[b.key], color: b.color }));
  const maxVal = Math.max(positive, neutral, negative);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-foreground">Probability Distribution</h3>
          <p className="text-[10px] text-muted-foreground mt-0.5 font-mono">P(C|X) ∝ P(X|C) × P(C) · Bayesian Posterior</p>
        </div>
      </div>

      {/* Bar chart */}
      <div className="h-44">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }} barCategoryGap="35%">
            <CartesianGrid strokeDasharray="3 4" stroke="hsla(220,18%,18%,0.5)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: "hsl(215,20%,55%)", fontSize: 11, fontWeight: 600 }}
              axisLine={false} tickLine={false}
            />
            <YAxis
              tick={{ fill: "hsl(215,20%,48%)", fontSize: 10 }}
              axisLine={false} tickLine={false}
              domain={[0, 100]}
              tickFormatter={v => `${v}%`}
            />
            <Tooltip content={<CustomTooltip />} cursor={false} />
            <Bar dataKey="value" shape={<CustomBar />} isAnimationActive={true} animationDuration={1000} animationEasing="ease-out">
              {chartData.map(d => <Cell key={d.name} fill={d.color} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Progress bars */}
      <div className="space-y-3">
        {BARS.map((bar) => {
          const val = vals[bar.key];
          const isMax = val === maxVal;
          return (
            <div key={bar.key}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <motion.div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: bar.color, boxShadow: isMax ? `0 0 10px ${bar.color}` : "none" }}
                    animate={isMax ? { scale: [1, 1.3, 1] } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <span className="text-sm font-semibold text-foreground">{bar.label}</span>
                  {isMax && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full"
                      style={{ backgroundColor: `${bar.color}20`, color: bar.color, border: `1px solid ${bar.color}40` }}
                    >
                      Predicted
                    </motion.span>
                  )}
                </div>
                <motion.span
                  className="text-sm font-black"
                  style={{ color: bar.color }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={val}
                >
                  {val.toFixed(1)}%
                </motion.span>
              </div>
              {/* Track */}
              <div className="relative h-2.5 rounded-full overflow-hidden"
                style={{ background: `${bar.color}12` }}
              >
                {/* Fill */}
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${bar.color}aa, ${bar.color})`,
                    boxShadow: isMax ? `0 0 12px ${bar.color}80` : "none",
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: mounted ? `${val}%` : 0 }}
                  transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
                />
                {/* Shimmer on fill */}
                {mounted && (
                  <motion.div
                    className="absolute inset-y-0 rounded-full pointer-events-none"
                    style={{
                      width: `${val}%`,
                      background: `linear-gradient(90deg, transparent 40%, ${bar.color}40, transparent 60%)`,
                      backgroundSize: "200% 100%",
                    }}
                    animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
