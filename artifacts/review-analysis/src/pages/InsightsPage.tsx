import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";
import { getTopWords } from "@/lib/naiveBayes";

const topWords = getTopWords();
const posWords = topWords.filter(w => w.sentiment === "Positive");
const negWords = topWords.filter(w => w.sentiment === "Negative");

const likelihoods = [
  { feature: "Accuracy", positive: 90, negative: 20, neutral: 50 },
  { feature: "Speed", positive: 80, negative: 30, neutral: 55 },
  { feature: "Precision", positive: 85, negative: 25, neutral: 48 },
  { feature: "Recall", positive: 88, negative: 22, neutral: 45 },
  { feature: "F1 Score", positive: 87, negative: 23, neutral: 46 },
];

const wordClouds = [
  { word: "amazing", weight: 3, sentiment: "positive" },
  { word: "excellent", weight: 3, sentiment: "positive" },
  { word: "fantastic", weight: 3, sentiment: "positive" },
  { word: "terrible", weight: 3, sentiment: "negative" },
  { word: "horrible", weight: 3, sentiment: "negative" },
  { word: "awful", weight: 3, sentiment: "negative" },
  { word: "great", weight: 2, sentiment: "positive" },
  { word: "love", weight: 2, sentiment: "positive" },
  { word: "best", weight: 2, sentiment: "positive" },
  { word: "bad", weight: 2, sentiment: "negative" },
  { word: "poor", weight: 2, sentiment: "negative" },
  { word: "waste", weight: 2, sentiment: "negative" },
  { word: "nice", weight: 1, sentiment: "positive" },
  { word: "good", weight: 1, sentiment: "positive" },
  { word: "issue", weight: 1, sentiment: "negative" },
  { word: "problem", weight: 1, sentiment: "negative" },
];

const sizeMap: Record<number, string> = { 3: "text-2xl font-black", 2: "text-lg font-bold", 1: "text-sm font-semibold" };

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-2xl p-5"
      >
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2 mb-1">
          <span>💡</span> Model Insights
        </h2>
        <p className="text-sm text-muted-foreground">
          Visualize word importance, class likelihood distributions, and model internals.
        </p>
      </motion.div>

      {/* Word cloud */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {[
          { title: "Top Positive Words", words: wordClouds.filter(w => w.sentiment === "positive"), color: "#10b981", bg: "bg-emerald-500/10 border-emerald-500/20" },
          { title: "Top Negative Words", words: wordClouds.filter(w => w.sentiment === "negative"), color: "#f87171", bg: "bg-red-500/10 border-red-500/20" },
        ].map((section, si) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: si * 0.1 }}
            className={`rounded-2xl border p-5 ${section.bg}`}
          >
            <h3 className="text-sm font-semibold mb-4" style={{ color: section.color }}>{section.title}</h3>
            <div className="flex flex-wrap gap-3 items-end justify-center min-h-[100px]">
              {section.words.map((w, i) => (
                <motion.span
                  key={w.word}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  className={`${sizeMap[w.weight]} px-2 py-1 rounded-lg transition-all cursor-default hover:scale-110`}
                  style={{ color: section.color, opacity: 0.5 + w.weight * 0.17 }}
                >
                  {w.word}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Word weight charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {[
          { title: "Positive Word Weights", data: posWords, color: "#10b981" },
          { title: "Negative Word Weights", data: negWords, color: "#f87171" },
        ].map((chart, ci) => (
          <motion.div
            key={chart.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + ci * 0.1 }}
            className="bg-card border border-border rounded-2xl p-5"
          >
            <h3 className="text-sm font-semibold text-foreground mb-4">{chart.title}</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chart.data} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <XAxis type="number" tick={{ fill: "hsl(215 20% 55%)", fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 3]} />
                  <YAxis type="category" dataKey="word" tick={{ fill: "hsl(215 20% 75%)", fontSize: 11 }} axisLine={false} tickLine={false} width={80} />
                  <Tooltip
                    formatter={(v: number) => [`Weight: ${v}`, "Sentiment Weight"]}
                    contentStyle={{ background: "hsl(220 18% 11%)", border: "1px solid hsl(220 15% 18%)", borderRadius: 8 }}
                  />
                  <Bar dataKey="weight" fill={chart.color} radius={[0, 4, 4, 0]} maxBarSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Likelihood radar */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-card border border-border rounded-2xl p-5"
      >
        <h3 className="text-sm font-semibold text-foreground mb-4">Class Likelihood Visualization</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={likelihoods}>
              <PolarGrid stroke="hsl(220 15% 18%)" />
              <PolarAngleAxis dataKey="feature" tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }} />
              <Radar name="Positive" dataKey="positive" stroke="#10b981" fill="#10b981" fillOpacity={0.15} />
              <Radar name="Negative" dataKey="negative" stroke="#f87171" fill="#f87171" fillOpacity={0.15} />
              <Radar name="Neutral" dataKey="neutral" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.15} />
              <Tooltip contentStyle={{ background: "hsl(220 18% 11%)", border: "1px solid hsl(220 15% 18%)", borderRadius: 8 }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex gap-5 justify-center mt-2">
          {[["Positive","#10b981"],["Neutral","#38bdf8"],["Negative","#f87171"]].map(([n,c]) => (
            <div key={n} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className="w-3 h-3 rounded-full" style={{ background: c }} />
              {n}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bayesian formula */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-card border border-primary/20 rounded-2xl p-5"
      >
        <h3 className="text-sm font-semibold text-foreground mb-4">Likelihood Calculation Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["Positive","Neutral","Negative"].map((cls, i) => {
            const colors = ["#10b981","#38bdf8","#f87171"];
            const priors = [0.45, 0.20, 0.35];
            return (
              <div key={cls} className="bg-muted/40 rounded-xl p-4 border border-border/50">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: colors[i] }} />
                  <span className="text-sm font-semibold" style={{ color: colors[i] }}>{cls}</span>
                </div>
                <div className="space-y-2 text-xs text-muted-foreground font-mono">
                  <div>P({cls[0]}) = {priors[i]}</div>
                  <div>P(X|{cls[0]}) = exp(score/n)</div>
                  <div className="text-foreground font-semibold">P({cls[0]}|X) ∝ P(X|{cls[0]}) × {priors[i]}</div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
