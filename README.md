# 🧠 Review Analysis System
### Sentiment Classification using Naive Bayes (Bayesian Probability Theorem)
#### College Mini Project — Fully Offline Web Application

---

<div align="center">

![Status](https://img.shields.io/badge/Status-Active-brightgreen)
![Offline](https://img.shields.io/badge/Mode-Fully%20Offline-blue)
![React](https://img.shields.io/badge/React-18-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6)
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

See **[docs/SETUP.md](docs/SETUP.md)** for the complete step-by-step guide.

```bash
# 1. Install Node.js → https://nodejs.org  (choose LTS)

# 2. Install pnpm (package manager)
npm install -g pnpm

# 3. Install project dependencies
pnpm install

# 4. Start the app
pnpm --filter @workspace/review-analysis run dev

# 5. Open your browser
#    → http://localhost:5173
```

---

## 🧰 Tech Stack at a Glance

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Language** | TypeScript 5.9 | All application code |
| **Language** | CSS3 | Custom animations & keyframes |
| **UI Framework** | React 18 | Component-based interface |
| **Build Tool** | Vite 5 | Dev server + production bundler |
| **Styling** | Tailwind CSS 4 | Utility-first styling |
| **Animations** | Framer Motion | Spring physics, page transitions, particle effects |
| **Charts** | Recharts 2 | Bar, Pie, Radar, and Line charts |
| **UI Primitives** | Radix UI | Accessible dropdowns, dialogs, tabs |
| **Icons** | Lucide React | SVG icon library |
| **Routing** | Wouter | Lightweight client-side routing |
| **State** | TanStack React Query | Async state management |
| **Validation** | Zod | Runtime type validation |
| **ML Engine** | Custom (TypeScript) | Hand-written Naive Bayes classifier |
| **Package Manager** | pnpm 9 | Dependency & monorepo management |

> See **[docs/TECH_STACK.md](docs/TECH_STACK.md)** for the complete breakdown of every library, why it was chosen, and how it is used.

---

## 📁 Project Structure

```
/
├── artifacts/
│   └── review-analysis/           ← Main web application
│       ├── src/
│       │   ├── pages/             ← 6 dashboard pages
│       │   │   ├── HomePage.tsx
│       │   │   ├── PreprocessingPage.tsx
│       │   │   ├── BatchPage.tsx
│       │   │   ├── TrainPage.tsx
│       │   │   ├── InsightsPage.tsx
│       │   │   └── AboutPage.tsx
│       │   ├── components/        ← Reusable UI components
│       │   │   ├── Sidebar.tsx
│       │   │   ├── SentimentBadge.tsx
│       │   │   └── ProbabilityChart.tsx
│       │   ├── lib/
│       │   │   └── naiveBayes.ts  ← Core ML engine (Bayesian classifier)
│       │   ├── App.tsx
│       │   ├── index.css          ← Global styles + animations
│       │   └── main.tsx
│       ├── package.json           ← App dependencies
│       └── vite.config.ts         ← Vite configuration
│
├── docs/                          ← All documentation
│   ├── SETUP.md                   ← Step-by-step setup guide ← START HERE
│   ├── TECH_STACK.md              ← Full list of languages & libraries
│   ├── TROUBLESHOOTING.md         ← Common errors & fixes
│   └── COLLEGE_PRESENTATION.md   ← Viva questions & answers
│
├── README.md                      ← This file
└── pnpm-workspace.yaml            ← Monorepo configuration
```

---

## 📚 Documentation

| File | Description |
|------|-------------|
| [docs/SETUP.md](docs/SETUP.md) | Full setup guide — install Node.js, pnpm, run the app |
| [docs/TECH_STACK.md](docs/TECH_STACK.md) | Every language, library & tool with explanations |
| [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) | Common errors and how to fix them |
| [docs/COLLEGE_PRESENTATION.md](docs/COLLEGE_PRESENTATION.md) | Viva prep — Q&A, demo script, algorithm explanation |

---

## 🎓 For College Viva

Key talking points:
- **Algorithm**: Multinomial Naive Bayes
- **Theorem**: P(C|X) ∝ P(X|C) × P(C)
- **Preprocessing**: Tokenization → Stop Word Removal → Stemming
- **Evaluation**: Accuracy, Precision, Recall, F1 Score, Confusion Matrix
- **Why Naive Bayes?**: Fast, interpretable, works fully offline, great baseline for text classification

See **[docs/COLLEGE_PRESENTATION.md](docs/COLLEGE_PRESENTATION.md)** for the full viva preparation guide.

---

## 📄 License

MIT — Free to use for educational purposes.
