import { format, parseISO, isValid } from 'date-fns'

// ── Format a date string safely ──────────────────────────────────────────────
export const safeFormatDate = (dateStr, fmt = 'MMM d, yyyy') => {
  try {
    const d = parseISO(dateStr)
    return isValid(d) ? format(d, fmt) : '—'
  } catch {
    return '—'
  }
}

// ── Clamp a number between min and max ───────────────────────────────────────
export const clamp = (val, min, max) => Math.min(Math.max(val, min), max)

// ── Generate unique ID ────────────────────────────────────────────────────────
export const uid = (prefix = 'id') => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

// ── Truncate string ───────────────────────────────────────────────────────────
export const truncate = (str, len = 32) =>
  str?.length > len ? `${str.slice(0, len)}…` : str

// ── Get contrast color (black or white) for a hex background ─────────────────
export const getContrastColor = (hex) => {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.5 ? '#000000' : '#FFFFFF'
}

// ── Debounce ──────────────────────────────────────────────────────────────────
export const debounce = (fn, delay = 300) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

// ── Format large numbers ──────────────────────────────────────────────────────
export const formatCompact = (num) => {
  if (Math.abs(num) >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (Math.abs(num) >= 1_000)     return `${(num / 1_000).toFixed(1)}k`
  return num.toFixed(2)
}

// ── Deep equal check (for memoization guards) ─────────────────────────────────
export const deepEqual = (a, b) =>
  JSON.stringify(a) === JSON.stringify(b)

// ── Get month options from transaction list ────────────────────────────────────
export const getMonthsFromTransactions = (transactions) => {
  const seen = new Set()
  return transactions
    .map((t) => t.date.slice(0, 7))
    .filter((m) => {
      if (seen.has(m)) return false
      seen.add(m)
      return true
    })
    .sort()
    .reverse()
}

// ── CSV builder ───────────────────────────────────────────────────────────────
export const buildCSV = (transactions, categories) => {
  const headers = ['Date', 'Description', 'Category', 'Amount', 'Type']
  const rows = transactions.map((t) => {
    const cat = categories.find((c) => c.id === t.category)
    return [
      safeFormatDate(t.date, 'yyyy-MM-dd'),
      `"${t.description.replace(/"/g, '""')}"`,
      cat?.label || t.category,
      t.amount.toFixed(2),
      t.type,
    ].join(',')
  })
  return [headers.join(','), ...rows].join('\n')
}