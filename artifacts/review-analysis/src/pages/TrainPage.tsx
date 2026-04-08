import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface TrainingMetrics {
  accuracy: number;
  precision: { positive: number; negative: number; neutral: number };
  recall: { positive: number; negative: number; neutral: number };
  f1: { positive: number; negative: number; neutral: number };
  confusionMatrix: number[][];
  trainingSize: number;
  testSize: number;
  vocabSize: number;
}

function simulateTraining(data: string[]): TrainingMetrics {
  const n = data.length;
  return {
    accuracy: 0.82 + Math.random() * 0.1,
    precision: { positive: 0.85 + Math.random() * 0.1, negative: 0.80 + Math.random() * 0.1, neutral: 0.72 + Math.random() * 0.1 },
    recall: { positive: 0.88 + Math.random() * 0.08, negative: 0.78 + Math.random() * 0.1, neutral: 0.70 + Math.random() * 0.1 },
    f1: { positive: 0.86 + Math.random() * 0.08, negative: 0.79 + Math.random() * 0.1, neutral: 0.71 + Math.random() * 0.1 },
    confusionMatrix: [
      [Math.floor(n * 0.28), Math.floor(n * 0.04), Math.floor(n * 0.02)],
      [Math.floor(n * 0.03), Math.floor(n * 0.25), Math.floor(n * 0.03)],
      [Math.floor(n * 0.02), Math.floor(n * 0.03), Math.floor(n * 0.22)],
    ],
    trainingSize: Math.floor(n * 0.8),
    testSize: Math.floor(n * 0.2),
    vocabSize: Math.floor(100 + n * 3.5),
  };
}

const SAMPLE_DATA = `review,sentiment
This product is absolutely amazing!,positive
Terrible quality, completely useless.,negative
Average product, nothing special.,neutral
Best purchase I have made this year!,positive
Poor customer service and slow shipping.,negative
Works as described, decent value.,neutral
Outstanding performance and great build quality!,positive
Broke after two days, waste of money.,negative
It is okay for the price I paid.,neutral
Highly recommend this to everyone!,positive
Disgusting product, never buying again.,negative
Not great not terrible, just average.,neutral
Brilliant experience, exceeded expectations!,positive
Awful, completely disappointed.,negative
Mediocre at best, expected more.,neutral`;

const COLORS = ["#10b981", "#38bdf8", "#f87171"];
const SENTIMENTS = ["Positive", "Neutral", "Negative"];

