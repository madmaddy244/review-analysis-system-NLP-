import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, RadialBarChart, RadialBar
} from "recharts";

interface ProbabilityChartProps {
  positive: number;
  neutral: number;
  negative: number;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-xl">
        <p className="text-sm font-semibold text-foreground">{payload[0].name}</p>
        <p className="text-lg font-bold" style={{ color: payload[0].fill }}>
          {payload[0].value.toFixed(1)}%
        </p>
        <p className="text-xs text-muted-foreground">Bayesian Posterior Probability</p>
      </div>
    );
  }
  return null;
};

export default function ProbabilityChart({ positive, neutral, negative }: ProbabilityChartProps) {
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    setAnimated(false);
    const t = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(t);
  }, [positive, neutral, negative]);

  const data = [
    { name: "Positive", value: positive, color: "#10b981", bg: "bg-emerald-500" },
    { name: "Neutral", value: neutral, color: "#38bdf8", bg: "bg-blue-400" },
    { name: "Negative", value: negative, color: "#f87171", bg: "bg-red-400" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground mb-1">
          Sentiment Probability Distribution
        </h3>
        <p className="text-xs text-muted-foreground/70">
          Bayesian Posterior · P(C|X) ∝ P(X|C) × P(C)
        </p>
      </div>

      {/* Bar chart */}
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsla(220,15%,18%,0.6)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "hsla(262,83%,68%,0.05)" }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={64}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Progress bars */}
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.name}>
            <div className="flex justify-between items-center mb-1.5">
              <div className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${item.bg}`} />
                <span className="text-sm text-foreground font-medium">{item.name}</span>
              </div>
              <span className="text-sm font-bold" style={{ color: item.color }}>
                {item.value.toFixed(1)}%
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: item.color }}
                initial={{ width: 0 }}
                animate={{ width: animated ? `${item.value}%` : 0 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
