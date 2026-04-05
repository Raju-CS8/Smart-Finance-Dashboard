import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DollarSign, Calendar, Tag, FileText } from 'lucide-react'
import toast from 'react-hot-toast'
import useStore from '@/store/useStore'
import { CATEGORIES } from '@/data/mockData'
import Input from '@/components/ui/Input'

export default function TransactionForm() {
  const { modal, addTransaction, updateTransaction, closeModal, isDark } = useStore()
  const isEdit = modal.type === 'edit_transaction'
  const existing = modal.data

  const [form, setForm] = useState({
    description: '',
    category:    'food',
    amount:      '',
    type:        'expense',
    date:        new Date().toISOString().split('T')[0],
  })

  const [errors, setErrors] = useState({})

  // Pre-fill on edit
  useEffect(() => {
    if (isEdit && existing) {
      setForm({
        description: existing.description,
        category:    existing.category,
        amount:      Math.abs(existing.amount).toString(),
        type:        existing.type,
        date:        existing.date,
      })
    }
  }, [isEdit, existing])

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }))
    setErrors((e) => ({ ...e, [key]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.description.trim()) errs.description = 'Description is required'
    if (!form.amount || isNaN(form.amount) || parseFloat(form.amount) <= 0)
      errs.amount = 'Enter a valid positive amount'
    if (!form.date) errs.date = 'Date is required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    const payload = {
      ...form,
      amount: parseFloat(form.amount),
    }
    if (isEdit) {
      updateTransaction(existing.id, payload)
      toast.success('Transaction updated!')
    } else {
      addTransaction(payload)
      toast.success('Transaction added!')
    }
    closeModal()
  }

  const TYPE_OPTIONS = [
    { value: 'expense', label: 'Expense' },
    { value: 'income',  label: 'Income'  },
  ]

  const CATEGORY_OPTIONS = CATEGORIES.map((c) => ({
    value: c.id,
    label: `${c.icon} ${c.label}`,
  }))

  return (
    <div className="space-y-4">
      {/* Type toggle */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wide mb-2 block"
          style={{ color: '#64748B' }}>
          Type
        </label>
        <div
          className="grid grid-cols-2 gap-1 p-1 rounded-xl"
          style={{
            background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
            border: '1px solid rgba(37,99,235,0.1)',
          }}
        >
          {TYPE_OPTIONS.map((opt) => (
            <motion.button
              key={opt.value}
              whileTap={{ scale: 0.97 }}
              onClick={() => set('type', opt.value)}
              className="py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
              style={
                form.type === opt.value
                  ? {
                      background: opt.value === 'expense'
                        ? 'linear-gradient(135deg, rgba(244,63,94,0.25), rgba(244,63,94,0.1))'
                        : 'linear-gradient(135deg, rgba(16,185,129,0.25), rgba(16,185,129,0.1))',
                      border: `1px solid ${opt.value === 'expense'
                        ? 'rgba(244,63,94,0.35)'
                        : 'rgba(16,185,129,0.35)'}`,
                      color: opt.value === 'expense' ? '#F43F5E' : '#10B981',
                    }
                  : {
                      color: '#64748B',
                      border: '1px solid transparent',
                    }
              }
            >
              {opt.value === 'expense' ? '↓ ' : '↑ '}
              {opt.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Description */}
      <Input
        label="Description"
        value={form.description}
        onChange={(v) => set('description', v)}
        placeholder="e.g. Netflix subscription"
        icon={FileText}
        error={errors.description}
        required
      />

      {/* Category */}
      <Input
        label="Category"
        value={form.category}
        onChange={(v) => set('category', v)}
        options={CATEGORY_OPTIONS}
        icon={Tag}
      />

      {/* Amount + Date row */}
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Amount"
          value={form.amount}
          onChange={(v) => set('amount', v)}
          type="number"
          placeholder="0.00"
          icon={DollarSign}
          error={errors.amount}
          required
        />
        <Input
          label="Date"
          value={form.date}
          onChange={(v) => set('date', v)}
          type="date"
          icon={Calendar}
          error={errors.date}
          required
        />
      </div>

      {/* Live preview */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: form.amount ? 1 : 0 }}
        className="rounded-xl px-4 py-3 flex items-center justify-between"
        style={{
          background: form.type === 'expense'
            ? 'rgba(244,63,94,0.06)'
            : 'rgba(16,185,129,0.06)',
          border: `1px solid ${form.type === 'expense'
            ? 'rgba(244,63,94,0.15)'
            : 'rgba(16,185,129,0.15)'}`,
        }}
      >
        <span className="text-xs" style={{ color: '#64748B' }}>Preview</span>
        <span
          className="text-sm font-bold"
          style={{ color: form.type === 'expense' ? '#F43F5E' : '#10B981' }}
        >
          {form.type === 'expense' ? '-' : '+'}
          {form.amount ? `$${parseFloat(form.amount || 0).toFixed(2)}` : '$0.00'}
        </span>
      </motion.div>

      {/* Actions */}
      <div className="flex gap-3 pt-1">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={closeModal}
          className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all"
          style={{
            background: 'rgba(100,116,139,0.1)',
            border: '1px solid rgba(100,116,139,0.2)',
            color: '#94A3B8',
          }}
        >
          Cancel
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.97 }}
          whileHover={{ scale: 1.01 }}
          onClick={handleSubmit}
          className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all"
          style={{
            background: isEdit
              ? 'linear-gradient(135deg, rgba(37,99,235,0.8), rgba(37,99,235,0.6))'
              : form.type === 'expense'
                ? 'linear-gradient(135deg, rgba(244,63,94,0.8), rgba(244,63,94,0.6))'
                : 'linear-gradient(135deg, rgba(16,185,129,0.8), rgba(16,185,129,0.6))',
            border: `1px solid ${isEdit
              ? 'rgba(37,99,235,0.4)'
              : form.type === 'expense'
                ? 'rgba(244,63,94,0.4)'
                : 'rgba(16,185,129,0.4)'}`,
            color: 'white',
            boxShadow: isEdit
              ? '0 0 20px rgba(37,99,235,0.2)'
              : form.type === 'expense'
                ? '0 0 20px rgba(244,63,94,0.2)'
                : '0 0 20px rgba(16,185,129,0.2)',
          }}
        >
          {isEdit ? 'Save Changes' : 'Add Transaction'}
        </motion.button>
      </div>
    </div>
  )
}