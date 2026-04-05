import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { SEED_TRANSACTIONS, SEED_GOALS, CURRENCIES, CATEGORIES } from '@/data/mockData'
import { format, parseISO, startOfDay } from 'date-fns'

// ─── Pure computation helpers (no hardcoding) ───────────────────────────────

// Sum all income from a transaction array
export const calcIncome = (txs) =>
  txs.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)

// Sum all expenses (as positive number)
export const calcExpense = (txs) =>
  txs.filter((t) => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0)

// Net balance = running sum of all amounts (income positive, expense negative)
export const calcBalance = (txs) =>
  txs.reduce((s, t) => s + t.amount, 0)

// Group transactions by YYYY-MM month key
export const groupByMonth = (txs) =>
  txs.reduce((acc, t) => {
    const key = t.date.slice(0, 7) // "2023-10"
    if (!acc[key]) acc[key] = []
    acc[key].push(t)
    return acc
  }, {})

// Build balance trend from transactions sorted by date
export const buildBalanceTrend = (txs) => {
  const sorted = [...txs].sort((a, b) => new Date(a.date) - new Date(b.date))
  let running = 0
  const seen = {}
  sorted.forEach((t) => {
    running += t.amount
    seen[t.date] = running
  })
  return Object.entries(seen).map(([date, balance]) => ({
    date: format(parseISO(date), 'MMM d'),
    balance: parseFloat(balance.toFixed(2)),
  }))
}

// Build spending breakdown by category (dynamic)
export const buildSpendingBreakdown = (txs) => {
  const expenses = txs.filter((t) => t.type === 'expense')
  const total = expenses.reduce((s, t) => s + Math.abs(t.amount), 0)
  const grouped = {}
  expenses.forEach((t) => {
    grouped[t.category] = (grouped[t.category] || 0) + Math.abs(t.amount)
  })
  return Object.entries(grouped)
    .map(([cat, amount]) => {
      const meta = CATEGORIES.find((c) => c.id === cat)
      return {
        category: meta?.label || cat,
        amount: parseFloat(amount.toFixed(2)),
        percentage: total > 0 ? Math.round((amount / total) * 100) : 0,
        color: meta?.color || '#64748B',
      }
    })
    .sort((a, b) => b.amount - a.amount)
}

// Build monthly comparison (dynamic from all transactions)
export const buildMonthlyComparison = (txs) => {
  const grouped = groupByMonth(txs)
  return Object.entries(grouped)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, list]) => ({
      month: format(parseISO(`${key}-01`), 'MMM yyyy'),
      income:   parseFloat(calcIncome(list).toFixed(2)),
      expenses: parseFloat(calcExpense(list).toFixed(2)),
      savings:  parseFloat((calcIncome(list) - calcExpense(list)).toFixed(2)),
    }))
}

// Build insights from raw transactions (zero hardcoding)
export const buildInsights = (txs) => {
  const months = groupByMonth(txs)
  const monthKeys = Object.keys(months).sort()
  const latest = monthKeys[monthKeys.length - 1]
  const prev   = monthKeys[monthKeys.length - 2]

  const latestTxs = months[latest] || []
  const prevTxs   = months[prev]   || []

  const latestExpense = calcExpense(latestTxs)
  const prevExpense   = calcExpense(prevTxs)
  const spendingDelta = prevExpense > 0
    ? (((latestExpense - prevExpense) / prevExpense) * 100).toFixed(1)
    : 0

  const breakdown = buildSpendingBreakdown(latestTxs)
  const topCategory = breakdown[0] || null

  const latestIncome  = calcIncome(latestTxs)
  const latestSavings = latestIncome - latestExpense
  const savingsRate   = latestIncome > 0
    ? ((latestSavings / latestIncome) * 100).toFixed(1)
    : 0

  return {
    topCategory,
    spendingDelta: parseFloat(spendingDelta),
    savingsRate:   parseFloat(savingsRate),
    latestMonth:   latest ? format(parseISO(`${latest}-01`), 'MMMM yyyy') : '—',
    prevMonth:     prev   ? format(parseISO(`${prev}-01`),   'MMMM yyyy') : '—',
    latestExpense,
    prevExpense,
    latestIncome,
    latestSavings,
  }
}

// ─── Zustand Store ───────────────────────────────────────────────────────────

