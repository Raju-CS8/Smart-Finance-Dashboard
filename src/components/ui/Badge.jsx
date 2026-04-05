import clsx from 'clsx'

const STYLES = {
  income: {
    bg: 'rgba(16,185,129,0.12)',
    border: 'rgba(16,185,129,0.25)',
    color: '#10B981',
  },
  expense: {
    bg: 'rgba(244,63,94,0.12)',
    border: 'rgba(244,63,94,0.25)',
    color: '#F43F5E',
  },
  neutral: {
    bg: 'rgba(100,116,139,0.12)',
    border: 'rgba(100,116,139,0.2)',
    color: '#64748B',
  },
  cobalt: {
    bg: 'rgba(37,99,235,0.12)',
    border: 'rgba(37,99,235,0.25)',
    color: '#2563EB',
  },
  amber: {
    bg: 'rgba(245,158,11,0.12)',
    border: 'rgba(245,158,11,0.25)',
    color: '#F59E0B',
  },
}

export default function Badge({ label, variant = 'neutral', size = 'sm' }) {
  const s = STYLES[variant] || STYLES.neutral

  return (
    <span
      className={clsx(
        'inline-flex items-center font-semibold rounded-lg',
        size === 'sm' ? 'text-xs px-2.5 py-1' : 'text-sm px-3 py-1.5'
      )}
      style={{
        background: s.bg,
        border: `1px solid ${s.border}`,
        color: s.color,
      }}
    >
      {label}
    </span>
  )
}