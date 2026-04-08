import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { analyzeText } from "@/lib/naiveBayes";
import SentimentBadge from "@/components/SentimentBadge";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface BatchResult {
  review: string;
  sentiment: "Positive" | "Negative" | "Neutral";
  confidence: number;
}

const SAMPLE_CSV = `review,sentiment
This product is absolutely amazing and worth every penny!,positive
Terrible quality, broke after 2 days. Very disappointed.,negative
It's okay I guess, nothing special about it.,neutral
Best purchase ever! Highly recommend to everyone!,positive
Poor customer service and slow shipping. Not happy.,negative
Average product, does what it says but nothing more.,neutral
Outstanding performance! Exceeded all expectations!,positive
Waste of money. Completely useless product.,negative`;

export default function BatchPage() {
  const [csvText, setCsvText] = useState("");
  const [results, setResults] = useState<BatchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [processed, setProcessed] = useState(false);

  const handleProcess = async () => {
    const lines = csvText.trim().split("\n").filter(Boolean);
    if (lines.length === 0) return;
    setLoading(true);
    setResults([]);
    await new Promise(r => setTimeout(r, 400));

    const out: BatchResult[] = [];
    for (const line of lines) {
      if (line.toLowerCase().startsWith("review,")) continue;
      const review = line.split(",")[0]?.trim();
      if (!review) continue;
      const r = analyzeText(review);
      out.push({ review, sentiment: r.sentiment, confidence: r.confidence });
    }
    setResults(out);
    setProcessed(true);
    setLoading(false);
  };

  const loadSample = () => { setCsvText(SAMPLE_CSV); setProcessed(false); setResults([]); };

  const counts = {
    Positive: results.filter(r => r.sentiment === "Positive").length,
    Negative: results.filter(r => r.sentiment === "Negative").length,
    Neutral: results.filter(r => r.sentiment === "Neutral").length,
  };
  const pieData = [
    { name: "Positive", value: counts.Positive, color: "#10b981" },
    { name: "Neutral", value: counts.Neutral, color: "#38bdf8" },
    { name: "Negative", value: counts.Negative, color: "#f87171" },
  ].filter(d => d.value > 0);

  const downloadCSV = () => {
    const header = "review,sentiment,confidence\n";
    const rows = results.map(r => `"${r.review}",${r.sentiment},${r.confidence.toFixed(1)}%`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "batch_results.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-2xl p-5"
      >
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2 mb-1">
          <span>📊</span> Batch Analysis
        </h2>
        <p className="text-sm text-muted-foreground">
          Analyze multiple reviews at once. Paste CSV data or upload a file.
        </p>
      </motion.div>

      {/* Input */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card border border-border rounded-2xl p-5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">CSV Data</label>
          <div className="flex gap-2">
            <button
              onClick={loadSample}
              className="text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-border/80 transition-colors"
            >
              Load Sample
            </button>
            <label className="text-xs px-3 py-1.5 rounded-lg border border-primary/30 text-primary hover:bg-primary/10 transition-colors cursor-pointer">
              Upload CSV
              <input type="file" accept=".csv,.txt" className="hidden" onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (ev) => { setCsvText(ev.target?.result as string); setProcessed(false); };
                reader.readAsText(file);
              }} />
            </label>
          </div>
        </div>
        <textarea
          value={csvText}
          onChange={(e) => { setCsvText(e.target.value); setProcessed(false); }}
          className="w-full h-36 bg-muted/40 border border-border rounded-xl p-3 text-sm text-foreground font-mono placeholder:text-muted-foreground resize-none outline-none focus:border-primary transition-colors"
          placeholder="review,sentiment&#10;This product is amazing!,positive&#10;Terrible quality.,negative"
        />
        <div className="flex items-center gap-3">
          <motion.button
            onClick={handleProcess}
            disabled={!csvText.trim() || loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing...
              </span>
            ) : "⚡ Process Batch"}
          </motion.button>
          {processed && results.length > 0 && (
            <button onClick={downloadCSV} className="px-4 py-2.5 rounded-xl border border-border text-sm text-foreground hover:border-primary/50 transition-colors">
              ⬇️ Download Results
            </button>
          )}
        </div>
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* Summary */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: "Total", value: results.length, color: "#a855f7" },
                { label: "Positive", value: counts.Positive, color: "#10b981" },
                { label: "Negative", value: counts.Negative, color: "#f87171" },
                { label: "Neutral", value: counts.Neutral, color: "#38bdf8" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-card border border-border rounded-xl p-4 text-center"
                >
                  <div className="text-3xl font-black" style={{ color: s.color }}>{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Pie chart */}
              <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-foreground mb-4">Distribution</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                        {pieData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number, name: string) => [`${value} reviews`, name]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Table */}
              <div className="bg-card border border-border rounded-2xl p-5 overflow-hidden">
                <h3 className="text-sm font-semibold text-foreground mb-4">Results Table</h3>
                <div className="overflow-y-auto max-h-52 space-y-2 pr-1">
                  {results.map((r, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="flex items-center gap-3 p-2.5 rounded-lg bg-muted/40 border border-border/50"
                    >
                      <span className="text-xs text-muted-foreground w-5 flex-shrink-0">{i + 1}</span>
                      <p className="text-xs text-foreground truncate flex-1">{r.review}</p>
                      <SentimentBadge sentiment={r.sentiment} size="sm" showIcon={false} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
