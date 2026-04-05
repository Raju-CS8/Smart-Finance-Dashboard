# 💎 Nebula Finance Dashboard

> A senior-grade Finance Dashboard built with React, Zustand, Framer Motion, and Recharts.
> Every number is computed dynamically from real user interactions — zero hardcoding.

---

## 🚀 Quick Start
```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## ✨ Features

### Core
- 📊 **Live Dashboard** — Balance, Income, Expenses computed from transactions
- 💳 **Transaction Management** — Add, Edit, Delete with full validation
- 🔍 **Advanced Filtering** — Search, type, category, month, sort
- 📈 **Analytics Page** — Trend charts, spending breakdown, monthly comparison
- 🎯 **Goals Tracker** — Progress bars, deadlines, admin controls
- 🧠 **Smart Insights** — Auto-generated from your data, zero hardcoding

### UX
- 🌙☀️ **Dark / Light Mode** — Persisted across sessions
- 💵₹ **USD / INR Currency** — Live conversion on every number
- 👤 **Role System** — Viewer (read-only) vs Admin (full control)
- 📤 **CSV Export** — Exports filtered transaction view
- 💾 **Local Storage** — All data persists across browser sessions
- 📱 **Fully Responsive** — Mobile, tablet, desktop

### Design
- 🎨 **Obsidian Wealth palette** — Cobalt blue, emerald, crimson, amber
- ✨ **Aurora background** — Animated gradient orbs
- 🪟 **Glassmorphism cards** — Frosted glass with glow borders
- 🎬 **Framer Motion** — Page transitions, stagger animations, micro-interactions
- 📊 **Recharts** — Custom tooltips, gradients, active shapes

---

## 🏗️ Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 18 + Vite |
| State | Zustand + persist middleware |
| Animations | Framer Motion |
| Charts | Recharts |
| Styling | Tailwind CSS v3 |
| Icons | Lucide React |
| Date utils | date-fns |
| Notifications | React Hot Toast |

---

## 📁 Project Structure
---

## 🧠 Architecture Decisions

### Zero Hardcoding
Every financial number is computed live:
- `calcBalance()` — sums all transaction amounts
- `calcIncome()` — filters income, sums amounts
- `calcExpense()` — filters expenses, sums amounts
- `buildBalanceTrend()` — generates chart data from transaction dates
- `buildSpendingBreakdown()` — computes category percentages dynamically
- `buildMonthlyComparison()` — groups transactions by month
- `buildInsights()` — generates observations from computed data

### State Management
Zustand with persist middleware handles:
- Theme, currency, role preferences
- All transactions (CRUD)
- Goals with progress tracking
- Filter state
- Modal open/close

### Role Based UI
- **Viewer** — read-only, no add/edit/delete buttons visible
- **Admin** — full CRUD, goal progress controls, data management
- Switch via navbar dropdown or settings page

---

## 🎨 Color System

| Token | Hex | Usage |
|---|---|---|
| Void | `#080B12` | App background |
| Carbon | `#0E1420` | Card backgrounds |
| Cobalt | `#2563EB` | Primary, trust |
| Emerald | `#10B981` | Income, success |
| Crimson | `#F43F5E` | Expenses, danger |
| Amber | `#F59E0B` | Highlights, warnings |

---

## 📋 Assignment Coverage

| Requirement | Status |
|---|---|
| Summary cards (Balance, Income, Expenses) | ✅ |
| Time-based visualization | ✅ Balance Trend chart |
| Categorical visualization | ✅ Spending Breakdown pie |
| Transaction list with date/amount/category/type | ✅ |
| Filtering | ✅ Search + type + category + month |
| Sorting | ✅ Date asc/desc, amount asc/desc |
| Role-based UI (Viewer/Admin) | ✅ |
| Insights section | ✅ Auto-computed |
| Monthly comparison | ✅ Bar chart |
| State management | ✅ Zustand |
| Responsive design | ✅ |
| Empty/no-data states | ✅ |
| Dark mode | ✅ |
| Data persistence | ✅ LocalStorage |
| Animations/transitions | ✅ Framer Motion |
| Export functionality | ✅ CSV export |