import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import useStore from '@/store/useStore'
import clsx from 'clsx'

export default function Input({
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  options,       // for <select>
  required,
  error,
  icon: Icon,
}) {
  const { isDark } = useStore()
  const [showPw, setShowPw] = useState(false)

  const baseStyle = {
    background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
    border: error
      ? '1px solid rgba(244,63,94,0.4)'
      : '1px solid rgba(37,99,235,0.15)',
    borderRadius: '12px',
    color: isDark ? '#F1F5F9' : '#0F172A',
    fontSize: '14px',
    width: '100%',
    outline: 'none',
    transition: 'all 0.2s',
  }

  const inputClass = clsx(
    'w-full transition-all duration-200',
    Icon ? 'pl-10 pr-4 py-3' : 'px-4 py-3'
  )

  return (
    <div className="space-y-1.5">
      {label && (
        <label
          className="text-xs font-semibold uppercase tracking-wide"
          style={{ color: '#64748B' }}
        >
          {label}
          {required && <span style={{ color: '#F43F5E' }}> *</span>}
        </label>
      )}

      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <Icon size={15} style={{ color: '#64748B' }} />
          </div>
        )}

        {options ? (
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{ ...baseStyle, padding: '12px 16px', cursor: 'pointer' }}
            onFocus={(e) => {
              e.target.style.border = '1px solid rgba(37,99,235,0.5)'
              e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.1)'
            }}
            onBlur={(e) => {
              e.target.style.border = '1px solid rgba(37,99,235,0.15)'
              e.target.style.boxShadow = 'none'
            }}
          >
            {options.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                style={{ background: isDark ? '#0E1420' : '#FFFFFF' }}
              >
                {opt.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            type={type === 'password' ? (showPw ? 'text' : 'password') : type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={inputClass}
            style={baseStyle}
            onFocus={(e) => {
              e.target.style.border = '1px solid rgba(37,99,235,0.5)'
              e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.1)'
            }}
            onBlur={(e) => {
              e.target.style.border = error
                ? '1px solid rgba(244,63,94,0.4)'
                : '1px solid rgba(37,99,235,0.15)'
              e.target.style.boxShadow = 'none'
            }}
          />
        )}

        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPw((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
            style={{ color: '#64748B' }}
          >
            {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>

      {error && (
        <p className="text-xs" style={{ color: '#F43F5E' }}>
          {error}
        </p>
      )}
    </div>
  )
}