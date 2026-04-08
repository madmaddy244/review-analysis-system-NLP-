# 🧰 Tech Stack & Libraries
## Review Analysis System — Everything Used to Build This Project

---

## Programming Languages

| Language | Version | Where Used |
|----------|---------|-----------|
| **TypeScript** | ~5.9 | All application code — components, logic, types |
| **JavaScript** | ES2022+ | Compiled output from TypeScript |
| **HTML5** | — | App shell (`index.html`) |
| **CSS3** | — | Custom animations, keyframes, scrollbar styling |

---

## Core Framework

### React 18
- **What it is:** The JavaScript library for building user interfaces
- **Why used:** Component-based architecture, fast virtual DOM rendering, huge ecosystem
- **Used for:** Every page, every UI element, every interactive component in the dashboard
- **Website:** https://react.dev

### Vite 5
- **What it is:** Next-generation frontend build tool and development server
- **Why used:** Extremely fast hot-module replacement (HMR), instant server start, optimized builds
- **Used for:** Running the local development server (`pnpm run dev`), bundling for production
- **Website:** https://vitejs.dev

---

## Styling

### Tailwind CSS 4
- **What it is:** Utility-first CSS framework
- **Why used:** Write styles directly in HTML/JSX without switching to CSS files; highly consistent design
- **Used for:** All layout, spacing, typography, color, borders across every component
- **Key features used:** Dark mode classes, responsive breakpoints, custom CSS variables
- **Website:** https://tailwindcss.com

### tw-animate-css
- **What it is:** Pre-built CSS animation utilities for Tailwind
- **Why used:** Ready-made entrance/exit animations without writing custom keyframes
- **Used for:** Fade-in, slide-up animations on components

### @tailwindcss/typography
- **What it is:** Tailwind plugin for beautiful typographic defaults
- **Why used:** Consistent text styling for the theory/documentation pages

---

## Animation Library

### Framer Motion
- **What it is:** Production-ready animation library for React
- **Why used:** Declarative animations with spring physics, gesture support, layout animations
- **Used for:**
  - Page transition animations (slide in/out between pages)
  - Particle floating effect in the background
  - Sentiment badge spring pop-in animation
  - Sidebar collapse/expand animation
  - Progress bar fill animations
  - Token chip entrance animations
  - Neural orbit icon rotation
  - Animated glowing orbs in the background
  - Wave form bars in the header
- **Website:** https://www.framer.com/motion

---

## Data Visualization / Charts

### Recharts 2
- **What it is:** A composable charting library built on React and D3
- **Why used:** Highly customizable charts that integrate directly with React components
- **Used for:**
  - Bayesian probability distribution bar chart (Home page)
  - Per-class metrics bar chart (Train page)
  - Sentiment distribution pie chart (Batch Analysis)
  - Word weight horizontal bar charts (Model Insights)
  - Class likelihood radar chart (Model Insights)
- **Components used:** `BarChart`, `PieChart`, `RadarChart`, `Bar`, `Cell`, `Tooltip`, `XAxis`, `YAxis`, `CartesianGrid`, `ResponsiveContainer`, `Radar`, `PolarGrid`, `PolarAngleAxis`
- **Website:** https://recharts.org

---

## UI Component Libraries

### Radix UI
- **What it is:** Unstyled, accessible UI primitives for React
- **Why used:** Handles complex accessibility (keyboard navigation, ARIA attributes, focus management) out of the box
- **Components used in this project:**
  | Component | Used For |
  |-----------|---------|
  | `@radix-ui/react-select` | Category dropdown on Home page |
  | `@radix-ui/react-tabs` | Tab navigation components |
  | `@radix-ui/react-tooltip` | Hover tooltips |
  | `@radix-ui/react-progress` | Progress bar primitives |
  | `@radix-ui/react-dialog` | Modal dialogs |
  | `@radix-ui/react-toast` | Notification toasts |
  | + 15 others | Available for future features |
- **Website:** https://radix-ui.com

### Lucide React
- **What it is:** Beautiful open-source icon library with 1000+ icons
- **Why used:** Consistent, lightweight SVG icons
- **Used for:** Navigation icons, action button icons
- **Website:** https://lucide.dev

---

## State Management & Data Fetching

### TanStack React Query 5
- **What it is:** Powerful asynchronous state management for React
- **Why used:** Handles server state, caching, and synchronization between components
- **Used for:** QueryClient setup, data fetching infrastructure (ready for API integration)
- **Website:** https://tanstack.com/query

### Zod
- **What it is:** TypeScript-first schema validation library
- **Why used:** Runtime type checking and data validation
- **Used for:** Data validation and type inference
- **Website:** https://zod.dev

---

## Routing

### Wouter
- **What it is:** Tiny (~2KB) React router alternative to React Router
- **Why used:** Lightweight, no extra dependencies, works well with Vite
- **Used for:** Client-side routing between app pages (though this app primarily uses state-based navigation)
- **Website:** https://github.com/molefrog/wouter

---

## Machine Learning / AI Engine

### Custom Naive Bayes Engine (TypeScript)
- **File:** `artifacts/review-analysis/src/lib/naiveBayes.ts`
- **What it is:** A hand-written implementation of Multinomial Naive Bayes in TypeScript
- **Why custom:** No ML library needed — the algorithm is simple enough to implement directly, keeping the app fully offline
- **Features implemented:**
  - Text tokenization
  - Stop word removal (custom stop word list)
  - Porter-style stemmer
  - Sentiment word dictionary with weighted scores
  - Bayesian posterior calculation: `P(C|X) ∝ P(X|C) × P(C)`
  - Laplace smoothing
  - Multi-class classification (Positive, Negative, Neutral)
  - Confidence score computation
  - Top word extraction for insights

