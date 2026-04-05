import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import useStore from '@/store/useStore'
import clsx from 'clsx'

export default function StatCard({
  title,
  value,
  subtitle,
  trend,
  trendValue,
  icon: Icon,
  variant = 'default',
  index = 0,
  raw,
}) {
  const { isDark, formatAmount } = useStore()

  const variants = {
    default: {
      border: 'rgba(37,99,235,0.15)',
      glow: 'rgba(37,99,235,0.05)',
      accent: '#2563EB',
    },
    income: {
      border: 'rgba(16,185,129,0.2)',
      glow: 'rgba(16,185,129,0.06)',
      accent: '#10B981',
    },
    expense: {
      border: 'rgba(244,63,94,0.2)',
      glow: 'rgba(244,63,94,0.06)',
      accent: '#F43F5E',
    },
    amber: {
      border: 'rgba(245,158,11,0.2)',
      glow: 'rgba(245,158,11,0.06)',
      accent: '#F59E0B',
    },
  }

  const v = variants[variant] || variants.default

  const TrendIcon =
    trend === 'up' ? TrendingUp :
    trend === 'down' ? TrendingDown : Minus

  const trendColor =
    variant === 'expense'
      ? trend === 'up' ? '#F43F5E' : '#10B981'
      : trend === 'up' ? '#10B981' : '#F43F5E'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="relative overflow-hidden rounded-2xl p-5 cursor-default"
      style={{
        background: isDark
          ? `radial-gradient(ellipse at top left, ${v.glow} 0%, rgba(14,20,32,0.9) 60%)`
          : `radial-gradient(ellipse at top left, ${v.glow} 0%, rgba(255,255,255,0.9) 60%)`,
        border: `1px solid ${v.border}`,
        boxShadow: isDark
          ? `0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)`
          : `0 4px 24px rgba(0,0,0,0.06)`,
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Shimmer line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${v.accent}40, transparent)`,
        }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <p className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: '#64748B' }}>
          {title}
        </p>
        {Icon && (
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{
              background: `${v.accent}18`,
              border: `1px solid ${v.accent}30`,
            }}
          >
            <Icon size={16} style={{ color: v.accent }} />
          </div>
        )}
      </div>

      {/* Value */}
      <motion.p
        key={value}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-2xl font-bold tracking-tight mb-1"
        style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}
      >
        {raw !== undefined ? formatAmount(raw) : value}
      </motion.p>

      {/* Subtitle + trend */}
      <div className="flex items-center justify-between">
        <p className="text-xs" style={{ color: '#64748B' }}>
          {subtitle}
        </p>
        {trend && (
          <div className="flex items-center gap-1">
            <TrendIcon size={12} style={{ color: trendColor }} />
            <span className="text-xs font-semibold" style={{ color: trendColor }}>
              {trendValue}
            </span>
          </div>
        )}
      </div>

      {/* Decorative corner glow */}
      <div
        className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${v.accent}15 0%, transparent 70%)`,
          filter: 'blur(8px)',
        }}
      />
    </motion.div>
  )
}