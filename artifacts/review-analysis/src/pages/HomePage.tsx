import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { analyzeText, SAMPLE_REVIEWS, type AnalysisResult } from "@/lib/naiveBayes";
import SentimentBadge from "@/components/SentimentBadge";
import ProbabilityChart from "@/components/ProbabilityChart";

const CATEGORIES = ["Movie Review", "Product Review", "General Text"];
const CAT_ICONS: Record<string, string> = {
  "Movie Review": "🎬",
  "Product Review": "📦",
  "General Text": "💬",
};

function StatCard({ label, value, sub, color, delay }: { label: string; value: string; sub: string; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="relative overflow-hidden rounded-xl p-4 hover-lift"
      style={{
        background: `linear-gradient(135deg, ${color}10, ${color}05)`,
        border: `1px solid ${color}25`,
      }}
    >
      {/* Corner glow */}
      <div className="absolute top-0 right-0 w-16 h-16 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${color}20 0%, transparent 70%)`, transform: "translate(30%, -30%)" }}
      />
      <motion.div
        className="text-2xl font-black mb-0.5"
        style={{ color }}
        animate={{ textShadow: [`0 0 8px ${color}40`, `0 0 20px ${color}60`, `0 0 8px ${color}40`] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        {value}
      </motion.div>
      <div className="text-xs font-semibold text-foreground">{label}</div>
      <div className="text-[10px] text-muted-foreground mt-0.5">{sub}</div>
    </motion.div>
  );
}

function WaveForm({ active }: { active: boolean }) {
  return (
    <div className="flex items-center gap-0.5 h-5">
      {[0.4, 0.7, 1, 0.8, 0.5, 0.9, 0.6, 1, 0.7, 0.4].map((h, i) => (
        <motion.div
          key={i}
          className="w-0.5 rounded-full bg-primary"
          style={{ height: `${h * 100}%` }}
          animate={active ? {
            scaleY: [h, 1, h * 0.4, 0.9, h],
            opacity: [0.5, 1, 0.6, 1, 0.5],
          } : { scaleY: h * 0.3, opacity: 0.3 }}
          transition={{ duration: 0.8 + i * 0.05, delay: i * 0.06, repeat: active ? Infinity : 0, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function NeuralIcon() {
  return (
    <motion.div className="relative w-12 h-12" animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
      <div className="absolute inset-0 rounded-full border border-primary/20" />
      <div className="absolute inset-1 rounded-full border border-accent/15" />
      <div className="absolute inset-0 flex items-center justify-center text-xl">🧠</div>
      {[0, 90, 180, 270].map((deg, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-primary"
          style={{
            top: "50%",
            left: "50%",
            marginTop: -3,
            marginLeft: -3,
            transformOrigin: "3px 3px",
            transform: `rotate(${deg}deg) translateX(22px)`,
            boxShadow: "0 0 6px hsl(265,85%,72%)",
          }}
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.3, 0.8] }}
          transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
        />
      ))}
    </motion.div>
  );
}

export default function HomePage() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Movie Review");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [sampleType, setSampleType] = useState<"positive" | "negative" | "neutral">("positive");
  const [focused, setFocused] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    await new Promise(r => setTimeout(r, 700));
    setResult(analyzeText(text));
    setLoading(false);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 120);
  };

  const loadSample = () => setText(SAMPLE_REVIEWS[sampleType][Math.floor(Math.random() * 3)]);

  const sentColor = result
    ? result.sentiment === "Positive" ? "#10b981"
    : result.sentiment === "Negative" ? "#f87171"
    : "#38bdf8"
    : null;

  return (
    <div className="space-y-5">

      {/* ── Hero Banner ── */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl border"
        style={{
          background: "linear-gradient(135deg, hsla(265,85%,72%,0.1) 0%, hsla(220,22%,9%,0.9) 40%, hsla(195,100%,60%,0.06) 100%)",
          borderColor: "hsla(265,85%,72%,0.25)",
          boxShadow: "0 0 40px hsla(265,85%,72%,0.08), inset 0 0 40px hsla(265,85%,72%,0.03)",
        }}
      >
        {/* Animated gradient lines */}
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, hsla(265,85%,72%,0.6), hsla(195,100%,60%,0.4), transparent)" }}
        />
        <motion.div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, hsla(265,85%,72%,0.8), transparent)", backgroundSize: "200% 100%" }}
          animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />

        <div className="relative p-6 flex items-center gap-5">
          <NeuralIcon />
          <div className="flex-1">
            <h1 className="text-xl font-black text-foreground">
              Review <span className="shimmer-text">Analysis System</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Sentiment Classification using <span className="text-primary font-semibold">Naive Bayes</span> · Bayesian Probability Theorem
            </p>
            <div className="flex items-center gap-3 mt-3">
              <WaveForm active={loading} />
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                {loading ? "Processing..." : "Ready"}
              </span>
            </div>
          </div>
          <div className="hidden md:grid grid-cols-3 gap-2">
            {[
              { v: "MNB", l: "Algorithm", c: "#a855f7" },
              { v: "87.3%", l: "Accuracy",  c: "#10b981" },
              { v: "3 cls", l: "Classes",   c: "#38bdf8" },
            ].map(s => (
              <div key={s.l} className="text-center px-4 py-2 rounded-xl border"
                style={{ borderColor: `${s.c}25`, background: `${s.c}10` }}
              >
                <div className="text-sm font-black" style={{ color: s.c }}>{s.v}</div>
                <div className="text-[10px] text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* ── Input + Result ── */}
        <div className="xl:col-span-2 space-y-4">

          {/* Input card */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="relative overflow-hidden rounded-2xl border transition-all duration-300"
            style={{
              background: "hsla(220,22%,9%,0.8)",
              borderColor: focused ? "hsla(265,85%,72%,0.35)" : "hsla(220,18%,18%,0.8)",
              boxShadow: focused ? "0 0 32px hsla(265,85%,72%,0.1), inset 0 0 32px hsla(265,85%,72%,0.03)" : "none",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-5 pb-0">
              <div className="flex items-center gap-2">
                <span className="text-primary text-sm">✍️</span>
                <span className="text-sm font-bold text-foreground">Input Review</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border/50 bg-muted/30 cursor-pointer">
                  <span className="text-sm">{CAT_ICONS[category]}</span>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="text-xs bg-transparent text-foreground outline-none cursor-pointer"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Textarea */}
            <div className="p-4">
              <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="Enter your review here… e.g. 'This product is absolutely amazing! The quality exceeded all my expectations.'"
                className="w-full h-36 bg-muted/20 rounded-xl p-4 text-sm text-foreground placeholder:text-muted-foreground/60 resize-none outline-none leading-relaxed transition-all"
                style={{ border: "1px solid hsla(220,18%,20%,0.6)" }}
              />

              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-muted-foreground font-mono">
                    {text.trim().split(/\s+/).filter(Boolean).length} words · {text.length} chars
                  </span>
                  {text.length > 0 && (
                    <button
                      onClick={() => { setText(""); setResult(null); }}
                      className="text-[10px] text-muted-foreground hover:text-red-400 transition-colors"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <motion.button
                  onClick={handleAnalyze}
                  disabled={!text.trim() || loading}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative overflow-hidden px-6 py-2.5 rounded-xl font-bold text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed btn-gradient"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <motion.span
                        className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                      />
                      Analyzing…
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">⚡ Analyze Sentiment</span>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* ── Result Panel ── */}
          <AnimatePresence>
            {result && (
              <motion.div
                ref={resultRef}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ type: "spring", stiffness: 220, damping: 28 }}
                className="relative overflow-hidden rounded-2xl border"
                style={{
                  background: "hsla(220,22%,9%,0.9)",
                  borderColor: `${sentColor}35`,
                  boxShadow: `0 0 40px ${sentColor}12, 0 8px 32px hsla(0,0%,0%,0.3), inset 0 0 30px ${sentColor}05`,
                }}
              >
                {/* Top glow line */}
                <div className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${sentColor}60, transparent)` }}
                />

                <div className="p-5 space-y-5">
                  {/* Result header */}
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                      <span style={{ color: sentColor! }}>◈</span> Analysis Complete
                    </h3>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      {result.processingTime.toFixed(1)}ms · Naive Bayes
                    </span>
                  </div>

                  {/* Main sentiment display */}
                  <div className="flex items-center gap-4 p-4 rounded-xl border"
                    style={{
                      background: `linear-gradient(135deg, ${sentColor}10, ${sentColor}05)`,
                      borderColor: `${sentColor}25`,
                    }}
                  >
                    {/* Big emoji */}
                    <motion.div
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                      className="text-5xl flex-shrink-0 select-none"
                      style={{ filter: `drop-shadow(0 0 16px ${sentColor}60)` }}
                    >
                      {result.sentiment === "Positive" ? "😊" : result.sentiment === "Negative" ? "😞" : "😐"}
                    </motion.div>

                    <div className="flex-1 space-y-2.5">
                      <SentimentBadge sentiment={result.sentiment} size="xl" />

                      {/* Metrics grid */}
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        {[
                          { l: "Confidence", v: `${result.confidence.toFixed(1)}%`, c: sentColor! },
                          { l: "Word Count",  v: `${result.wordCount}`,              c: "#a855f7" },
                          { l: "Tokens",      v: `${result.cleanedTokens.length}`,   c: "#38bdf8" },
                        ].map(m => (
                          <motion.div
                            key={m.l}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-center p-2 rounded-lg"
                            style={{ background: `${m.c}10`, border: `1px solid ${m.c}20` }}
                          >
                            <div className="text-base font-black" style={{ color: m.c }}>{m.v}</div>
                            <div className="text-[9px] text-muted-foreground uppercase tracking-wider">{m.l}</div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Confidence bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground font-semibold">Confidence Level</span>
                      <motion.span
                        className="font-black"
                        style={{ color: sentColor! }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        {result.confidence.toFixed(1)}%
                      </motion.span>
                    </div>
                    <div className="relative h-3 rounded-full overflow-hidden"
                      style={{ background: `${sentColor}15` }}
                    >
                      <motion.div
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${sentColor}88, ${sentColor})`,
                          boxShadow: `0 0 16px ${sentColor}80`,
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidence}%` }}
                        transition={{ duration: 1.3, ease: "easeOut" }}
                      />
                      <motion.div
                        className="absolute inset-y-0 left-0 rounded-full pointer-events-none"
                        style={{
                          width: `${result.confidence}%`,
                          background: `linear-gradient(90deg, transparent, white, transparent)`,
                          backgroundSize: "200% 100%",
                          opacity: 0.25,
                        }}
                        animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                      />
                    </div>
                  </div>

                  {/* Keywords */}
                  {result.keyWords.length > 0 && (
                    <div>
                      <p className="text-xs text-muted-foreground font-semibold mb-2">⚑ Detected Sentiment Keywords</p>
                      <div className="flex flex-wrap gap-1.5">
                        {result.keyWords.map((word, i) => (
                          <motion.span
                            key={word}
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 20 }}
                            className="token-chip px-2.5 py-1 rounded-full text-xs font-bold border cursor-default"
                            style={{
                              background: `${sentColor}15`,
                              borderColor: `${sentColor}35`,
                              color: sentColor!,
                              boxShadow: `0 0 8px ${sentColor}20`,
                            }}
                          >
                            {word}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Probability chart */}
                  <div className="pt-2 border-t border-border/40">
                    <ProbabilityChart
                      positive={result.probabilities.positive}
                      neutral={result.probabilities.neutral}
                      negative={result.probabilities.negative}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty state */}
          <AnimatePresence>
            {!result && !loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-dashed border-border/40 p-10 text-center"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="text-4xl mb-3 opacity-40"
                >
                  📊
                </motion.div>
                <p className="text-sm text-muted-foreground/60">Results will appear here after analysis</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Right Panel ── */}
        <div className="space-y-4">

          {/* Quick examples card */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-2xl border border-border/60 overflow-hidden"
            style={{ background: "hsla(220,22%,9%,0.8)" }}
          >
            <div className="px-5 pt-5 pb-4 border-b border-border/40">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span>📋</span> Quick Examples
              </h3>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1.5 block">
                  Sentiment Type
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["positive", "negative", "neutral"] as const).map(t => (
                    <button
                      key={t}
                      onClick={() => setSampleType(t)}
                      className="py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
                      style={sampleType === t ? {
                        background: t === "positive" ? "#10b98120" : t === "negative" ? "#f8717120" : "#38bdf820",
                        color: t === "positive" ? "#10b981" : t === "negative" ? "#f87171" : "#38bdf8",
                        border: `1px solid ${t === "positive" ? "#10b98140" : t === "negative" ? "#f8717140" : "#38bdf840"}`,
                      } : {
                        background: "hsla(220,18%,13%,0.6)",
                        color: "hsl(215,20%,55%)",
                        border: "1px solid hsla(220,18%,20%,0.5)",
                      }}
                    >
                      {t === "positive" ? "😊" : t === "negative" ? "😞" : "😐"}
                    </button>
                  ))}
                </div>
              </div>
              <motion.button
                onClick={loadSample}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-2.5 rounded-xl text-sm font-semibold text-foreground transition-all border border-border/60 hover:border-primary/30 hover:bg-primary/5"
              >
                Load Example →
              </motion.button>
            </div>
          </motion.div>

          {/* Info stat cards */}
          <StatCard label="Algorithm" value="MNB" sub="Multinomial Naive Bayes" color="#a855f7" delay={0.2} />
          <StatCard label="Classes" value="3 Sentiments" sub="Pos · Neu · Neg" color="#10b981" delay={0.25} />
          <StatCard label="Theorem" value="P(C|X)" sub="∝ P(X|C) × P(C)" color="#38bdf8" delay={0.3} />

          {/* Live model pulse */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="rounded-xl border p-4 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, hsla(142,71%,50%,0.06), hsla(142,71%,50%,0.02))",
              borderColor: "hsla(142,71%,50%,0.2)",
            }}
          >
            {/* Scan line */}
            <motion.div
              className="absolute left-0 right-0 h-px pointer-events-none"
              style={{ background: "linear-gradient(90deg, transparent, #10b98150, transparent)" }}
              animate={{ top: ["0%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <div className="flex items-center gap-2 mb-2">
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <motion.div className="absolute inset-0 rounded-full bg-emerald-500"
                  animate={{ scale: [1, 2.8], opacity: [0.8, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Model Active</span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Fully offline · No internet required · Runs on your device
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
