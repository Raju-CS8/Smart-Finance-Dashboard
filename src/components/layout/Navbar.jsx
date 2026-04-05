import { motion, AnimatePresence } from 'framer-motion'
import {
  Sun, Moon, DollarSign, ChevronDown,
  Bell, IndianRupee,
} from 'lucide-react'
import { useState } from 'react'
import useStore from '@/store/useStore'
import { USER, CURRENCIES } from '@/data/mockData'
import { format } from 'date-fns'
import clsx from 'clsx'

const PAGE_TITLES = {
  dashboard:    'Dashboard',
  analytics:    'Analytics',
  transactions: 'Transactions',
  goals:        'Goals',
  settings:     'Settings',
}

export default function Navbar() {
  const {
    isDark, toggleTheme,
    role, setRole,
    currency, setCurrency,
    activePage,
  } = useStore()

  const [roleOpen, setRoleOpen]         = useState(false)
  const [currencyOpen, setCurrencyOpen] = useState(false)

  const today = format(new Date(), 'MMM d, yyyy')

  return (
    <header
      className="flex-shrink-0 flex items-center justify-between px-6 lg:px-8 py-4"
      style={{
        borderBottom: isDark
          ? '1px solid rgba(37,99,235,0.08)'
          : '1px solid rgba(37,99,235,0.1)',
        background: isDark
          ? 'rgba(8,11,18,0.6)'
          : 'rgba(255,255,255,0.7)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Left — greeting */}
      <motion.div
        key={activePage}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1
          className="text-xl font-bold"
          style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}
        >
          Welcome back, {USER.name.split(' ')[0]}!
        </h1>
        <p className="text-sm" style={{ color: '#64748B' }}>
          {today} · {PAGE_TITLES[activePage]}
        </p>
      </motion.div>

      {/* Right — controls */}
      <div className="flex items-center gap-3">

        {/* Currency switcher */}
        <div className="relative">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setCurrencyOpen((o) => !o)
              setRoleOpen(false)
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all"
            style={{
              background: isDark ? 'rgba(37,99,235,0.08)' : 'rgba(37,99,235,0.06)',
              border: '1px solid rgba(37,99,235,0.15)',
              color: isDark ? '#94A3B8' : '#475569',
            }}
          >
            {currency === 'USD'
              ? <DollarSign size={14} />
              : <IndianRupee size={14} />}
            {currency}
            <ChevronDown size={12} />
          </motion.button>

          <AnimatePresence>
            {currencyOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-32 rounded-xl overflow-hidden z-50"
                style={{
                  background: isDark ? '#0E1420' : '#FFFFFF',
                  border: '1px solid rgba(37,99,235,0.2)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                }}
              >
                {Object.entries(CURRENCIES).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => {
                      setCurrency(key)
                      setCurrencyOpen(false)
                    }}
                    className={clsx(
                      'w-full flex items-center gap-2 px-4 py-3 text-sm transition-all',
                      currency === key
                        ? 'text-blue-400 bg-blue-500/10'
                        : isDark
                          ? 'text-slate-300 hover:bg-white/5'
                          : 'text-slate-600 hover:bg-slate-50'
                    )}
                  >
                    <span>{val.symbol}</span>
                    <span>{val.label}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Theme toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={toggleTheme}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
          style={{
            background: isDark ? 'rgba(37,99,235,0.08)' : 'rgba(37,99,235,0.06)',
            border: '1px solid rgba(37,99,235,0.15)',
            color: isDark ? '#F59E0B' : '#2563EB',
          }}
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </motion.button>

        {/* Notifications */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="w-9 h-9 rounded-xl flex items-center justify-center relative transition-all"
          style={{
            background: isDark ? 'rgba(37,99,235,0.08)' : 'rgba(37,99,235,0.06)',
            border: '1px solid rgba(37,99,235,0.15)',
            color: isDark ? '#94A3B8' : '#475569',
          }}
        >
          <Bell size={16} />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
            style={{ background: '#F43F5E' }}
          />
        </motion.button>

        {/* Role toggle */}
        <div className="relative">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setRoleOpen((o) => !o)
              setCurrencyOpen(false)
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
            style={
              role === 'admin'
                ? {
                    background: 'linear-gradient(135deg, rgba(37,99,235,0.3), rgba(37,99,235,0.15))',
                    border: '1px solid rgba(37,99,235,0.4)',
                    color: '#60A5FA',
                    boxShadow: '0 0 16px rgba(37,99,235,0.2)',
                  }
                : {
                    background: isDark ? 'rgba(100,116,139,0.15)' : 'rgba(100,116,139,0.1)',
                    border: '1px solid rgba(100,116,139,0.2)',
                    color: isDark ? '#94A3B8' : '#64748B',
                  }
            }
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: role === 'admin' ? '#2563EB' : '#64748B',
                boxShadow: role === 'admin' ? '0 0 6px #2563EB' : 'none',
              }}
            />
            {role === 'admin' ? 'Admin' : 'Viewer'}
            <ChevronDown size={12} />
          </motion.button>

          <AnimatePresence>
            {roleOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-40 rounded-xl overflow-hidden z-50"
                style={{
                  background: isDark ? '#0E1420' : '#FFFFFF',
                  border: '1px solid rgba(37,99,235,0.2)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                }}
              >
                {['viewer', 'admin'].map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setRole(r)
                      setRoleOpen(false)
                    }}
                    className={clsx(
                      'w-full flex items-center gap-3 px-4 py-3 text-sm capitalize transition-all',
                      role === r
                        ? 'text-blue-400 bg-blue-500/10'
                        : isDark
                          ? 'text-slate-300 hover:bg-white/5'
                          : 'text-slate-600 hover:bg-slate-50'
                    )}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{
                        background: r === 'admin' ? '#2563EB' : '#64748B',
                      }}
                    />
                    {r}
                    {role === r && (
                      <span className="ml-auto text-xs opacity-60">active</span>
                    )}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}