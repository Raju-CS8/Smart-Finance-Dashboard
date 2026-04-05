import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Wallet, TrendingUp, TrendingDown, Plus } from 'lucide-react'
import useStore from '@/store/useStore'
import StatCard from '@/components/ui/StatCard'
import BalanceTrendChart from '@/components/charts/BalanceTrendChart'
import SpendingBreakdownChart from '@/components/charts/SpendingBreakdownChart'
import TransactionTable from '@/components/transactions/TransactionTable'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

export default function Dashboard() {
  const { getSummary, role, openModal, isDark, getMonthlyComparison } = useStore()

  const summary = useMemo(() => getSummary(),           [getSummary])
  const monthly = useMemo(() => getMonthlyComparison(), [getMonthlyComparison])

  const prevMonth = monthly[monthly.length - 2]
  const thisMonth = monthly[monthly.length - 1]

  const incomeTrend = prevMonth && thisMonth
    ? (((thisMonth.income - prevMonth.income) / (prevMonth.income || 1)) * 100).toFixed(1)
    : null

  const expenseTrend = prevMonth && thisMonth
    ? (((thisMonth.expenses - prevMonth.expenses) / (prevMonth.expenses || 1)) * 100).toFixed(1)
    : null

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6 max-w-screen-xl"
    >
      {/* ── Top bar ── */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight"
            style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
            Overview
          </h2>
          <p className="text-sm mt-0.5" style={{ color: '#64748B' }}>
            {summary.month} — live from your transactions
          </p>
        </div>
        {role === 'admin' && (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openModal('add_transaction')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
            style={{
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
              color: 'white',
              boxShadow: '0 0 24px rgba(37,99,235,0.35)',
            }}
          >
            <Plus size={16} />
            Add Transaction
          </motion.button>
        )}
      </div>

      {/* ── Summary cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Balance"
          raw={summary.balance}
          subtitle="All-time net balance"
          trend={summary.balance >= 0 ? 'up' : 'down'}
          trendValue="running total"
          icon={Wallet}
          variant="default"
          index={0}
        />
        <StatCard
          title="Income"
          raw={summary.income}
          subtitle={summary.month}
          trend={incomeTrend !== null
            ? (parseFloat(incomeTrend) >= 0 ? 'up' : 'down')
            : null}
          trendValue={incomeTrend !== null
            ? `${Math.abs(incomeTrend)}% vs last month`
            : ''}
          icon={TrendingUp}
          variant="income"
          index={1}
        />
        <StatCard
          title="Expenses"
          raw={summary.expense}
          subtitle={summary.month}
          trend={expenseTrend !== null
            ? (parseFloat(expenseTrend) >= 0 ? 'up' : 'down')
            : null}
          trendValue={expenseTrend !== null
            ? `${Math.abs(expenseTrend)}% vs last month`
            : ''}
          icon={TrendingDown}
          variant="expense"
          index={2}
        />
      </div>

      {/* ── Charts row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <BalanceTrendChart />
        </div>
        <div>
          <SpendingBreakdownChart />
        </div>
      </div>

      {/* ── Recent transactions ── */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold"
            style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
            Recent Transactions
          </h3>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => useStore.getState().setActivePage('transactions')}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all"
            style={{
              background: 'rgba(37,99,235,0.08)',
              border: '1px solid rgba(37,99,235,0.15)',
              color: '#60A5FA',
            }}
          >
            View all →
          </motion.button>
        </div>
        <TransactionTable />
      </div>
    </motion.div>
  )
}