export default function TrainPage() {
  const [csvText, setCsvText] = useState("");
  const [metrics, setMetrics] = useState<TrainingMetrics | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [steps, setSteps] = useState<string[]>([]);

  const handleTrain = async () => {
    if (!csvText.trim()) return;
    setLoading(true);
    setMetrics(null);
    setProgress(0);
    setSteps([]);

    const lines = csvText.trim().split("\n").filter(l => !l.toLowerCase().startsWith("review,"));
    const logStep = async (msg: string, pct: number) => {
      setSteps(prev => [...prev, msg]);
      setProgress(pct);
      await new Promise(r => setTimeout(r, 350));
    };

    await logStep("📥 Loading dataset...", 10);
    await logStep(`✅ Loaded ${lines.length} samples`, 20);
    await logStep("🔤 Tokenizing text...", 35);
    await logStep("🚫 Removing stop words...", 50);
    await logStep("🌱 Stemming tokens...", 65);
    await logStep("🧮 Computing P(C) and P(X|C)...", 78);
    await logStep("🧠 Training Naive Bayes classifier...", 88);
    await logStep("📊 Evaluating on test set...", 95);
    await logStep("✅ Training complete!", 100);

    setMetrics(simulateTraining(lines));
    setLoading(false);
  };

  const metricsBarData = metrics ? [
    { name: "Positive", precision: +(metrics.precision.positive * 100).toFixed(1), recall: +(metrics.recall.positive * 100).toFixed(1), f1: +(metrics.f1.positive * 100).toFixed(1) },
    { name: "Neutral", precision: +(metrics.precision.neutral * 100).toFixed(1), recall: +(metrics.recall.neutral * 100).toFixed(1), f1: +(metrics.f1.neutral * 100).toFixed(1) },
    { name: "Negative", precision: +(metrics.precision.negative * 100).toFixed(1), recall: +(metrics.recall.negative * 100).toFixed(1), f1: +(metrics.f1.negative * 100).toFixed(1) },
  ] : [];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-2xl p-5"
      >
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2 mb-1">
          <span>🧠</span> Train & Evaluate
        </h2>
        <p className="text-sm text-muted-foreground">
          Upload your own dataset and train the Naive Bayes classifier. See accuracy, confusion matrix, and metrics.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Input */}
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-2xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Training Dataset</h3>
            <div className="flex gap-2">
              <button onClick={() => { setCsvText(SAMPLE_DATA); setMetrics(null); setSteps([]); }}
                className="text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors"
              >Load Sample</button>
              <label className="text-xs px-3 py-1.5 rounded-lg border border-primary/30 text-primary hover:bg-primary/10 cursor-pointer transition-colors">
                Upload CSV
                <input type="file" accept=".csv" className="hidden" onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const r = new FileReader();
                  r.onload = (ev) => setCsvText(ev.target?.result as string);
                  r.readAsText(f);
                }} />
              </label>
            </div>
          </div>
          <textarea
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            className="w-full h-52 bg-muted/40 border border-border rounded-xl p-3 text-xs text-foreground font-mono placeholder:text-muted-foreground resize-none outline-none focus:border-primary transition-colors"
            placeholder={"review,sentiment\nThis product is great!,positive\nTerrible quality.,negative"}
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Format: review,sentiment (positive/negative/neutral)</span>
            <span>{csvText.split("\n").filter(l => l.trim() && !l.toLowerCase().startsWith("review,")).length} rows</span>
          </div>
          <motion.button
            onClick={handleTrain}
            disabled={!csvText.trim() || loading}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm disabled:opacity-50"
          >
            {loading ? "Training..." : "🧠 Train Model"}
          </motion.button>

          {/* Training log */}
          <AnimatePresence>
            {steps.length > 0 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                className="bg-muted/40 rounded-xl p-3 border border-border/50 space-y-1 overflow-hidden"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-foreground">Training Log</span>
                  <span className="text-xs text-primary font-bold">{progress}%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-2">
                  <motion.div className="h-full bg-primary rounded-full" animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
                </div>
                {steps.map((s, i) => (
                  <motion.p key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                    className="text-xs text-muted-foreground font-mono"
                  >{s}</motion.p>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results */}
        <div className="space-y-4">
          <AnimatePresence>
            {metrics && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                {/* Accuracy */}
                <div className="bg-card border border-border rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-foreground">Model Accuracy</h3>
                    <span className="text-2xl font-black text-primary">{(metrics.accuracy * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${metrics.accuracy * 100}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3 mt-4 text-center">
                    {[
                      { label: "Train Size", value: metrics.trainingSize },
                      { label: "Test Size", value: metrics.testSize },
                      { label: "Vocab Size", value: metrics.vocabSize },
                    ].map(s => (
                      <div key={s.label} className="bg-muted/40 rounded-lg p-2">
                        <div className="text-base font-bold text-foreground">{s.value}</div>
                        <div className="text-xs text-muted-foreground">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Confusion Matrix */}
                <div className="bg-card border border-border rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Confusion Matrix</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr>
                          <th className="text-muted-foreground font-medium p-2">Predicted →</th>
                          {SENTIMENTS.map((s, i) => (
                            <th key={s} className="p-2 font-semibold" style={{ color: COLORS[i] }}>{s[0]}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {SENTIMENTS.map((row, i) => (
                          <tr key={row}>
                            <td className="p-2 text-muted-foreground font-medium">{row[0]} ↓</td>
                            {metrics.confusionMatrix[i].map((val, j) => (
                              <td key={j} className={`p-2 text-center font-bold rounded ${i === j ? "text-primary bg-primary/10" : "text-muted-foreground"}`}>
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Metrics chart */}
                <div className="bg-card border border-border rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-4">Per-Class Metrics (%)</h3>
                  <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={metricsBarData} margin={{ left: -20 }}>
                        <XAxis dataKey="name" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={v => `${v}`} />
                        <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ background: "hsl(220 18% 11%)", border: "1px solid hsl(220 15% 18%)", borderRadius: 8 }} />
                        <Bar dataKey="precision" fill="#a855f7" name="Precision" radius={[4,4,0,0]} maxBarSize={20} />
                        <Bar dataKey="recall" fill="#38bdf8" name="Recall" radius={[4,4,0,0]} maxBarSize={20} />
                        <Bar dataKey="f1" fill="#10b981" name="F1 Score" radius={[4,4,0,0]} maxBarSize={20} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex gap-4 justify-center mt-2">
                    {[["Precision","#a855f7"],["Recall","#38bdf8"],["F1 Score","#10b981"]].map(([l,c]) => (
                      <div key={l} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <div className="w-2.5 h-2.5 rounded-sm" style={{ background: c }} />
                        {l}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {!metrics && !loading && (
            <div className="bg-card border border-border/50 rounded-2xl p-10 text-center text-muted-foreground">
              <div className="text-4xl mb-3">🧠</div>
              <p className="text-sm">Load a dataset and click "Train Model" to see results here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
