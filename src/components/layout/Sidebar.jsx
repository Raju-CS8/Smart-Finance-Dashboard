import { motion } from 'framer-motion'
import {
  LayoutDashboard, BarChart3, ArrowLeftRight,
  Target, Settings, Zap,
} from 'lucide-react'
import useStore from '@/store/useStore'
import { USER, BRAND } from '@/data/mockData'
import clsx from 'clsx'

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
  { id: 'analytics',    label: 'Analytics',    icon: BarChart3 },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'goals',        label: 'Goals',        icon: Target },
  { id: 'settings',     label: 'Settings',     icon: Settings },
]

export default function Sidebar() {
  const { activePage, setActivePage, isDark } = useStore()

  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className="w-64 flex-shrink-0 flex flex-col h-full relative z-20"
      style={{
        background: isDark ? 'rgba(8,11,18,0.95)' : 'rgba(255,255,255,0.95)',
        borderRight: isDark
          ? '1px solid rgba(37,99,235,0.12)'
          : '1px solid rgba(37,99,235,0.1)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* ── Logo ── */}
      <div className="p-6 flex items-center gap-3">
        <motion.div
          whileHover={{ scale: 1.08, rotate: -5 }}
          transition={{ type: 'spring', stiffness: 400 }}
          className="w-10 h-10 rounded-xl flex items-center justify-center relative"
          style={{
            background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
            boxShadow: '0 0 24px rgba(37,99,235,0.5), 0 0 48px rgba(37,99,235,0.15)',
          }}
        >
          <Zap size={18} className="text-white" fill="white" />
          {/* glow dot */}
          <div
            className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2"
            style={{
              background: '#10B981',
              borderColor: isDark ? '#080B12' : '#FFFFFF',
              boxShadow: '0 0 8px #10B981',
            }}
          />
        </motion.div>
        <div>
          <p
            className="font-black text-base tracking-tight"
            style={{
              background: 'linear-gradient(135deg, #60A5FA, #2563EB)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.02em',
            }}
          >
            {BRAND.name}
          </p>
          <p className="text-xs font-medium" style={{ color: '#64748B' }}>
            {BRAND.tagline}
          </p>
        </div>
      </div>

      {/* ── Nav ── */}
      <nav className="flex-1 px-3 py-2 space-y-1">
        {NAV_ITEMS.map((item, i) => {
          const Icon = item.icon
          const isActive = activePage === item.id

          return (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActivePage(item.id)}
              className={clsx(
                'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
              )}
              style={
                isActive
                  ? {
                      background: 'linear-gradient(135deg, rgba(37,99,235,0.2), rgba(37,99,235,0.08))',
                      border: '1px solid rgba(37,99,235,0.3)',
                      boxShadow: '0 0 20px rgba(37,99,235,0.1)',
                      color: '#60A5FA',
                    }
                  : {
                      color: isDark ? '#64748B' : '#94A3B8',
                      border: '1px solid transparent',
                    }
              }
            >
              <Icon size={18} style={{ color: isActive ? '#60A5FA' : undefined }} />
              {item.label}
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="ml-auto w-1.5 h-1.5 rounded-full"
                  style={{ background: '#2563EB', boxShadow: '0 0 6px #2563EB' }}
                />
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* ── Divider ── */}
      <div className="mx-4 my-2"
        style={{ borderTop: '1px solid rgba(37,99,235,0.08)' }} />

      {/* ── User profile ── */}
      <div
        className="p-4 mx-3 mb-4 rounded-xl flex items-center gap-3"
        style={{
          background: isDark ? 'rgba(37,99,235,0.06)' : 'rgba(37,99,235,0.04)',
          border: '1px solid rgba(37,99,235,0.1)',
        }}
      >
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
            color: 'white',
            boxShadow: '0 0 12px rgba(37,99,235,0.3)',
          }}
        >
          {USER.avatar}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold truncate"
            style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
            {USER.name}
          </p>
          <p className="text-xs truncate" style={{ color: '#64748B' }}>
            {USER.email}
          </p>
        </div>
      </div>
    </motion.aside>
  )
}