import { motion } from "framer-motion";

const sections = [
  {
    icon: "🧠",
    title: "What is Naive Bayes?",
    color: "#a855f7",
    content: `Naive Bayes is a probabilistic machine learning classifier based on Bayes' Theorem. 
    It is called "Naive" because it assumes that all features (words) in a document are independent of each other — 
    a simplification that works surprisingly well in practice, especially for text classification tasks like sentiment analysis.
    
    Despite its simplicity, Naive Bayes is fast, scalable, and often outperforms more complex models on text data.`,
  },
  {
    icon: "📐",
    title: "Bayes' Theorem",
    color: "#38bdf8",
    content: `Bayes' Theorem describes the probability of a hypothesis given evidence:

    P(C|X) = P(X|C) × P(C) / P(X)

    Where:
    • P(C|X) — Posterior: probability of class C given features X
    • P(X|C) — Likelihood: probability of seeing features X given class C
    • P(C)   — Prior: probability of class C before seeing any features
    • P(X)   — Evidence: probability of features X (normalizing constant)
    
    Since P(X) is constant for all classes, we simplify to:
    P(C|X) ∝ P(X|C) × P(C)`,
  },
  {
    icon: "📦",
    title: "Multinomial Naive Bayes for Text",
    color: "#10b981",
    content: `For text classification, we use the Multinomial variant which models word frequencies:

    P(X|C) = ∏ P(xᵢ|C)^fᵢ

    For a review with features [word₁, word₂, ..., wordₙ]:
    P(C|review) ∝ P(C) × P(word₁|C) × P(word₂|C) × ... × P(wordₙ|C)

    Log-likelihood (for numerical stability):
    log P(C|review) = log P(C) + Σ fᵢ × log P(wordᵢ|C)

    Using Laplace smoothing to handle unseen words:
    P(wordᵢ|C) = (count(wordᵢ, C) + 1) / (count(C) + |V|)`,
  },
  {
    icon: "⚙️",
    title: "Preprocessing Pipeline",
    color: "#f59e0b",
    content: `Before classification, text goes through a standard NLP pipeline:

    1. Text Cleaning — Remove punctuation, special characters, URLs
    2. Lowercasing — Normalize case ("Amazing" → "amazing")
    3. Tokenization — Split text into individual words/tokens
    4. Stop Word Removal — Remove common words with no sentiment value (the, is, are, ...)
    5. Stemming/Lemmatization — Reduce words to root form ("running" → "run")

    This pipeline reduces noise and improves classification accuracy by focusing only on meaningful words.`,
  },
  {
    icon: "✅",
    title: "Why Naive Bayes for Sentiment?",
    color: "#f87171",
    content: `Naive Bayes is ideal for sentiment analysis because:

    ✔ Fast Training — Computes probability tables, no gradient descent needed
    ✔ Fast Inference — Just table lookups during prediction
    ✔ Works Well with Small Data — Doesn't require huge datasets
    ✔ Handles High-Dimensional Data — Thousands of word features efficiently
    ✔ Interpretable — You can inspect P(word|class) to see why a prediction was made
    ✔ Baseline Accuracy — Often 70-90% on standard sentiment benchmarks
    ✔ Fully Offline — No internet required, runs locally on CPU`,
  },
  {
    icon: "📊",
    title: "Evaluation Metrics",
    color: "#a855f7",
    content: `Model performance is measured using:

    Accuracy = (TP + TN) / (TP + TN + FP + FN)
    
    Precision = TP / (TP + FP)  — Of predicted positives, how many are correct?
    Recall = TP / (TP + FN)     — Of actual positives, how many did we find?
    F1 Score = 2 × (Precision × Recall) / (Precision + Recall)
    
    Confusion Matrix shows predictions vs. actual labels across all classes.
    Typical Naive Bayes accuracy on sentiment tasks: 80-90%.`,
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card p-6"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
        <div className="relative text-center">
          <div className="text-5xl mb-3">📚</div>
          <h2 className="text-2xl font-black text-foreground mb-2">Naive Bayes & Bayesian Theory</h2>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            A complete guide to how Bayesian Probability Theorem powers sentiment classification in this system.
            Perfect for your college viva presentation!
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 border border-primary/20">
            <span className="text-primary font-bold font-mono text-sm">P(C|X) ∝ P(X|C) × P(C)</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {sections.map((section, i) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-card border border-border rounded-2xl p-5 card-hover"
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl border flex-shrink-0"
                style={{ backgroundColor: section.color + "20", borderColor: section.color + "40" }}
              >
                {section.icon}
              </div>
              <h3 className="text-base font-bold text-foreground">{section.title}</h3>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line font-mono bg-muted/30 rounded-xl p-4 border border-border/50">
              {section.content}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Comparison table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-card border border-border rounded-2xl p-5"
      >
        <h3 className="text-base font-bold text-foreground mb-4">🏆 Algorithm Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-3 text-muted-foreground font-medium">Algorithm</th>
                <th className="text-center p-3 text-muted-foreground font-medium">Speed</th>
                <th className="text-center p-3 text-muted-foreground font-medium">Accuracy</th>
                <th className="text-center p-3 text-muted-foreground font-medium">Interpretable</th>
                <th className="text-center p-3 text-muted-foreground font-medium">Offline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {[
                { name: "Naive Bayes ← This System", speed: "⚡⚡⚡", acc: "80-90%", interp: "✅", offline: "✅", highlight: true },
                { name: "Logistic Regression", speed: "⚡⚡", acc: "82-88%", interp: "✅", offline: "✅", highlight: false },
                { name: "SVM", speed: "⚡", acc: "85-92%", interp: "❌", offline: "✅", highlight: false },
                { name: "BERT / Transformers", speed: "🐢", acc: "90-95%", interp: "❌", offline: "⚠️", highlight: false },
              ].map((row) => (
                <tr key={row.name} className={row.highlight ? "bg-primary/5" : ""}>
                  <td className={`p-3 font-medium ${row.highlight ? "text-primary" : "text-foreground"}`}>{row.name}</td>
                  <td className="p-3 text-center">{row.speed}</td>
                  <td className="p-3 text-center text-muted-foreground">{row.acc}</td>
                  <td className="p-3 text-center">{row.interp}</td>
                  <td className="p-3 text-center">{row.offline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* References */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-muted/30 rounded-2xl p-5 border border-border/50 text-center"
      >
        <p className="text-xs text-muted-foreground">
          College Mini Project · Review Analysis System · Sentiment Classification using Naive Bayes (Bayesian Probability Theorem) · 2024
        </p>
      </motion.div>
    </div>
  );
}
