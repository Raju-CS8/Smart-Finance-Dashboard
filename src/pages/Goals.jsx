import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Plus, Target, Minus, CheckCircle2 } from 'lucide-react'
import { format, parseISO, differenceInDays } from 'date-fns'
import useStore from '@/store/useStore'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

function GoalCard({ goal, index, isDark, formatAmount, updateGoalProgress, role }) {
  const progress   = Math.min((goal.current / goal.target) * 100, 100)
  const remaining  = goal.target - goal.current
  const isComplete = goal.current >= goal.target
  const daysLeft   = goal.deadline
    ? differenceInDays(parseISO(goal.deadline), new Date())
    : null
  const urgency    = daysLeft !== null && daysLeft < 30 && !isComplete

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="glass-card p-5 relative overflow-hidden"
    >
      {isComplete && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
          className="absolute top-4 right-4">
          <CheckCircle2 size={20} style={{ color: '#10B981' }} />
        </motion.div>
      )}

      <div className="flex items-start gap-3 mb-4">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: `${goal.color}15`, border: `1px solid ${goal.color}25` }}>
          {goal.icon}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-bold text-sm mb-0.5"
            style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
            {goal.title}
          </p>
          {goal.deadline && (
            <p className="text-xs" style={{ color: urgency ? '#F59E0B' : '#64748B' }}>
              {isComplete ? '🎉 Completed!'
                : daysLeft !== null
                  ? daysLeft > 0
                    ? `${daysLeft} days left · ${format(parseISO(goal.deadline), 'MMM d, yyyy')}`
                    : 'Overdue!'
                  : format(parseISO(goal.deadline), 'MMM d, yyyy')}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-end justify-between mb-3">
        <div>
          <p className="text-xl font-bold" style={{ color: goal.color }}>
            {formatAmount(goal.current)}
          </p>
          <p className="text-xs" style={{ color: '#64748B' }}>
            of {formatAmount(goal.target)}
          </p>
        </div>
        <p className="text-sm font-bold" style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
          {progress.toFixed(0)}%
        </p>
      </div>

      <div className="h-2 rounded-full mb-4 overflow-hidden"
        style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
          className="h-full rounded-full relative overflow-hidden"
          style={{
            background: isComplete
              ? 'linear-gradient(90deg, #10B981, #34D399)'
              : `linear-gradient(90deg, ${goal.color}, ${goal.color}99)`,
          }}
        >
          <div className="absolute inset-0 shimmer-line" style={{ opacity: 0.4 }} />
        </motion.div>
      </div>

      {!isComplete && (
        <p className="text-xs mb-4" style={{ color: '#64748B' }}>
          {formatAmount(remaining)} remaining to goal
        </p>
      )}

      {role === 'admin' && !isComplete && (
        <div className="flex gap-2">
          {[50, 100, 250].map((amt) => (
            <motion.button key={amt} whileTap={{ scale: 0.95 }}
              onClick={() => updateGoalProgress(goal.id, amt)}
              className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all"
              style={{
                background: `${goal.color}12`,
                border: `1px solid ${goal.color}25`,
                color: goal.color,
              }}>
              +${amt}
            </motion.button>
          ))}
          <motion.button whileTap={{ scale: 0.95 }}
            onClick={() => updateGoalProgress(goal.id, -50)}
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
            style={{
              background: 'rgba(244,63,94,0.08)',
              border: '1px solid rgba(244,63,94,0.15)',
              color: '#F43F5E',
            }}>
            <Minus size={12} />
          </motion.button>
        </div>
      )}
    </motion.div>
  )
}

export default function Goals() {
  const {
    goals, role, isDark,
    formatAmount, updateGoalProgress, openModal,
  } = useStore()

  const totalSaved  = useMemo(() => goals.reduce((s, g) => s + g.current, 0), [goals])
  const totalTarget = useMemo(() => goals.reduce((s, g) => s + g.target, 0), [goals])
  const completed   = useMemo(() => goals.filter((g) => g.current >= g.target).length, [goals])

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6 max-w-screen-xl"
    >
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight"
            style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
            Financial Goals
          </h2>
          <p className="text-sm mt-0.5" style={{ color: '#64748B' }}>
            {completed} of {goals.length} goals completed
          </p>
        </div>
        {role === 'admin' && (
          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={() => openModal('add_goal')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
            style={{
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
              color: 'white',
              boxShadow: '0 0 24px rgba(37,99,235,0.35)',
            }}>
            <Plus size={16} /> New Goal
          </motion.button>
        )}
      </div>

      {/* Overall progress */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(37,99,235,0.12)', border: '1px solid rgba(37,99,235,0.2)' }}>
              <Target size={18} style={{ color: '#2563EB' }} />
            </div>
            <div>
              <p className="font-bold text-sm"
                style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
                Overall Progress
              </p>
              <p className="text-xs" style={{ color: '#64748B' }}>
                Across all {goals.length} goals
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold" style={{ color: '#2563EB' }}>
              {formatAmount(totalSaved)}
            </p>
            <p className="text-xs" style={{ color: '#64748B' }}>
              of {formatAmount(totalTarget)}
            </p>
          </div>
        </div>

        <div className="h-3 rounded-full overflow-hidden"
          style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((totalSaved / totalTarget) * 100, 100)}%` }}
            transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
            className="h-full rounded-full relative overflow-hidden"
            style={{ background: 'linear-gradient(90deg, #2563EB, #3B82F6, #60A5FA)' }}>
            <div className="absolute inset-0 shimmer-line" />
          </motion.div>
        </div>

        <div className="flex items-center justify-between mt-2">
          <p className="text-xs" style={{ color: '#64748B' }}>
            {((totalSaved / totalTarget) * 100).toFixed(1)}% of total target reached
          </p>
          <p className="text-xs font-semibold" style={{ color: '#10B981' }}>
            {completed} completed 🎉
          </p>
        </div>
      </motion.div>

      {goals.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="glass-card p-12 flex flex-col items-center justify-center gap-4">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
            style={{ background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.12)' }}>
            🎯
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold mb-1"
              style={{ color: isDark ? '#F1F5F9' : '#0F172A' }}>
              No goals yet
            </p>
            <p className="text-xs" style={{ color: '#64748B' }}>
              {role === 'admin'
                ? 'Click "New Goal" to set your first financial target'
                : 'Ask your admin to set up financial goals'}
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {goals.map((goal, i) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              index={i}
              isDark={isDark}
              formatAmount={formatAmount}
              updateGoalProgress={updateGoalProgress}
              role={role}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}