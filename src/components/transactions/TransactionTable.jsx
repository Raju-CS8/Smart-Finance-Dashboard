import { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Edit2, Trash2, ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import useStore from '@/store/useStore'
import { CATEGORIES } from '@/data/mockData'
import Badge from '@/components/ui/Badge'

function EmptyState({ isDark }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-20 gap-4"
    >
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
        style={{ background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.12)' }}>
        💸
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold mb-1"
          style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
          No transactions found
        </p>
        <p className="text-xs" style={{ color: '#64748B' }}>
          Try adjusting your filters or add a new transaction
        </p>
      </div>
    </motion.div>
  )
}

function TransactionRow({ tx, index, role, isDark, formatAmount, openModal }) {
  const cat      = CATEGORIES.find((c) => c.id === tx.category)
  const isIncome = tx.type === 'income'

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 12 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      whileHover={{
        backgroundColor: isDark ? 'rgba(37,99,235,0.04)' : 'rgba(37,99,235,0.02)',
      }}
      className="grid items-center gap-4 px-4 py-3.5 rounded-xl transition-all group"
      style={{
        gridTemplateColumns: role === 'admin'
          ? '80px 1fr 120px 120px 100px 80px'
          : '80px 1fr 120px 120px 100px',
      }}
    >
      {/* Date */}
      <div>
        <p className="text-xs font-medium"
          style={{ color: isDark ? '#94A3B8' : '#64748B' }}>
          {format(parseISO(tx.date), 'MMM d')}
        </p>
        <p className="text-xs" style={{ color: '#475569' }}>
          {format(parseISO(tx.date), 'yyyy')}
        </p>
      </div>

      {/* Description */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm flex-shrink-0"
          style={{
            background: `${cat?.color || '#64748B'}18`,
            border: `1px solid ${cat?.color || '#64748B'}30`,
          }}>
          {cat?.icon || '📦'}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium truncate"
            style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
            {tx.description}
          </p>
          <p className="text-xs truncate" style={{ color: '#64748B' }}>
            {cat?.label || tx.category}
          </p>
        </div>
      </div>

      {/* Category badge */}
      <div className="hidden sm:block">
        <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg font-medium"
          style={{
            background: `${cat?.color || '#64748B'}15`,
            border: `1px solid ${cat?.color || '#64748B'}25`,
            color: cat?.color || '#64748B',
          }}>
          {cat?.icon} {cat?.label}
        </span>
      </div>

      {/* Amount */}
      <div className="flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
          style={{
            background: isIncome ? 'rgba(16,185,129,0.12)' : 'rgba(244,63,94,0.12)',
          }}>
          {isIncome
            ? <ArrowUpRight size={11} style={{ color: '#10B981' }} />
            : <ArrowDownLeft size={11} style={{ color: '#F43F5E' }} />}
        </div>
        <span className="text-sm font-bold"
          style={{ color: isIncome ? '#10B981' : '#F43F5E' }}>
          {isIncome ? '+' : '-'}{formatAmount(Math.abs(tx.amount))}
        </span>
      </div>

      {/* Type badge */}
      <div>
        <Badge
          label={tx.type === 'income' ? 'Income' : 'Expense'}
          variant={tx.type === 'income' ? 'income' : 'expense'}
        />
      </div>

      {/* Admin actions */}
      {role === 'admin' && (
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <motion.button whileTap={{ scale: 0.9 }}
            onClick={() => openModal('edit_transaction', tx)}
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{
              background: 'rgba(37,99,235,0.1)',
              border: '1px solid rgba(37,99,235,0.2)',
              color: '#2563EB',
            }}>
            <Edit2 size={12} />
          </motion.button>
          <motion.button whileTap={{ scale: 0.9 }}
            onClick={() => openModal('delete_confirm', tx)}
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{
              background: 'rgba(244,63,94,0.1)',
              border: '1px solid rgba(244,63,94,0.2)',
              color: '#F43F5E',
            }}>
            <Trash2 size={12} />
          </motion.button>
        </div>
      )}
    </motion.div>
  )
}

export default function TransactionTable() {
  const { getFilteredTransactions, role, isDark, formatAmount, openModal } = useStore()

  const transactions = useMemo(
    () => getFilteredTransactions(),
    [getFilteredTransactions]
  )

  const totalIncome = useMemo(
    () => transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0),
    [transactions]
  )

  const totalExpense = useMemo(
    () => transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0),
    [transactions]
  )

  return (
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <div
        className="grid items-center gap-4 px-4 py-3 text-xs font-semibold uppercase tracking-wider"
        style={{
          gridTemplateColumns: role === 'admin'
            ? '80px 1fr 120px 120px 100px 80px'
            : '80px 1fr 120px 120px 100px',
          borderBottom: '1px solid rgba(37,99,235,0.08)',
          color: '#475569',
        }}
      >
        <span>Date</span>
        <span>Description</span>
        <span className="hidden sm:block">Category</span>
        <span>Amount</span>
        <span>Type</span>
        {role === 'admin' && <span>Actions</span>}
      </div>

      {/* Rows */}
      <div className="divide-y" style={{ borderColor: 'rgba(37,99,235,0.05)' }}>
        <AnimatePresence mode="popLayout">
          {transactions.length === 0
            ? <EmptyState isDark={isDark} />
            : transactions.map((tx, i) => (
                <TransactionRow
                  key={tx.id}
                  tx={tx}
                  index={i}
                  role={role}
                  isDark={isDark}
                  formatAmount={formatAmount}
                  openModal={openModal}
                />
              ))}
        </AnimatePresence>
      </div>

      {/* Footer */}
      {transactions.length > 0 && (
        <div className="px-4 py-3 flex items-center justify-between"
          style={{ borderTop: '1px solid rgba(37,99,235,0.08)' }}>
          <p className="text-xs" style={{ color: '#64748B' }}>
            {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
          </p>
          <div className="flex items-center gap-4 text-xs">
            <span style={{ color: '#10B981' }}>+{formatAmount(totalIncome)}</span>
            <span style={{ color: '#F43F5E' }}>-{formatAmount(totalExpense)}</span>
            <span style={{
              color: totalIncome - totalExpense >= 0 ? '#10B981' : '#F43F5E',
              fontWeight: 700,
            }}>
              Net: {totalIncome - totalExpense >= 0 ? '+' : ''}
              {formatAmount(totalIncome - totalExpense)}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}