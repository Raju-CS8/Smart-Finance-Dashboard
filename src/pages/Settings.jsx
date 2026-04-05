import { motion } from 'framer-motion'
import {
  Sun, Moon, DollarSign, IndianRupee,
  Shield, Eye, Trash2, RotateCcw,
} from 'lucide-react'
import toast from 'react-hot-toast'
import useStore from '@/store/useStore'
import { SEED_TRANSACTIONS, SEED_GOALS, CURRENCIES, USER, BRAND } from '@/data/mockData'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

function SettingSection({ title, children, isDark }) {
  return (
    <div className="glass-card overflow-hidden">
      <div className="px-6 py-4"
        style={{ borderBottom: '1px solid rgba(37,99,235,0.08)' }}>
        <h3 className="text-sm font-bold uppercase tracking-wider"
          style={{ color: isDark ? '#94A3B8' : '#64748B' }}>
          {title}
        </h3>
      </div>
      <div className="divide-y" style={{ borderColor: 'rgba(37,99,235,0.06)' }}>
        {children}
      </div>
    </div>
  )
}

// ── SettingRow uses Icon as a component — must be capitalized prop ──
function SettingRow({ icon: IconComponent, label, subtitle, children, iconColor = '#64748B' }) {
  const { isDark } = useStore()
  return (
    <div className="flex items-center justify-between px-6 py-4 gap-4">
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: `${iconColor}12`,
            border: `1px solid ${iconColor}20`,
          }}
        >
          <IconComponent size={16} style={{ color: iconColor }} />
        </div>
        <div>
          <p className="text-sm font-semibold"
            style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
            {label}
          </p>
          {subtitle && (
            <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  )
}

function Toggle({ value, onChange, color = '#2563EB' }) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={() => onChange(!value)}
      className="relative w-12 h-6 rounded-full transition-all duration-300"
      style={{
        background: value
          ? `linear-gradient(135deg, ${color}, ${color}cc)`
          : 'rgba(100,116,139,0.3)',
        boxShadow: value ? `0 0 12px ${color}50` : 'none',
      }}
    >
      <motion.div
        animate={{ x: value ? 24 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-white"
        style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }}
      />
    </motion.button>
  )
}

