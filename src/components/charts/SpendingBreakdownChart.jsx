import { useMemo, useState } from 'react'
import {
  PieChart, Pie, Cell, Tooltip,
  ResponsiveContainer, Sector,
} from 'recharts'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '@/store/useStore'

// ── Active slice render ─────────────────────────────────────────────────────
function ActiveShape(props) {
  const {
    cx, cy, innerRadius, outerRadius, startAngle, endAngle,
    fill, payload, percent,
  } = props

  return (
    <g>
      <text x={cx} y={cy - 10} textAnchor="middle" fill="#F1F5F9"
        fontSize={13} fontWeight={700}>
        {payload.category}
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fill="#64748B" fontSize={11}>
        {(percent * 100).toFixed(1)}%
      </text>
      <Sector cx={cx} cy={cy} innerRadius={innerRadius}
        outerRadius={outerRadius + 8} startAngle={startAngle}
        endAngle={endAngle} fill={fill} opacity={1} />
      <Sector cx={cx} cy={cy} innerRadius={outerRadius + 12}
        outerRadius={outerRadius + 16} startAngle={startAngle}
        endAngle={endAngle} fill={fill} opacity={0.4} />
    </g>
  )
}

// ── Custom Tooltip ──────────────────────────────────────────────────────────
function CustomTooltip({ active, payload }) {
  const { formatAmount, isDark } = useStore()
  if (!active || !payload?.length) return null
  const d = payload[0].payload

  return (
    <div
      style={{
        background: isDark ? 'rgba(14,20,32,0.97)' : 'rgba(255,255,255,0.97)',
        border: `1px solid ${d.color}40`,
        borderRadius: '12px',
        padding: '12px 16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-3 h-3 rounded-full" style={{ background: d.color }} />
        <p className="text-sm font-bold" style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
          {d.category}
        </p>
      </div>
      <p className="text-xs" style={{ color: '#64748B' }}>
        Amount:{' '}
        <span className="font-semibold" style={{ color: d.color }}>
          {formatAmount(d.amount)}
        </span>
      </p>
      <p className="text-xs mt-1" style={{ color: '#64748B' }}>
        Share:{' '}
        <span className="font-semibold" style={{ color: d.color }}>
          {d.percentage}%
        </span>
      </p>
    </div>
  )
}

export default function SpendingBreakdownChart() {
  const { getSpendingBreakdown, formatAmount, isDark } = useStore()
  const data = useMemo(() => getSpendingBreakdown(), [getSpendingBreakdown])
  const [activeIndex, setActiveIndex] = useState(0)

  if (!data.length) {
    return (
      <div className="glass-card p-6 flex items-center justify-center h-64">
        <p style={{ color: '#64748B' }}>No expense data available</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass-card p-6"
    >
      {/* Header */}
      <div className="mb-4">
        <h3
          className="text-base font-bold mb-1"
          style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}
        >
          Spending Breakdown
        </h3>
        <p className="text-xs" style={{ color: '#64748B' }}>
          Category distribution — current month
        </p>
      </div>

      <div className="flex items-center gap-6">
        {/* Pie */}
        <div style={{ width: 200, height: 200, flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                activeIndex={activeIndex}
                activeShape={ActiveShape}
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                dataKey="amount"
                onMouseEnter={(_, i) => setActiveIndex(i)}
                strokeWidth={0}
              >
                {data.map((entry, i) => (
                  <Cell
                    key={entry.category}
                    fill={entry.color}
                    opacity={i === activeIndex ? 1 : 0.6}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-2.5 min-w-0">
          {data.map((item, i) => (
            <motion.div
              key={item.category}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex items-center justify-between gap-2 cursor-pointer"
              onMouseEnter={() => setActiveIndex(i)}
            >
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: item.color }}
                />
                <span
                  className="text-xs truncate"
                  style={{
                    color: i === activeIndex
                      ? (isDark ? '#F1F5F9' : '#0F172A')
                      : '#64748B',
                    fontWeight: i === activeIndex ? 600 : 400,
                    transition: 'all 0.2s',
                  }}
                >
                  {item.category}
                </span>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <div
                  className="h-1 rounded-full"
                  style={{
                    width: `${Math.max(item.percentage, 8)}px`,
                    background: item.color,
                    opacity: 0.6,
                  }}
                />
                <span
                  className="text-xs font-semibold w-8 text-right"
                  style={{ color: item.color }}
                >
                  {item.percentage}%
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Total */}
      <div
        className="mt-4 pt-4 flex items-center justify-between"
        style={{ borderTop: '1px solid rgba(37,99,235,0.08)' }}
      >
        <span className="text-xs" style={{ color: '#64748B' }}>
          Total Spent
        </span>
        <span className="text-sm font-bold" style={{ color: '#F43F5E' }}>
          {formatAmount(data.reduce((s, d) => s + d.amount, 0))}
        </span>
      </div>
    </motion.div>
  )
}