---

## Developer Tools & Utilities

### class-variance-authority (CVA)
- **What it is:** Library for creating variant-based component styles
- **Used for:** Button variants, badge variants (size, color, state combinations)

### clsx + tailwind-merge
- **What it is:** Utilities for conditionally joining CSS class names
- **Used for:** Dynamic className construction without conflicts

### date-fns
- **What it is:** Modern JavaScript date utility library
- **Used for:** Date formatting and manipulation utilities

### React Hook Form
- **What it is:** Performant form state management for React
- **Used for:** Form handling in upload and input sections

---

## Build & Workspace Tools

### pnpm 9
- **What it is:** Fast, disk-efficient package manager (alternative to npm/yarn)
- **Why used:** Monorepo support, symlinked `node_modules`, much faster than npm
- **Used for:** Installing all dependencies, running scripts
- **Website:** https://pnpm.io

### pnpm Workspaces
- **What it is:** Monorepo feature of pnpm
- **Why used:** Manages multiple packages in one repository with shared dependencies
- **Structure:** Root workspace contains `artifacts/`, `lib/`, `scripts/` packages

### esbuild
- **What it is:** Extremely fast JavaScript/TypeScript bundler
- **Why used:** Used by Vite internally for transforming code
- **Website:** https://esbuild.github.io

---

## Type Definitions

| Package | Purpose |
|---------|---------|
| `@types/react` | TypeScript types for React |
| `@types/react-dom` | TypeScript types for React DOM |
| `@types/node` | TypeScript types for Node.js built-ins |

---

## Complete Dependency List (from package.json)

### UI & Interaction
```
react                    ^18    — Core UI framework
react-dom                ^18    — React DOM renderer
framer-motion            ^11    — Animations
lucide-react             ^0.4   — Icons
react-icons              ^5.4   — Extended icon sets
next-themes              ^0.4   — Theme switching
```

### Charts & Visualization
```
recharts                 ^2.15  — Charts (bar, pie, radar, line)
```

### Forms & Validation
```
react-hook-form          ^7.55  — Form state management
@hookform/resolvers      ^3.10  — Form validation resolvers
zod                      ^3     — Schema validation
```

### Routing
```
wouter                   ^3.3   — Client-side routing
```

### State Management
```
@tanstack/react-query    ^5     — Async state & data fetching
```

### Styling
```
tailwindcss              ^4     — Utility CSS framework
@tailwindcss/typography  ^0.5   — Typography plugin
tw-animate-css           ^1.4   — Animation utilities
tailwind-merge           ^2     — Class merging utility
class-variance-authority ^0.7   — Component variants
clsx                     ^2     — Conditional class names
```

### Radix UI Primitives
```
@radix-ui/react-accordion
@radix-ui/react-alert-dialog
@radix-ui/react-avatar
@radix-ui/react-checkbox
@radix-ui/react-dialog
@radix-ui/react-dropdown-menu
@radix-ui/react-label
@radix-ui/react-popover
@radix-ui/react-progress
@radix-ui/react-radio-group
@radix-ui/react-scroll-area
@radix-ui/react-select
@radix-ui/react-separator
@radix-ui/react-slider
@radix-ui/react-switch
@radix-ui/react-tabs
@radix-ui/react-toast
@radix-ui/react-toggle
@radix-ui/react-toggle-group
@radix-ui/react-tooltip
```

### Build & Dev Tools
```
vite                     ^5     — Build tool & dev server
@vitejs/plugin-react     ^4     — React plugin for Vite
@tailwindcss/vite        ^4     — Tailwind plugin for Vite
typescript               ~5.9   — TypeScript compiler
```

### Utilities
```
date-fns                 ^3.6   — Date utilities
cmdk                     ^1.1   — Command menu
embla-carousel-react     ^8.6   — Carousel component
react-day-picker         ^9.11  — Date picker
react-resizable-panels   ^2.1   — Resizable panel layout
input-otp                ^1.4   — OTP input
sonner                   ^2.0   — Toast notifications
vaul                     ^1.1   — Drawer component
```

---

## Architecture Summary

```
Browser (HTML + CSS + JavaScript)
        │
        ├── React 18 (Component Tree)
        │       ├── Framer Motion (Animations)
        │       ├── Recharts (Charts)
        │       ├── Radix UI (Accessible Primitives)
        │       └── Tailwind CSS (Styles)
        │
        ├── TypeScript (Type Safety)
        │
        ├── Custom Naive Bayes Engine (naiveBayes.ts)
        │       ├── Tokenizer
        │       ├── Stop Word Remover
        │       ├── Stemmer
        │       └── Bayesian Classifier
        │
        └── Vite (Dev Server + Bundler)
                └── pnpm (Package Manager)
```

---

## Why These Choices?

| Decision | Reason |
|----------|--------|
| TypeScript over JavaScript | Catches bugs at compile time, better editor autocomplete |
| React over Vue/Angular | Most popular, huge ecosystem, component reusability |
| Vite over webpack | 10–100× faster dev server startup and hot reload |
| Framer Motion over CSS only | Spring physics, complex gesture-based animations easily |
| Recharts over Chart.js | Native React integration, composable API |
| pnpm over npm | Faster installs, strict dependency isolation, monorepo support |
| Custom Naive Bayes over a library | Fully offline, no Python needed, complete control over the algorithm |
| Tailwind over styled-components | No runtime overhead, smaller bundle, consistent design tokens |
