import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { analyzeText, SAMPLE_REVIEWS, type AnalysisResult } from "@/lib/naiveBayes";
import SentimentBadge from "@/components/SentimentBadge";
import ProbabilityChart from "@/components/ProbabilityChart";

const CATEGORY_ICONS: Record<string, string> = {
  "Movie Review": "🎬",
  "Product Review": "📦",
  "General Text": "💬",
};

export default function HomePage() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Movie Review");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [sampleType, setSampleType] = useState<"positive" | "negative" | "neutral">("positive");
  const resultRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 600));
    const r = analyzeText(text);
    setResult(r);
    setLoading(false);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 100);
  };

  const loadSample = () => {
    const samples = SAMPLE_REVIEWS[sampleType];
    setText(samples[Math.floor(Math.random() * samples.length)]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl border border-border bg-card p-6"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 pointer-events-none" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-xl">
              🧠
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Review Analysis System</h1>
              <p className="text-sm text-muted-foreground">
                Sentiment Classification using Naive Bayes · P(C|X) ∝ P(X|C) × P(C)
              </p>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            {["Total Analyzed", "Accuracy", "Model"].map((label, i) => (
              <div key={label} className="bg-muted/40 rounded-lg px-4 py-2 flex-1 text-center border border-border/50">
                <div className="text-lg font-bold text-primary">
                  {i === 0 ? "∞" : i === 1 ? "87.3%" : "MNB"}
                </div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Input Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="xl:col-span-2 space-y-4"
        >
          <div className="bg-card border border-border rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                <span>✍️</span> Input Review
              </h2>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="text-sm bg-muted border border-border rounded-lg px-3 py-1.5 text-foreground outline-none focus:border-primary transition-colors"
              >
                {Object.keys(CATEGORY_ICONS).map((c) => (
                  <option key={c} value={c}>{CATEGORY_ICONS[c]} {c}</option>
                ))}
              </select>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter your review text here... (e.g., 'This product is absolutely amazing! The quality exceeded all my expectations.')"
              className="w-full h-40 bg-muted/40 border border-border rounded-xl p-4 text-sm text-foreground placeholder:text-muted-foreground resize-none outline-none focus:border-primary transition-colors leading-relaxed"
            />
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-muted-foreground">
                {text.trim().split(/\s+/).filter(Boolean).length} words · {text.length} chars
              </span>
              <motion.button
                onClick={handleAnalyze}
                disabled={!text.trim() || loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all glow-purple"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing...
                  </span>
                ) : (
                  "⚡ Analyze Sentiment"
                )}
              </motion.button>
            </div>
          </div>

          {/* Result */}
          <AnimatePresence>
            {result && (
              <motion.div
                ref={resultRef}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className="bg-card border border-border rounded-2xl p-5 space-y-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-foreground">Analysis Result</h2>
                  <span className="text-xs text-muted-foreground">
                    {result.processingTime.toFixed(1)}ms
                  </span>
                </div>

                {/* Main result */}
                <div className="flex items-center gap-5 p-4 rounded-xl bg-muted/40 border border-border/50">
                  <div className="text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
                      className="text-5xl font-black mb-2"
                      style={{
                        color:
                          result.sentiment === "Positive" ? "#10b981"
                          : result.sentiment === "Negative" ? "#f87171"
                          : "#38bdf8",
                      }}
                    >
                      {result.sentiment === "Positive" ? "😊" : result.sentiment === "Negative" ? "😞" : "😐"}
                    </motion.div>
                    <SentimentBadge sentiment={result.sentiment} size="lg" />
                  </div>
                  <div className="flex-1 space-y-3">
                    {[
                      { label: "Confidence Score", value: `${result.confidence.toFixed(1)}%`, icon: "🎯" },
                      { label: "Word Count", value: `${result.wordCount} words`, icon: "📝" },
                      { label: "Key Tokens", value: `${result.cleanedTokens.length} tokens`, icon: "🔤" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                          <span>{item.icon}</span> {item.label}
                        </span>
                        <span className="text-sm font-bold text-foreground">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Confidence bar */}
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground">Confidence Level</span>
                    <span className="font-bold text-foreground">{result.confidence.toFixed(1)}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background:
                          result.sentiment === "Positive"
                            ? "linear-gradient(90deg, #059669, #10b981)"
                            : result.sentiment === "Negative"
                            ? "linear-gradient(90deg, #dc2626, #f87171)"
                            : "linear-gradient(90deg, #0284c7, #38bdf8)",
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${result.confidence}%` }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Key words */}
                {result.keyWords.length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Detected Sentiment Keywords</p>
                    <div className="flex flex-wrap gap-1.5">
                      {result.keyWords.map((word) => (
                        <span
                          key={word}
                          className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary/15 text-primary border border-primary/20"
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Probability chart */}
                <ProbabilityChart
                  positive={result.probabilities.positive}
                  neutral={result.probabilities.neutral}
                  negative={result.probabilities.negative}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Right Panel - Quick Examples */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="space-y-4"
        >
          <div className="bg-card border border-border rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <span>📋</span> Quick Examples
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Select Type</label>
                <select
                  value={sampleType}
                  onChange={(e) => setSampleType(e.target.value as any)}
                  className="w-full text-sm bg-muted border border-border rounded-lg px-3 py-2 text-foreground outline-none focus:border-primary transition-colors"
                >
                  <option value="positive">😊 Positive Review</option>
                  <option value="negative">😞 Negative Review</option>
                  <option value="neutral">😐 Neutral Review</option>
                </select>
              </div>
              <motion.button
                onClick={loadSample}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 rounded-xl bg-muted border border-border text-sm font-medium text-foreground hover:border-primary/50 transition-all"
              >
                Load Example
              </motion.button>
            </div>
          </div>

          {/* Stats Cards */}
          {[
            { title: "Algorithm", value: "Multinomial NB", sub: "Naive Bayes Classifier", color: "#a855f7" },
            { title: "Classes", value: "3 Sentiments", sub: "Positive · Neutral · Negative", color: "#10b981" },
            { title: "Theorem", value: "P(C|X)", sub: "Bayesian Posterior", color: "#38bdf8" },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="bg-card border border-border rounded-xl p-4 card-hover"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-10 rounded-full flex-shrink-0" style={{ backgroundColor: card.color }} />
                <div>
                  <p className="text-xs text-muted-foreground">{card.title}</p>
                  <p className="text-base font-bold text-foreground">{card.value}</p>
                  <p className="text-xs text-muted-foreground">{card.sub}</p>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Live status */}
          <div className="bg-card border border-emerald-500/20 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-emerald-400">Model Active</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Multinomial Naive Bayes classifier running locally. No internet required.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
