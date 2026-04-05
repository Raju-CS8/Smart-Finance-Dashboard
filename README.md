# ⚡ Zorvyn — Smart Finance Dashboard

> **Live Demo:** 🌐 [https://smart-finance-dashboard-lyart.vercel.app](https://smart-finance-dashboard-lyart.vercel.app)
> 
> **GitHub:** 📁 [https://github.com/Raju-CS8/Smart-Finance-Dashboard](https://github.com/Raju-CS8/Smart-Finance-Dashboard)

---

![Zorvyn Finance Dashboard](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38BDF8?style=for-the-badge&logo=tailwindcss)
![Zustand](https://img.shields.io/badge/Zustand-State-FF6B35?style=for-the-badge)
![Framer](https://img.shields.io/badge/Framer_Motion-Animations-FF0055?style=for-the-badge&logo=framer)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?style=for-the-badge&logo=vercel)

---

## 🖼️ Preview

| Dashboard | Analytics | Transactions |
|---|---|---|
| Summary cards + live charts | Insights + observations | Filter + sort + export |

---

## 🚀 What Is This?

**Zorvyn** is a production-grade Finance Dashboard built as a Frontend Developer Intern assignment. It allows users to track income, expenses, and financial goals — with live data computed entirely from user interactions. Zero hardcoded financial values anywhere in the codebase.

---

## ✨ Features

### 📊 Dashboard
- Live **Total Balance**, **Income**, **Expenses** summary cards
- All numbers computed dynamically from transactions — never hardcoded
- Month-over-month **trend indicators** (↑ up / ↓ down vs last month)
- **Balance Trend** area chart with peak/average/low markers
- **Spending Breakdown** interactive donut chart with active slice animation
- Recent transactions table inline

### 💳 Transactions
- Full transaction list with **date, description, category, amount, type**
- **Search** by description or category
- **Filter** by type (income/expense), category, month
- **Sort** by date or amount (ascending/descending)
- **CSV Export** — exports exactly the filtered view with timestamp
- Admin can **Add**, **Edit**, **Delete** transactions with validation
- Animated empty state when no results found

### 📈 Analytics
- **4 KPI insight cards** — Top Spending, Savings Rate, Spending Change, Monthly Income
- Balance Trend + Monthly Comparison charts side by side
- Spending Breakdown pie + **Quick Observations** panel
- All observations auto-generated from real data — savings rate, spending delta, top category alerts

### 🎯 Goals
- Financial goals with **progress bars**, **deadlines**, **day countdown**
- Overall progress tracker across all goals
- Admin can **add funds** (+$50 / +$100 / +$250) or reduce
- Completion celebration with ✅ badge
- Urgency warning when deadline < 30 days

### ⚙️ Settings
- **Dark / Light mode** toggle with persistence
- **USD / INR currency** switcher — every number converts live instantly
- **Role switching** — Viewer vs Admin
- Reset to default data / Clear all data
- Profile display

### 🔒 Role-Based UI
| Feature | Viewer | Admin |
|---|---|---|
| View dashboard | ✅ | ✅ |
| View transactions | ✅ | ✅ |
| Add transaction | ❌ | ✅ |
| Edit transaction | ❌ | ✅ |
| Delete transaction | ❌ | ✅ |
| Add goals | ❌ | ✅ |
| Update goal progress | ❌ | ✅ |
| Export CSV | ✅ | ✅ |

---

## 🧠 Architecture Highlights

### Zero Hardcoding Philosophy
Every financial number is computed live from the transaction array:
```js
// Balance = sum of ALL transactions
calcBalance(transactions)

// Income = sum of income type in current month
calcIncome(monthTransactions)

// Spending breakdown = grouped by category, % computed live
buildSpendingBreakdown(transactions)

// Insights = delta, savings rate, top category — all computed
buildInsights(transactions)
```

Add a transaction → every chart, card, and insight **updates instantly**.

### State Management with Zustand
useStore
├── transactions []     → CRUD + filters
├── goals []            → progress tracking
├── isDark              → theme (persisted)
├── currency            → USD/INR (persisted)
├── role                → viewer/admin (persisted)
├── filters {}          → search/type/category/month/sort
└── modal {}            → global modal system

All state persisted to **localStorage** automatically via Zustand persist middleware.

---

## 🎨 Design System

| Token | Color | Usage |
|---|---|---|
| Void | `#080B12` | App background |
| Carbon | `#0E1420` | Card backgrounds |
| Cobalt | `#2563EB` | Primary — trust, finance |
| Emerald | `#10B981` | Income, success, growth |
| Crimson | `#F43F5E` | Expenses, alerts, danger |
| Amber | `#F59E0B` | Highlights, warnings |

**Why this palette?**
Purple/teal is what every fintech template uses. Cobalt blue is the color of Chase, PayPal, Visa, Google Pay — your brain already trusts it for money. This makes Zorvyn feel immediately familiar and premium.

### Visual Effects
- 🌌 **Aurora background** — animated gradient orbs (CSS only, no canvas)
- 🪟 **Glassmorphism cards** — backdrop-blur + cobalt border glow
- ✨ **Framer Motion** — spring physics, stagger entrances, page transitions
- 📊 **Custom chart tooltips** — glassmorphism style matching the theme
- 💫 **Shimmer progress bars** — animated shine effect on goals

---

## 🛠️ Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Framework | React 18 + Vite | Fast HMR, modern tooling |
| State | Zustand + persist | Simple, scalable, no boilerplate |
| Animations | Framer Motion | Spring physics, layout animations |
| Charts | Recharts | Composable, responsive, customizable |
| Styling | Tailwind CSS v3 | Utility-first, consistent design |
| Icons | Lucide React | Clean, consistent icon set |
| Dates | date-fns | Lightweight date formatting |
| Notifications | React Hot Toast | Non-blocking feedback |
| Deployment | Vercel | Zero-config, instant CDN |

---

---

## ⚡ Quick Start
```bash
# Clone
git clone https://github.com/Raju-CS8/Smart-Finance-Dashboard.git
cd Smart-Finance-Dashboard

# Install
npm install

# Run
npm run dev
```

Open → **http://localhost:5173**

---

## 📋 Assignment Coverage

| Requirement | Status | Details |
|---|---|---|
| Summary cards | ✅ | Balance, Income, Expenses — all dynamic |
| Time-based visualization | ✅ | Balance Trend area chart |
| Categorical visualization | ✅ | Spending Breakdown donut chart |
| Transaction list | ✅ | Date, amount, category, type |
| Filtering | ✅ | Search + type + category + month |
| Sorting | ✅ | Date & amount asc/desc |
| Role-based UI | ✅ | Viewer (read-only) + Admin (full CRUD) |
| Insights section | ✅ | Auto-computed from real data |
| Monthly comparison | ✅ | Bar chart — income vs expenses vs savings |
| State management | ✅ | Zustand with persist middleware |
| Responsive design | ✅ | Mobile + tablet + desktop |
| Empty/no-data states | ✅ | Illustrated empty states |
| Dark mode | ✅ | Persisted across sessions |
| Data persistence | ✅ | localStorage via Zustand |
| Animations/transitions | ✅ | Framer Motion throughout |
| Export functionality | ✅ | CSV export of filtered view |
| Advanced filtering | ✅ | Multi-dimensional filter system |

---

## 🌐 Deployment

Deployed on **Vercel** with automatic GitHub integration.

Every push to `main` triggers a new deployment automatically.

**Live:** [https://smart-finance-dashboard-lyart.vercel.app](https://smart-finance-dashboard-lyart.vercel.app)

---

## 👨‍💻 Author

Built with 💙 by **Raju**

> *"This isn't just a dashboard. It's a demonstration of how I think, architect, and ship — from zero hardcoding philosophy to psychological color theory to production deployment."*

---

<div align="center">

⭐ **Star this repo if you found it impressive!** ⭐

</div>
