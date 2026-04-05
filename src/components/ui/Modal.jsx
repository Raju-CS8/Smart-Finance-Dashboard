import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import toast from 'react-hot-toast'
import useStore from '@/store/useStore'
import TransactionForm from '@/components/transactions/TransactionForm'
import Input from '@/components/ui/Input'

export default function Modal() {
  const { modal, closeModal, isDark } = useStore()

  const TITLES = {
    add_transaction:  'Add Transaction',
    edit_transaction: 'Edit Transaction',
    add_goal:         'Add New Goal',
    delete_confirm:   'Confirm Delete',
  }

  return (
    <AnimatePresence>
      {modal.open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-40"
            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ pointerEvents: 'none' }}
          >
            <div className="w-full max-w-md rounded-2xl overflow-hidden"
              style={{
                pointerEvents: 'all',
                background: isDark ? '#0E1420' : '#FFFFFF',
                border: '1px solid rgba(37,99,235,0.2)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
              }}>
              <div className="flex items-center justify-between px-6 py-4"
                style={{ borderBottom: '1px solid rgba(37,99,235,0.1)' }}>
                <h2 className="text-lg font-bold"
                  style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
                  {TITLES[modal.type] || 'Dialog'}
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }}
                  onClick={closeModal}
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(244,63,94,0.1)', color: '#F43F5E' }}>
                  <X size={16} />
                </motion.button>
              </div>
              <div className="p-6">
                {(modal.type === 'add_transaction' || modal.type === 'edit_transaction') && <TransactionForm />}
                {modal.type === 'delete_confirm' && <DeleteConfirm />}
                {modal.type === 'add_goal' && <GoalForm />}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function DeleteConfirm() {
  const { modal, closeModal, deleteTransaction, isDark } = useStore()
  const data = modal.data

  const handleDelete = () => {
    deleteTransaction(data.id)
    toast.success('Transaction deleted')
    closeModal()
  }

  return (
    <div className="space-y-6">
      <p style={{ color: isDark ? '#94A3B8' : '#64748B' }}>
        Are you sure you want to delete{' '}
        <span style={{ color: isDark ? '#F1F5F9' : '#0F172A', fontWeight: 600 }}>
          "{data?.description}"
        </span>
        ? This cannot be undone.
      </p>
      <div className="flex gap-3">
        <motion.button whileTap={{ scale: 0.97 }} onClick={closeModal}
          className="flex-1 py-3 rounded-xl text-sm font-semibold"
          style={{ background: 'rgba(100,116,139,0.1)', border: '1px solid rgba(100,116,139,0.2)', color: '#94A3B8' }}>
          Cancel
        </motion.button>
        <motion.button whileTap={{ scale: 0.97 }} onClick={handleDelete}
          className="flex-1 py-3 rounded-xl text-sm font-semibold"
          style={{ background: 'rgba(244,63,94,0.2)', border: '1px solid rgba(244,63,94,0.35)', color: '#F43F5E' }}>
          Delete
        </motion.button>
      </div>
    </div>
  )
}

function GoalForm() {
  const { addGoal, closeModal } = useStore()
  const [form, setForm] = useState({
    title: '', target: '', deadline: '', icon: '🎯', color: '#2563EB',
  })

  const ICONS  = ['🎯','🛡️','💻','✈️','🏠','🚗','📚','💍','🏋️','🎸']
  const COLORS = ['#2563EB','#10B981','#F59E0B','#F43F5E','#8B5CF6','#EC4899','#06B6D4']
  const set    = (key, val) => setForm((f) => ({ ...f, [key]: val }))

  const handleSubmit = () => {
    if (!form.title.trim() || !form.target) {
      toast.error('Title and target amount are required')
      return
    }
    addGoal({ ...form, target: parseFloat(form.target) })
    toast.success('Goal created!')
    closeModal()
  }

  return (
    <div className="space-y-4">
      <Input label="Goal Title" value={form.title}
        onChange={(v) => set('title', v)} placeholder="e.g. Emergency Fund" required />
      <Input label="Target Amount" value={form.target}
        onChange={(v) => set('target', v)} type="number" placeholder="10000" required />
      <Input label="Deadline (optional)" value={form.deadline}
        onChange={(v) => set('deadline', v)} type="date" />

      <div>
        <label className="text-xs font-semibold uppercase tracking-wide mb-2 block"
          style={{ color: '#64748B' }}>Icon</label>
        <div className="flex gap-2 flex-wrap">
          {ICONS.map((ic) => (
            <motion.button key={ic} whileTap={{ scale: 0.9 }}
              onClick={() => set('icon', ic)}
              className="text-xl p-2 rounded-xl transition-all"
              style={{
                background: form.icon === ic ? 'rgba(37,99,235,0.2)' : 'rgba(255,255,255,0.04)',
                border: form.icon === ic ? '1px solid rgba(37,99,235,0.4)' : '1px solid rgba(255,255,255,0.06)',
              }}>
              {ic}
            </motion.button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold uppercase tracking-wide mb-2 block"
          style={{ color: '#64748B' }}>Color</label>
        <div className="flex gap-2 flex-wrap">
          {COLORS.map((c) => (
            <motion.button key={c} whileTap={{ scale: 0.9 }}
              onClick={() => set('color', c)}
              className="w-8 h-8 rounded-full transition-all"
              style={{
                background: c,
                outline: form.color === c ? `3px solid ${c}` : 'none',
                outlineOffset: '2px',
                boxShadow: form.color === c ? `0 0 12px ${c}60` : 'none',
              }} />
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <motion.button whileTap={{ scale: 0.97 }} onClick={closeModal}
          className="flex-1 py-3 rounded-xl text-sm font-semibold"
          style={{ background: 'rgba(100,116,139,0.1)', border: '1px solid rgba(100,116,139,0.2)', color: '#94A3B8' }}>
          Cancel
        </motion.button>
        <motion.button whileTap={{ scale: 0.97 }} onClick={handleSubmit}
          className="flex-1 py-3 rounded-xl text-sm font-semibold"
          style={{
            background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
            color: 'white',
            boxShadow: '0 0 20px rgba(37,99,235,0.3)',
          }}>
          Create Goal
        </motion.button>
      </div>
    </div>
  )
}