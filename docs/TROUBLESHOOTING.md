# 🔧 Troubleshooting Guide
## Review Analysis System — Common Problems & Fixes

---

## ❌ Problem: `pnpm: command not found`

**Cause:** pnpm was not installed correctly.

**Fix:**
```bash
npm install -g pnpm
```

If that doesn't work on Windows, try:
```bash
iwr https://get.pnpm.io/install.ps1 -useb | iex
```
Then close and reopen your terminal.

---

## ❌ Problem: `npm: command not found` or `node: command not found`

**Cause:** Node.js is not installed or not in your system PATH.

**Fix:**
1. Go to https://nodejs.org → download the LTS version
2. Run the installer — make sure "Add to PATH" is checked
3. **Restart your terminal** (close and reopen)
4. Try again: `node --version`

---

## ❌ Problem: `Cannot run scripts` (Windows PowerShell)

**Cause:** Windows PowerShell blocks running scripts by default.

**Fix:** Open PowerShell **as Administrator** and run:
```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```
Type `Y` to confirm. Then try again.

---

## ❌ Problem: `pnpm install` fails or hangs

**Cause:** Usually a network or permission issue.

**Fix — Try these in order:**

1. Check your internet connection (pnpm install needs internet the first time)

2. Clear the cache and retry:
```bash
pnpm store prune
pnpm install
```

3. Delete `node_modules` and retry:
```bash
# Windows
rmdir /s /q node_modules
# Mac/Linux
rm -rf node_modules
pnpm install
```

4. Try with npm as a fallback:
```bash
npm install
```

---

## ❌ Problem: Port 5173 is already in use

**Error message:** `Error: Port 5173 is already in use`

**Fix:** Run on a different port:
```bash
pnpm --filter @workspace/review-analysis run dev -- --port 3000
```
Then open: `http://localhost:3000`

---

## ❌ Problem: App opens but shows a blank white page

**Cause:** Browser cache issue or JavaScript error.

**Fix:**
1. Hard refresh: `Ctrl + Shift + R` (Windows/Linux) or `Cmd + Shift + R` (Mac)
2. Open browser DevTools (`F12`) → Console tab → look for red errors
3. If errors appear, stop the dev server (`Ctrl+C`) and run again:
```bash
pnpm --filter @workspace/review-analysis run dev
```

---

## ❌ Problem: App loads but looks broken / no styles

**Cause:** Tailwind CSS not building correctly.

**Fix:**
1. Stop the server (`Ctrl+C`)
2. Delete the cache:
```bash
# Mac/Linux
rm -rf artifacts/review-analysis/node_modules/.vite
# Windows
rmdir /s /q artifacts\review-analysis\node_modules\.vite
```
3. Restart: `pnpm --filter @workspace/review-analysis run dev`

---

## ❌ Problem: `ENOENT: no such file or directory`

**Cause:** You are running the command from the wrong folder.

**Fix:** Make sure you are in the **root project folder** (where `pnpm-workspace.yaml` is located).

Check your current folder:
```bash
# Windows
echo %cd%

# Mac/Linux
pwd
```

It should show the path ending in the project folder name, not `artifacts/review-analysis`.

---

## ❌ Problem: Animations are laggy or slow

**Cause:** Browser is running on low-performance mode, or your GPU is under load.

**Fix:**
1. Close other browser tabs
2. Try Chrome instead of another browser (best performance)
3. Disable hardware acceleration in Chrome:
   - Settings → System → toggle off "Use hardware acceleration"
   - Restart Chrome

---

## ❌ Problem: `Error: Node.js version X is not supported`

**Cause:** Your Node.js version is too old (below v18).

**Fix:**
1. Check your version: `node --version`
2. If below v18, download the latest LTS from https://nodejs.org
3. Uninstall the old version first, then install the new one
4. Run `pnpm install` again

---

## 💡 Still Not Working?

1. Check the terminal output carefully — the error message usually tells you exactly what went wrong
2. Search the error message on Google — most errors are common and solved easily
3. Make sure you are running commands in the **project root folder**
4. Try restarting your laptop and running the steps again from Step 4 in SETUP.md

---

## ✅ Verify Everything Is Working

Run this checklist:

```
node --version          → should show v18.x.x or higher
pnpm --version          → should show 9.x.x or similar
```

Then in the project folder:
```
pnpm install            → should finish with "Done"
pnpm --filter @workspace/review-analysis run dev   → should show localhost URL
```

Open `http://localhost:5173` → you should see the Review Analysis System dashboard.
