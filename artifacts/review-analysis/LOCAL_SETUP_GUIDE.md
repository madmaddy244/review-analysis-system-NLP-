# Review Analysis System — Local Setup Guide
## Running on Your PC (Windows / Mac / Linux)

---

## Prerequisites

Install these once on your PC:

| Tool | Download |
|------|----------|
| **Node.js v18+** | https://nodejs.org (choose LTS version) |
| **pnpm** | After Node.js: run `npm install -g pnpm` in terminal |
| **Git** (optional) | https://git-scm.com |

---

## Step 1 — Download the Project

Either download the ZIP from Replit, or clone:
```
git clone <your-replit-repo-url>
cd <project-folder>
```

---

## Step 2 — Install Dependencies

Open a terminal in the project root folder and run:
```
pnpm install
```

This downloads all required packages. Takes 1-2 minutes the first time.

---

## Step 3 — Run the App

```
pnpm --filter @workspace/review-analysis run dev
```

You will see output like:
```
  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

---

## Step 4 — Open in Browser

Open your browser and go to:
```
http://localhost:5173
```

The Review Analysis System dashboard will open immediately!

---

## Features Available Locally

| Feature | Works Offline |
|---------|--------------|
| Sentiment Analysis (Positive/Negative/Neutral) | ✅ Yes |
| Bayesian Probability Charts | ✅ Yes |
| Preprocessing Explorer | ✅ Yes |
| Batch CSV Analysis | ✅ Yes |
| Model Training Simulator | ✅ Yes |
| Model Insights & Word Charts | ✅ Yes |
| Naive Bayes Theory Guide | ✅ Yes |

**100% offline — no internet needed after install!**

---

## Stopping the App

Press `Ctrl+C` in the terminal.

---

## Troubleshooting

**"command not found: pnpm"** → Run `npm install -g pnpm` first

**Port already in use** → Change the port:
```
pnpm --filter @workspace/review-analysis run dev -- --port 3000
```
Then open http://localhost:3000

**Blank page** → Hard-refresh the browser: `Ctrl+Shift+R` (Windows) / `Cmd+Shift+R` (Mac)

---

## Building for Production (Optional)

To create optimized static files:
```
pnpm --filter @workspace/review-analysis run build
```

Output will be in `artifacts/review-analysis/dist/public/`. 
Serve with any static file server (e.g., VS Code Live Server, Python's http.server).

---

*Review Analysis System · Sentiment Classification using Naive Bayes · College Mini Project 2024*
