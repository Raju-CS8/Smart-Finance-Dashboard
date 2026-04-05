import { motion } from 'framer-motion'
import { Search, X, SlidersHorizontal } from 'lucide-react'
import useStore from '@/store/useStore'
import { CATEGORIES } from '@/data/mockData'
import clsx from 'clsx'

export default function TransactionFilters() {
  const {
    filters, setFilter, resetFilters,
    getAvailableMonths, isDark,
  } = useStore()

  const months = getAvailableMonths()

  const hasActiveFilters =
    filters.search ||
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.month !== 'all'

  const chipStyle = (active) => ({
    background: active
      ? 'rgba(37,99,235,0.2)'
      : isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
    border: active
      ? '1px solid rgba(37,99,235,0.4)'
      : isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.08)',
    color: active
      ? '#60A5FA'
      : isDark ? '#64748B' : '#94A3B8',
    borderRadius: '10px',
    padding: '6px 14px',
    fontSize: '12px',
    fontWeight: active ? 600 : 400,
    cursor: 'pointer',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap',
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-3"
    >
      {/* Search + Sort row */}
      <div className="flex gap-3 items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: '#64748B' }}
          />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => setFilter('search', e.target.value)}
            placeholder="Search transactions..."
            style={{
              width: '100%',
              paddingLeft: '36px',
              paddingRight: filters.search ? '36px' : '12px',
              paddingTop: '10px',
              paddingBottom: '10px',
              background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
              border: '1px solid rgba(37,99,235,0.15)',
              borderRadius: '12px',
              color: isDark ? '#F1F5F9' : '#0F172A',
              fontSize: '13px',
              outline: 'none',
              transition: 'all 0.2s',
            }}
            onFocus={(e) => {
              e.target.style.border = '1px solid rgba(37,99,235,0.4)'
              e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.08)'
            }}
            onBlur={(e) => {
              e.target.style.border = '1px solid rgba(37,99,235,0.15)'
              e.target.style.boxShadow = 'none'
            }}
          />
          {filters.search && (
            <button
              onClick={() => setFilter('search', '')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
              style={{ color: '#64748B' }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Sort */}
        <select
          value={`${filters.sortBy}_${filters.sortDir}`}
          onChange={(e) => {
            const [sortBy, sortDir] = e.target.value.split('_')
            setFilter('sortBy', sortBy)
            setFilter('sortDir', sortDir)
          }}
          style={{
            background: isDark ? 'rgba(255,255,255,0.04)' : '#FFFFFF',
            border: '1px solid rgba(37,99,235,0.15)',
            borderRadius: '12px',
            color: isDark ? '#94A3B8' : '#64748B',
            fontSize: '13px',
            padding: '10px 12px',
            outline: 'none',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <option value="date_desc">Newest first</option>
          <option value="date_asc">Oldest first</option>
          <option value="amount_desc">Highest amount</option>
          <option value="amount_asc">Lowest amount</option>
        </select>

        {/* Reset */}
        {hasActiveFilters && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetFilters}
            className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold flex-shrink-0"
            style={{
              background: 'rgba(244,63,94,0.1)',
              border: '1px solid rgba(244,63,94,0.2)',
              color: '#F43F5E',
            }}
          >
            <X size={12} />
            Reset
          </motion.button>
        )}
      </div>

      {/* Type chips */}
      <div className="flex gap-2 flex-wrap items-center">
        <SlidersHorizontal size={14} style={{ color: '#64748B' }} />
        {['all', 'income', 'expense'].map((t) => (
          <motion.button
            key={t}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter('type', t)}
            style={chipStyle(filters.type === t)}
          >
            {t === 'all' ? 'All Types' : t === 'income' ? '↑ Income' : '↓ Expense'}
          </motion.button>
        ))}

        <div
          className="w-px h-4 mx-1"
          style={{ background: 'rgba(255,255,255,0.08)' }}
        />

        {/* Month chips */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setFilter('month', 'all')}
          style={chipStyle(filters.month === 'all')}
        >
          All Months
        </motion.button>
        {months.map((m) => (
          <motion.button
            key={m.value}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter('month', m.value)}
            style={chipStyle(filters.month === m.value)}
          >
            {m.label}
          </motion.button>
        ))}
      </div>

      {/* Category chips */}
      <div className="flex gap-2 flex-wrap overflow-x-auto pb-1">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setFilter('category', 'all')}
          style={chipStyle(filters.category === 'all')}
        >
          All Categories
        </motion.button>
        {CATEGORIES.map((cat) => (
          <motion.button
            key={cat.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter('category', cat.id)}
            style={{
              ...chipStyle(filters.category === cat.id),
              ...(filters.category === cat.id
                ? { borderColor: `${cat.color}60`, color: cat.color,
                    background: `${cat.color}18` }
                : {}),
            }}
          >
            {cat.icon} {cat.label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}