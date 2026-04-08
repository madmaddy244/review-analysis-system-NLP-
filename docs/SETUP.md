# 🛠️ Complete Setup Guide
## Review Analysis System — From Scratch on a New Laptop

---

## BEFORE YOU START — What You Need to Install

You need to install **3 things** (in this order). Everything is free.

---

## STEP 1 — Install Node.js

Node.js is the engine that runs the app.

### Windows
1. Go to **https://nodejs.org**
2. Click the big green **"LTS"** button (Recommended For Most Users)
3. Download the `.msi` installer file
4. Run the installer → click **Next** through all steps → click **Finish**
5. **Restart your laptop** after installation

### Mac
1. Go to **https://nodejs.org**
2. Click **"LTS"** → download the `.pkg` file
3. Run the installer → follow the steps
4. No restart needed

### Linux (Ubuntu/Debian)
```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Verify Node.js is installed
Open a terminal/command prompt and type:
```
node --version
```
You should see something like: `v20.x.x` or `v22.x.x`

If you see a version number, Node.js is installed correctly. ✅

---

## STEP 2 — Install pnpm (Package Manager)

pnpm is the tool that downloads and manages the app's dependencies.

Open a terminal/command prompt and run:
```
npm install -g pnpm
```

Wait for it to finish (about 30 seconds).

### Verify pnpm is installed
```
pnpm --version
```
You should see something like: `9.x.x` ✅

> **Windows users:** If you get a "cannot run scripts" error, open PowerShell as Administrator and run:
> ```
> Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```
> Then try again.

---

## STEP 3 — Get the Project Files

### Option A — Download from Replit (Recommended)
1. On the Replit project page, click the **3-dot menu (⋯)**
2. Select **"Download as zip"**
3. Extract the ZIP file to a folder on your laptop (e.g., `C:\Projects\review-analysis` or `~/Projects/review-analysis`)

### Option B — Clone with Git (if you have Git installed)
```bash
git clone <your-replit-project-url>
cd <project-folder-name>
```

---

## STEP 4 — Install Project Dependencies

Open a terminal and navigate to the project folder:

### Windows (Command Prompt or PowerShell)
```
cd C:\Projects\review-analysis
```

### Mac/Linux (Terminal)
```
cd ~/Projects/review-analysis
```

Then run:
```
pnpm install
```

This downloads all the required packages. It will take **1–3 minutes** the first time.
You will see a progress bar. Wait until it completes and shows `Done`.

> **Note:** You only need to run `pnpm install` once. After that, you can skip straight to Step 5 whenever you want to run the app.

---

## STEP 5 — Run the App

In the same terminal, run:
```
pnpm --filter @workspace/review-analysis run dev
```

You will see output like this:
```
  VITE v5.x.x  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
  ➜  press h + enter to show help
```

The app is now running! 🎉

---

## STEP 6 — Open in Your Browser

Open your web browser (Chrome, Firefox, Edge — any modern browser works).

Go to:
```
http://localhost:5173
```

The **Review Analysis System** dashboard will open immediately.

---

## STEP 7 — Using the App

Once the app is open, you can:

1. **Analyze a review**: Type any text in the input box → click "⚡ Analyze Sentiment"
2. **Load an example**: Use the "Quick Examples" panel on the right → click "Load Example"
3. **Explore preprocessing**: Click "Preprocessing Explorer" in the sidebar
4. **Batch analyze**: Click "Batch Analysis" → paste CSV data or upload a file
5. **Train model**: Click "Train & Evaluate" → load sample data → click "Train Model"
6. **View theory**: Click "Naive Bayes Theory" for full algorithm explanation

---

## Stopping the App

Press `Ctrl + C` in the terminal.

---

## Running the App Again Later

Every time you want to use the app:
1. Open a terminal
2. Navigate to the project folder: `cd path/to/review-analysis`
3. Run: `pnpm --filter @workspace/review-analysis run dev`
4. Open browser to: `http://localhost:5173`

---

## System Requirements

| Requirement | Minimum |
|-------------|---------|
| Operating System | Windows 10+, macOS 12+, Ubuntu 20.04+ |
| RAM | 4 GB (8 GB recommended) |
| Storage | 500 MB free (for dependencies) |
| Browser | Chrome 90+, Firefox 88+, Edge 90+, Safari 14+ |
| Node.js | v18 or higher |
| Internet | Only needed for initial `pnpm install` — NOT needed to run the app |

---

## What Gets Installed

| Package | Purpose |
|---------|---------|
| React 18 | UI framework |
| Vite 5 | Development server & build tool |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Recharts | Charts and graphs |
| TypeScript | Type safety |

**Total install size:** ~400 MB (inside `node_modules/`)

---

For problems, see **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)**.
