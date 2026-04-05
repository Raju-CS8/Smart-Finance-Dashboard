import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Plus, Download } from 'lucide-react'
import toast from 'react-hot-toast'
import useStore from '@/store/useStore'
import TransactionFilters from '@/components/transactions/TransactionFilters'
import TransactionTable from '@/components/transactions/TransactionTable'
import { CATEGORIES } from '@/data/mockData'
import { format, parseISO } from 'date-fns'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

export default function Transactions() {
  const { role, openModal, isDark, getFilteredTransactions } = useStore()

  const transactions = useMemo(
    () => getFilteredTransactions(),
    [getFilteredTransactions]
  )

  const handleExport = () => {
    if (!transactions.length) {
      toast.error('No transactions to export')
      return
    }
    const headers = ['Date', 'Description', 'Category', 'Amount', 'Type']
    const rows = transactions.map((t) => {
      const cat = CATEGORIES.find((c) => c.id === t.category)
      return [
        format(parseISO(t.date), 'yyyy-MM-dd'),
        `"${t.description}"`,
        cat?.label || t.category,
        t.amount.toFixed(2),
        t.type,
      ].join(',')
    })
    const csv  = [headers.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = `zorvyn_transactions_${format(new Date(), 'yyyy-MM-dd')}.csv`
    a.click()
    URL.revokeObjectURL(url)
    toast.success(`Exported ${transactions.length} transactions`)
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6 max-w-screen-xl"
    >
      {/* ── Header ── */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight"
            style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
            Transactions
          </h2>
          <p className="text-sm mt-0.5" style={{ color: '#64748B' }}>
            {transactions.length} record{transactions.length !== 1 ? 's' : ''} · filtered view
          </p>
        </div>
        <div className="flex items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
            style={{
              background: 'rgba(16,185,129,0.1)',
              border: '1px solid rgba(16,185,129,0.25)',
              color: '#10B981',
            }}
          >
            <Download size={15} />
            Export CSV
          </motion.button>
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
              <Plus size={15} />
              Add Transaction
            </motion.button>
          )}
        </div>
      </div>

      {/* ── Filters ── */}
      <div className="glass-card p-4">
        <TransactionFilters />
      </div>

      {/* ── Table ── */}
      <TransactionTable />
    </motion.div>
  )
}