# 🧠 Review Analysis System
### Sentiment Classification using Naive Bayes (Bayesian Probability Theorem)
#### College Mini Project — Fully Offline Web Application

---

<div align="center">

![Status](https://img.shields.io/badge/Status-Active-brightgreen)
![Offline](https://img.shields.io/badge/Mode-Fully%20Offline-blue)
![Tech](https://img.shields.io/badge/Tech-React%20%2B%20Vite-purple)
![Algorithm](https://img.shields.io/badge/Algorithm-Naive%20Bayes-orange)

</div>

---

## 📖 What is This?

A **highly graphical, dark-themed dashboard** that classifies text reviews as Positive, Negative, or Neutral using the **Multinomial Naive Bayes** algorithm, powered by **Bayesian Probability Theorem**:

```
P(C|X) ∝ P(X|C) × P(C)
```

Everything runs **100% locally in your browser** — no internet required after setup.

---

## ✨ Features

| Page | What it does |
|------|-------------|
| **Home & Quick Predict** | Type any review → get instant sentiment with confidence score + Bayesian probability chart |
| **Preprocessing Explorer** | See text transform step-by-step: tokenize → stop words → stemming |
| **Batch Analysis** | Paste/upload a CSV of reviews → analyze all at once → download results |
| **Train & Evaluate** | Upload a dataset → train the model → view accuracy, confusion matrix, F1 score |
| **Model Insights** | Word clouds, weight charts, class likelihood radar visualization |
| **Naive Bayes Theory** | Full academic explanation + algorithm comparison table for viva |

---

## 🚀 Quick Start

See **[docs/SETUP.md](docs/SETUP.md)** for the complete step-by-step setup guide.

**Summary:**
```bash
# 1. Install Node.js from https://nodejs.org
# 2. Install pnpm
npm install -g pnpm

# 3. Install dependencies
pnpm install

# 4. Run the app
pnpm --filter @workspace/review-analysis run dev

# 5. Open browser → http://localhost:5173
```

---

## 📁 Project Structure

```
/
├── artifacts/
│   └── review-analysis/        ← Main web application
│       ├── src/
│       │   ├── pages/          ← All 6 dashboard pages
│       │   ├── components/     ← Reusable UI components
│       │   └── lib/            ← Naive Bayes engine (naiveBayes.ts)
│       ├── package.json
│       └── vite.config.ts
├── docs/
│   ├── SETUP.md                ← Full setup guide (READ THIS)
│   ├── TROUBLESHOOTING.md      ← Common errors & fixes
│   └── COLLEGE_PRESENTATION.md ← Viva talking points
├── README.md                   ← This file
└── pnpm-workspace.yaml
```

---

## 🎓 For College Viva

Key talking points:
- **Algorithm**: Multinomial Naive Bayes
- **Theorem**: P(C|X) ∝ P(X|C) × P(C)
- **Preprocessing**: Tokenization → Stop Word Removal → Stemming
- **Evaluation**: Accuracy, Precision, Recall, F1 Score, Confusion Matrix
- **Why Naive Bayes?**: Fast, interpretable, works offline, great for text

See **[docs/COLLEGE_PRESENTATION.md](docs/COLLEGE_PRESENTATION.md)** for full viva preparation.

---

## 📄 License

MIT — Free to use for educational purposes.
