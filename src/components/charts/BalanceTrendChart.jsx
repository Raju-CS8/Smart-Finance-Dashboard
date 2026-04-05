import { useMemo } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { motion } from 'framer-motion'
import useStore from '@/store/useStore'

// ── Custom Tooltip ──────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }) {
  const { formatAmount, isDark } = useStore()
  if (!active || !payload?.length) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="custom-tooltip"
      style={{
        background: isDark ? 'rgba(14,20,32,0.97)' : 'rgba(255,255,255,0.97)',
        border: '1px solid rgba(37,99,235,0.25)',
        borderRadius: '12px',
        padding: '12px 16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        minWidth: '160px',
      }}
    >
      <p className="text-xs font-semibold mb-2" style={{ color: '#64748B' }}>
        {label}
      </p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: entry.color }}
            />
            <span className="text-xs capitalize" style={{ color: '#94A3B8' }}>
              {entry.name}
            </span>
          </div>
          <span
            className="text-sm font-bold"
            style={{
              color: entry.name === 'income'
                ? '#10B981'
                : entry.name === 'expense'
                  ? '#F43F5E'
                  : '#F1F5F9',
            }}
          >
            {formatAmount(entry.value)}
          </span>
        </div>
      ))}
    </motion.div>
  )
}

// ── Custom Dot ──────────────────────────────────────────────────────────────
function CustomDot({ cx, cy, payload, color }) {
  if (!payload?.balance) return null
  return (
    <g>
      <circle cx={cx} cy={cy} r={4} fill={color} stroke="rgba(14,20,32,0.8)" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={8} fill={color} opacity={0.15} />
    </g>
  )
}

export default function BalanceTrendChart() {
  const { getBalanceTrend, isDark } = useStore()
  const data = useMemo(() => getBalanceTrend(), [getBalanceTrend])

  const maxBalance = Math.max(...data.map((d) => d.balance))
  const minBalance = Math.min(...data.map((d) => d.balance))
  const avgBalance = data.reduce((s, d) => s + d.balance, 0) / data.length

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="glass-card p-6"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3
            className="text-base font-bold mb-1"
            style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}
          >
            Balance Trend
          </h3>
          <p className="text-xs" style={{ color: '#64748B' }}>
            Running balance over time
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 rounded" style={{ background: '#2563EB' }} />
            <span style={{ color: '#64748B' }}>Balance</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div style={{ height: 240 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.4} />
                <stop offset="50%" stopColor="#2563EB" stopOpacity={0.1} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke={isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)'}
              vertical={false}
            />

            <XAxis
              dataKey="date"
              tick={{ fill: '#64748B', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />

            <YAxis
              tick={{ fill: '#64748B', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
              width={52}
            />

            <Tooltip content={<CustomTooltip />} />

            <ReferenceLine
              y={avgBalance}
              stroke="rgba(245,158,11,0.3)"
              strokeDasharray="4 4"
              label={{
                value: 'avg',
                position: 'insideTopRight',
                fill: '#F59E0B',
                fontSize: 10,
              }}
            />

            <Area
              type="monotoneX"
              dataKey="balance"
              stroke="#2563EB"
              strokeWidth={2.5}
              fill="url(#balanceGrad)"
              dot={<CustomDot color="#2563EB" />}
              activeDot={{
                r: 6,
                fill: '#2563EB',
                stroke: 'rgba(14,20,32,0.8)',
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats row */}
      <div
        className="grid grid-cols-3 gap-4 mt-4 pt-4"
        style={{ borderTop: '1px solid rgba(37,99,235,0.08)' }}
      >
        {[
          { label: 'Peak',    value: maxBalance, color: '#10B981' },
          { label: 'Average', value: avgBalance,  color: '#2563EB' },
          { label: 'Low',     value: minBalance,  color: '#F43F5E' },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-xs mb-1" style={{ color: '#64748B' }}>
              {stat.label}
            </p>
            <p className="text-sm font-bold" style={{ color: stat.color }}>
              ${stat.value.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}