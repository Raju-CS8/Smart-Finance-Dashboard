import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  TrendingUp, TrendingDown, PiggyBank, Lightbulb, Award,
} from 'lucide-react'
import useStore from '@/store/useStore'
import BalanceTrendChart from '@/components/charts/BalanceTrendChart'
import SpendingBreakdownChart from '@/components/charts/SpendingBreakdownChart'
import MonthlyComparisonChart from '@/components/charts/MonthlyComparisonChart'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

function InsightCard({ icon: Icon, title, value, subtitle, color, index }) {
  const { isDark } = useStore()
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="glass-card p-5"
    >
      <div className="flex items-start gap-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${color}15`, border: `1px solid ${color}25` }}
        >
          <Icon size={18} style={{ color }} />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider mb-1"
            style={{ color: '#64748B' }}>
            {title}
          </p>
          <p className="text-xl font-bold mb-0.5"
            style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
            {value}
          </p>
          <p className="text-xs" style={{ color: '#64748B' }}>
            {subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

function ObservationCard({ obs, index, isDark }) {
  const icons  = { success: '✅', warning: '⚠️', info: 'ℹ️', danger: '🔴' }
  const colors = { success: '#10B981', warning: '#F59E0B', info: '#2563EB', danger: '#F43F5E' }
  const c = colors[obs.type] || colors.info

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06 }}
      className="flex items-start gap-3 p-4 rounded-xl"
      style={{ background: `${c}08`, border: `1px solid ${c}20` }}
    >
      <span className="text-lg flex-shrink-0">{icons[obs.type] || 'ℹ️'}</span>
      <div>
        <p className="text-sm font-medium"
          style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
          {obs.title}
        </p>
        <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>
          {obs.detail}
        </p>
      </div>
    </motion.div>
  )
}

export default function Analytics() {
  const { getInsights, formatAmount, isDark } = useStore()
  const insights = useMemo(() => getInsights(), [getInsights])

  const observations = useMemo(() => {
    const obs = []

    if (insights.topCategory) {
      obs.push({
        type: 'info',
        title: `Highest spending: ${insights.topCategory.category}`,
        detail: `${formatAmount(insights.topCategory.amount)} — ${insights.topCategory.percentage}% of total expenses`,
      })
    }

    if (insights.spendingDelta > 0) {
      obs.push({
        type: insights.spendingDelta > 20 ? 'danger' : 'warning',
        title: `Spending up ${Math.abs(insights.spendingDelta)}% this month`,
        detail: `Compared to ${insights.prevMonth}`,
      })
    } else if (insights.spendingDelta < 0) {
      obs.push({
        type: 'success',
        title: `Spending down ${Math.abs(insights.spendingDelta)}% this month`,
        detail: `Great improvement vs ${insights.prevMonth}`,
      })
    }

    if (insights.savingsRate >= 20) {
      obs.push({
        type: 'success',
        title: `Strong savings rate: ${insights.savingsRate}%`,
        detail: "You're saving more than 20% of income — excellent habit",
      })
    } else if (insights.savingsRate > 0 && insights.savingsRate < 10) {
      obs.push({
        type: 'warning',
        title: `Low savings rate: ${insights.savingsRate}%`,
        detail: 'Consider reducing discretionary spending to save more',
      })
    } else if (insights.savingsRate <= 0) {
      obs.push({
        type: 'danger',
        title: 'Spending exceeds income this month',
        detail: 'Review your expenses to get back on track',
      })
    }

    if (insights.latestExpense > insights.latestIncome * 0.8) {
      obs.push({
        type: 'warning',
        title: 'Expenses are over 80% of income',
        detail: 'Your expense-to-income ratio is high this month',
      })
    }

    return obs
  }, [insights, formatAmount])

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6 max-w-screen-xl"
    >
      {/* ── Header ── */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight"
          style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
          Analytics
        </h2>
        <p className="text-sm mt-0.5" style={{ color: '#64748B' }}>
          Insights computed from your transaction history
        </p>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <InsightCard
          icon={Award}
          title="Top Spending"
          value={insights.topCategory?.category || '—'}
          subtitle={insights.topCategory
            ? `${formatAmount(insights.topCategory.amount)} this month`
            : 'No data'}
          color="#F43F5E"
          index={0}
        />
        <InsightCard
          icon={PiggyBank}
          title="Savings Rate"
          value={`${insights.savingsRate}%`}
          subtitle={`${formatAmount(insights.latestSavings)} saved in ${insights.latestMonth}`}
          color="#10B981"
          index={1}
        />
        <InsightCard
          icon={insights.spendingDelta >= 0 ? TrendingUp : TrendingDown}
          title="Spending Change"
          value={`${insights.spendingDelta >= 0 ? '+' : ''}${insights.spendingDelta}%`}
          subtitle={`vs ${insights.prevMonth}`}
          color={insights.spendingDelta >= 0 ? '#F43F5E' : '#10B981'}
          index={2}
        />
        <InsightCard
          icon={TrendingUp}
          title="Monthly Income"
          value={formatAmount(insights.latestIncome)}
          subtitle={insights.latestMonth}
          color="#2563EB"
          index={3}
        />
      </div>

      {/* ── Charts ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BalanceTrendChart />
        <MonthlyComparisonChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SpendingBreakdownChart />

        {/* ── Observations ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb size={18} style={{ color: '#F59E0B' }} />
            <h3 className="text-base font-bold"
              style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
              Quick Observations
            </h3>
          </div>

          {observations.length === 0 ? (
            <p className="text-sm text-center py-8" style={{ color: '#64748B' }}>
              Add more transactions to generate insights
            </p>
          ) : (
            <div className="space-y-3">
              {observations.map((obs, i) => (
                <ObservationCard key={i} obs={obs} index={i} isDark={isDark} />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}