const useStore = create(
  persist(
    (set, get) => ({

      // ── THEME ──────────────────────────────────────────────────────────────
      isDark: true,
      toggleTheme: () => set((s) => ({ isDark: !s.isDark })),

      // ── CURRENCY ───────────────────────────────────────────────────────────
      currency: 'USD',
      setCurrency: (c) => set({ currency: c }),

      formatAmount: (amount) => {
        const { currency } = get()
        const cfg = CURRENCIES[currency]
        const converted = Math.abs(amount) * cfg.rate
        return `${cfg.symbol}${converted.toLocaleString('en-IN', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`
      },

      // ── ROLE ───────────────────────────────────────────────────────────────
      role: 'viewer',
      setRole: (r) => set({ role: r }),

      // ── ACTIVE PAGE ────────────────────────────────────────────────────────
      activePage: 'dashboard',
      setActivePage: (p) => set({ activePage: p }),

      // ── TRANSACTIONS ───────────────────────────────────────────────────────
      transactions: SEED_TRANSACTIONS,

      addTransaction: (tx) =>
        set((s) => ({
          transactions: [
            {
              ...tx,
              id: `t_${Date.now()}`,
              amount: tx.type === 'expense' ? -Math.abs(tx.amount) : Math.abs(tx.amount),
            },
            ...s.transactions,
          ],
        })),

      updateTransaction: (id, updates) =>
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id
              ? {
                  ...t,
                  ...updates,
                  amount:
                    updates.type === 'expense'
                      ? -Math.abs(updates.amount ?? t.amount)
                      : Math.abs(updates.amount ?? t.amount),
                }
              : t
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        })),

      // ── FILTERS ────────────────────────────────────────────────────────────
      filters: {
        search:   '',
        type:     'all',
        category: 'all',
        month:    'all',
        sortBy:   'date',
        sortDir:  'desc',
      },

      setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),

      resetFilters: () =>
        set({
          filters: {
            search: '', type: 'all', category: 'all',
            month: 'all', sortBy: 'date', sortDir: 'desc',
          },
        }),

      // ── COMPUTED (all dynamic, zero hardcoding) ───────────────────────────

      getFilteredTransactions: () => {
        const { transactions, filters } = get()
        let result = [...transactions]
        if (filters.search) {
          const q = filters.search.toLowerCase()
          result = result.filter(
            (t) =>
              t.description.toLowerCase().includes(q) ||
              t.category.toLowerCase().includes(q)
          )
        }
        if (filters.type !== 'all')     result = result.filter((t) => t.type === filters.type)
        if (filters.category !== 'all') result = result.filter((t) => t.category === filters.category)
        if (filters.month !== 'all')    result = result.filter((t) => t.date.startsWith(filters.month))
        result.sort((a, b) => {
          if (filters.sortBy === 'date') {
            return filters.sortDir === 'desc'
              ? new Date(b.date) - new Date(a.date)
              : new Date(a.date) - new Date(b.date)
          }
          if (filters.sortBy === 'amount') {
            return filters.sortDir === 'desc'
              ? Math.abs(b.amount) - Math.abs(a.amount)
              : Math.abs(a.amount) - Math.abs(b.amount)
          }
          return 0
        })
        return result
      },

      // All summary cards derived from transactions
      getSummary: () => {
        const { transactions } = get()
        const months  = groupByMonth(transactions)
        const keys    = Object.keys(months).sort()
        const latest  = months[keys[keys.length - 1]] || []
        return {
          balance:  parseFloat(calcBalance(transactions).toFixed(2)),
          income:   parseFloat(calcIncome(latest).toFixed(2)),
          expense:  parseFloat(calcExpense(latest).toFixed(2)),
          month:    keys.length ? format(parseISO(`${keys[keys.length-1]}-01`), 'MMMM yyyy') : '',
        }
      },

      getBalanceTrend:       () => buildBalanceTrend(get().transactions),
      getSpendingBreakdown:  () => {
        const { transactions } = get()
        const months = groupByMonth(transactions)
        const keys   = Object.keys(months).sort()
        const latest = months[keys[keys.length - 1]] || []
        return buildSpendingBreakdown(latest)
      },
      getMonthlyComparison:  () => buildMonthlyComparison(get().transactions),
      getInsights:           () => buildInsights(get().transactions),

      getAvailableMonths: () => {
        const grouped = groupByMonth(get().transactions)
        return Object.keys(grouped)
          .sort()
          .reverse()
          .map((key) => ({
            value: key,
            label: format(parseISO(`${key}-01`), 'MMMM yyyy'),
          }))
      },

      // ── GOALS ──────────────────────────────────────────────────────────────
      goals: SEED_GOALS,

      addGoal: (goal) =>
        set((s) => ({
          goals: [...s.goals, { ...goal, id: `g_${Date.now()}`, current: 0 }],
        })),

      updateGoalProgress: (id, amount) =>
        set((s) => ({
          goals: s.goals.map((g) =>
            g.id === id
              ? { ...g, current: Math.min(Math.max(0, g.current + amount), g.target) }
              : g
          ),
        })),

      deleteGoal: (id) =>
        set((s) => ({ goals: s.goals.filter((g) => g.id !== id) })),

      // ── MODAL ──────────────────────────────────────────────────────────────
      modal: { open: false, type: null, data: null },
      openModal:  (type, data = null) => set({ modal: { open: true, type, data } }),
      closeModal: () => set({ modal: { open: false, type: null, data: null } }),

    }),
    {
      name: 'nebula-finance-v2',
      partializer: (state) => ({
        isDark:       state.isDark,
        currency:     state.currency,
        role:         state.role,
        transactions: state.transactions,
        goals:        state.goals,
      }),
    }
  )
)

export default useStore