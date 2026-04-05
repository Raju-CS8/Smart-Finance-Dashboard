import { useMemo } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { motion } from 'framer-motion'
import useStore from '@/store/useStore'

function CustomTooltip({ active, payload, label }) {
  const { formatAmount, isDark } = useStore()
  if (!active || !payload?.length) return null

  return (
    <div
      style={{
        background: isDark ? 'rgba(14,20,32,0.97)' : 'rgba(255,255,255,0.97)',
        border: '1px solid rgba(37,99,235,0.25)',
        borderRadius: '12px',
        padding: '12px 16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        minWidth: '180px',
      }}
    >
      <p className="text-xs font-bold mb-3" style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
        {label}
      </p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-6 mb-1.5">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: entry.fill }} />
            <span className="text-xs capitalize" style={{ color: '#64748B' }}>
              {entry.name}
            </span>
          </div>
          <span
            className="text-xs font-bold"
            style={{
              color: entry.name === 'income'
                ? '#10B981'
                : entry.name === 'expenses'
                  ? '#F43F5E'
                  : '#2563EB',
            }}
          >
            {formatAmount(entry.value)}
          </span>
        </div>
      ))}
    </div>
  )
}

function CustomLegend({ payload }) {
  return (
    <div className="flex items-center justify-center gap-6 mt-2">
      {payload.map((entry) => (
        <div key={entry.value} className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-sm"
            style={{ background: entry.color }}
          />
          <span className="text-xs capitalize" style={{ color: '#64748B' }}>
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function MonthlyComparisonChart() {
  const { getMonthlyComparison, isDark } = useStore()
  const data = useMemo(() => getMonthlyComparison(), [getMonthlyComparison])

  if (!data.length) {
    return (
      <div className="glass-card p-6 flex items-center justify-center h-64">
        <p style={{ color: '#64748B' }}>No monthly data available</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="glass-card p-6"
    >
      {/* Header */}
      <div className="mb-6">
        <h3
          className="text-base font-bold mb-1"
          style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}
        >
          Monthly Comparison
        </h3>
        <p className="text-xs" style={{ color: '#64748B' }}>
          Income vs Expenses vs Savings
        </p>
      </div>

      {/* Chart */}
      <div style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
            barCategoryGap="28%"
            barGap={4}
          >
            <defs>
              <linearGradient id="incomeBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#10B981" stopOpacity={0.5} />
              </linearGradient>
              <linearGradient id="expenseBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F43F5E" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#F43F5E" stopOpacity={0.5} />
              </linearGradient>
              <linearGradient id="savingsBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0.5} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke={isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)'}
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tick={{ fill: '#64748B', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              tick={{ fill: '#64748B', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
              width={52}
            />

            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(37,99,235,0.05)', radius: 6 }} />
            <Legend content={<CustomLegend />} />

            <Bar dataKey="income"   fill="url(#incomeBar)"  radius={[6, 6, 0, 0]} maxBarSize={40} />
            <Bar dataKey="expenses" fill="url(#expenseBar)" radius={[6, 6, 0, 0]} maxBarSize={40} />
            <Bar dataKey="savings"  fill="url(#savingsBar)" radius={[6, 6, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Month summary row */}
      <div
        className="grid gap-3 mt-4 pt-4"
        style={{
          borderTop: '1px solid rgba(37,99,235,0.08)',
          gridTemplateColumns: `repeat(${data.length}, 1fr)`,
        }}
      >
        {data.map((month) => {
          const savingsRate = month.income > 0
            ? ((month.savings / month.income) * 100).toFixed(0)
            : 0
          return (
            <div key={month.month} className="text-center">
              <p className="text-xs mb-1 font-medium"
                style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
                {month.month}
              </p>
              <p className="text-xs" style={{ color: '#64748B' }}>
                Saved{' '}
                <span
                  style={{
                    color: month.savings >= 0 ? '#10B981' : '#F43F5E',
                    fontWeight: 600,
                  }}
                >
                  {savingsRate}%
                </span>
              </p>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}