import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { analyzeText } from "@/lib/naiveBayes";

const STOPWORDS_SAMPLE = new Set([
  "i","me","my","we","you","he","she","it","they","the","a","an","and","or","but",
  "is","are","was","were","be","been","have","has","do","does","did","in","on","at","to","for","of","with"
]);

function tokenize(text: string): string[] {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(w => w.length > 1);
}
function removeStopwords(tokens: string[]): string[] {
  return tokens.filter(t => !STOPWORDS_SAMPLE.has(t));
}
function stem(word: string): string {
  if (word.endsWith("ing") && word.length > 6) return word.slice(0, -3);
  if (word.endsWith("tion") && word.length > 6) return word.slice(0, -4);
  if (word.endsWith("ed") && word.length > 5) return word.slice(0, -2);
  if (word.endsWith("ly") && word.length > 5) return word.slice(0, -2);
  if (word.endsWith("er") && word.length > 5) return word.slice(0, -2);
  if (word.endsWith("s") && word.length > 4 && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

const STAGES = [
  { id: "original", label: "Original Text", icon: "📄", color: "#a855f7" },
  { id: "tokenized", label: "Tokenized", icon: "✂️", color: "#38bdf8" },
  { id: "stopwords", label: "Stop Words Removed", icon: "🚫", color: "#f59e0b" },
  { id: "stemmed", label: "Stemmed", icon: "🌱", color: "#10b981" },
];

export default function PreprocessingPage() {
  const [text, setText] = useState("This amazing product worked perfectly and exceeded all my expectations!");
  const [activeStage, setActiveStage] = useState("original");

  const tokens = tokenize(text);
  const cleaned = removeStopwords(tokens);
  const stemmed = cleaned.map(stem);

  const stageData: Record<string, string[]> = {
    original: text ? [text] : [],
    tokenized: tokens,
    stopwords: cleaned,
    stemmed,
  };

  const removedWords = tokens.filter(t => STOPWORDS_SAMPLE.has(t));

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-2xl p-5"
      >
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2 mb-1">
          <span>🔬</span> Preprocessing Explorer
        </h2>
        <p className="text-sm text-muted-foreground">
          See how raw text is transformed step-by-step before Naive Bayes classification.
        </p>
      </motion.div>

      {/* Input */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card border border-border rounded-2xl p-5"
      >
        <label className="text-sm font-medium text-foreground mb-2 block">Input Text</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-24 bg-muted/40 border border-border rounded-xl p-3 text-sm text-foreground placeholder:text-muted-foreground resize-none outline-none focus:border-primary transition-colors"
          placeholder="Enter text to explore preprocessing..."
        />
      </motion.div>

      {/* Pipeline */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {STAGES.map((stage, i) => (
          <motion.button
            key={stage.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => setActiveStage(stage.id)}
            className={`p-4 rounded-xl border text-left transition-all ${
              activeStage === stage.id
                ? "border-primary/40 bg-primary/10"
                : "border-border bg-card hover:border-border/80"
            }`}
          >
            <div className="text-2xl mb-2">{stage.icon}</div>
            <div className="text-sm font-semibold text-foreground">{stage.label}</div>
            <div className="text-xs text-muted-foreground mt-1">
              {stage.id === "original" ? "1 item" :
               stage.id === "tokenized" ? `${tokens.length} tokens` :
               stage.id === "stopwords" ? `${cleaned.length} tokens` :
               `${stemmed.length} stems`}
            </div>
            {activeStage === stage.id && (
              <motion.div
                layoutId="stageActive"
                className="mt-2 h-0.5 rounded-full"
                style={{ backgroundColor: stage.color }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Pipeline arrows */}
      <div className="flex items-center justify-between px-4">
        {STAGES.map((stage, i) => (
          <div key={stage.id} className="flex items-center">
            <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: stage.color, backgroundColor: stage.color + "30" }} />
            {i < STAGES.length - 1 && <div className="w-16 h-px bg-gradient-to-r from-border to-border mx-1" />}
          </div>
        ))}
      </div>

      {/* Stage output */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="bg-card border border-border rounded-2xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">
              {STAGES.find(s => s.id === activeStage)?.icon} {STAGES.find(s => s.id === activeStage)?.label}
            </h3>
            <span className="text-xs text-muted-foreground">
              {stageData[activeStage].length} {activeStage === "original" ? "text" : "tokens"}
            </span>
          </div>

          {activeStage === "original" ? (
            <div className="bg-muted/40 rounded-xl p-4 border border-border/50">
              <p className="text-sm text-foreground leading-relaxed">{text || "(empty)"}</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {stageData[activeStage].map((token, i) => (
                <motion.span
                  key={`${token}-${i}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="px-3 py-1.5 rounded-lg text-sm font-mono font-medium border"
                  style={{
                    backgroundColor: (STAGES.find(s => s.id === activeStage)?.color ?? "#a855f7") + "15",
                    borderColor: (STAGES.find(s => s.id === activeStage)?.color ?? "#a855f7") + "30",
                    color: STAGES.find(s => s.id === activeStage)?.color ?? "#a855f7",
                  }}
                >
                  {token}
                </motion.span>
              ))}
              {stageData[activeStage].length === 0 && (
                <p className="text-sm text-muted-foreground italic">No tokens remaining</p>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Stop words removed */}
      {removedWords.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card border border-border rounded-2xl p-5"
        >
          <h3 className="text-sm font-semibold text-foreground mb-3">🚫 Removed Stop Words</h3>
          <div className="flex flex-wrap gap-2">
            {removedWords.map((word, i) => (
              <span key={i} className="px-3 py-1 rounded-full text-xs bg-muted text-muted-foreground border border-border line-through">
                {word}
              </span>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            These common words are removed as they carry no sentiment signal.
          </p>
        </motion.div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Original Words", value: text.split(/\s+/).filter(Boolean).length, color: "#a855f7" },
          { label: "Tokens", value: tokens.length, color: "#38bdf8" },
          { label: "After Stopwords", value: cleaned.length, color: "#f59e0b" },
          { label: "Stems", value: stemmed.length, color: "#10b981" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + i * 0.05 }}
            className="bg-card border border-border rounded-xl p-4 text-center"
          >
            <div className="text-2xl font-black" style={{ color: stat.color }}>{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