export default function Settings() {
  const {
    isDark, toggleTheme,
    currency, setCurrency,
    role, setRole,
  } = useStore()

  const handleReset = () => {
    useStore.setState({ transactions: SEED_TRANSACTIONS, goals: SEED_GOALS })
    toast.success('Data reset to default')
  }

  const handleClearAll = () => {
    useStore.setState({ transactions: [], goals: [] })
    toast.success('All data cleared')
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6 max-w-2xl"
    >
      {/* ── Header ── */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight"
          style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
          Settings
        </h2>
        <p className="text-sm mt-0.5" style={{ color: '#64748B' }}>
          Customize your {BRAND.name} experience
        </p>
      </div>

      {/* ── Profile card ── */}
      <div className="glass-card p-6 flex items-center gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
            color: 'white',
            boxShadow: '0 0 24px rgba(37,99,235,0.3)',
          }}
        >
          {USER.avatar}
        </div>
        <div>
          <p className="font-bold"
            style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
            {USER.name}
          </p>
          <p className="text-sm" style={{ color: '#64748B' }}>
            {USER.email}
          </p>
          <p className="text-xs mt-1" style={{ color: '#64748B' }}>
            Member since {USER.joinDate} · {BRAND.name}
          </p>
        </div>
      </div>

      {/* ── Appearance ── */}
      <SettingSection title="Appearance" isDark={isDark}>
        <SettingRow
          icon={isDark ? Moon : Sun}
          label="Dark Mode"
          subtitle={isDark ? 'Currently using dark theme' : 'Currently using light theme'}
          iconColor="#F59E0B"
        >
          <Toggle value={isDark} onChange={toggleTheme} color="#F59E0B" />
        </SettingRow>
      </SettingSection>

      {/* ── Currency ── */}
      <SettingSection title="Currency" isDark={isDark}>
        <div className="p-4 grid grid-cols-2 gap-3">
          {Object.entries(CURRENCIES).map(([key, val]) => (
            <motion.button
              key={key}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setCurrency(key)
                toast.success(`Currency set to ${val.label}`)
              }}
              className="flex items-center gap-3 p-4 rounded-xl transition-all"
              style={
                currency === key
                  ? {
                      background: 'rgba(37,99,235,0.15)',
                      border: '1px solid rgba(37,99,235,0.35)',
                    }
                  : {
                      background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)',
                      border: '1px solid rgba(37,99,235,0.08)',
                    }
              }
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: currency === key
                    ? 'rgba(37,99,235,0.2)'
                    : 'rgba(37,99,235,0.06)',
                }}
              >
                {key === 'USD'
                  ? <DollarSign size={18} style={{ color: currency === key ? '#60A5FA' : '#64748B' }} />
                  : <IndianRupee size={18} style={{ color: currency === key ? '#60A5FA' : '#64748B' }} />}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold"
                  style={{
                    color: currency === key
                      ? '#60A5FA'
                      : (isDark ? '#F1F5F9' : '#0F172A'),
                  }}>
                  {val.label}
                </p>
                <p className="text-xs" style={{ color: '#64748B' }}>
                  {val.symbol} · Rate: {val.rate}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </SettingSection>

      {/* ── Role ── */}
      <SettingSection title="Access Role" isDark={isDark}>
        <SettingRow
          icon={role === 'admin' ? Shield : Eye}
          label="Current Role"
          subtitle={
            role === 'admin'
              ? 'Full access — can add, edit and delete transactions'
              : 'Read-only — can view all data but not modify'
          }
          iconColor={role === 'admin' ? '#2563EB' : '#64748B'}
        >
          <div className="flex items-center gap-2">
            {['viewer', 'admin'].map((r) => (
              <motion.button
                key={r}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setRole(r)
                  toast.success(`Switched to ${r} mode`)
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all"
                style={
                  role === r
                    ? {
                        background: r === 'admin'
                          ? 'rgba(37,99,235,0.2)'
                          : 'rgba(100,116,139,0.2)',
                        border: `1px solid ${r === 'admin'
                          ? 'rgba(37,99,235,0.4)'
                          : 'rgba(100,116,139,0.3)'}`,
                        color: r === 'admin' ? '#60A5FA' : '#94A3B8',
                      }
                    : {
                        background: 'transparent',
                        border: '1px solid rgba(37,99,235,0.08)',
                        color: '#64748B',
                      }
                }
              >
                {r}
              </motion.button>
            ))}
          </div>
        </SettingRow>
      </SettingSection>

      {/* ── Data Management ── */}
      <SettingSection title="Data Management" isDark={isDark}>
        <SettingRow
          icon={RotateCcw}
          label="Reset to Default"
          subtitle="Restore original seed transactions and goals"
          iconColor="#F59E0B"
        >
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="px-4 py-2 rounded-xl text-xs font-semibold"
            style={{
              background: 'rgba(245,158,11,0.1)',
              border: '1px solid rgba(245,158,11,0.25)',
              color: '#F59E0B',
            }}
          >
            Reset
          </motion.button>
        </SettingRow>

        <SettingRow
          icon={Trash2}
          label="Clear All Data"
          subtitle="Permanently delete all transactions and goals"
          iconColor="#F43F5E"
        >
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleClearAll}
            className="px-4 py-2 rounded-xl text-xs font-semibold"
            style={{
              background: 'rgba(244,63,94,0.1)',
              border: '1px solid rgba(244,63,94,0.25)',
              color: '#F43F5E',
            }}
          >
            Clear All
          </motion.button>
        </SettingRow>
      </SettingSection>
    </motion.div>
  )
}