import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import useStore from '@/store/useStore'
import Layout from '@/components/layout/Layout'
import Dashboard from '@/pages/Dashboard'
import Transactions from '@/pages/Transactions'
import Analytics from '@/pages/Analytics'
import Goals from '@/pages/Goals'
import Settings from '@/pages/Settings'

export default function App() {
  const { isDark, activePage } = useStore()

  // Apply dark/light class to root
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.classList.toggle('light', !isDark)
  }, [isDark])

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':    return <Dashboard />
      case 'analytics':    return <Analytics />
      case 'transactions': return <Transactions />
      case 'goals':        return <Goals />
      case 'settings':     return <Settings />
      default:             return <Dashboard />
    }
  }

  return (
    <div className={isDark ? 'dark' : 'light'}>
      {/* Aurora background */}
      <div className="aurora-bg">
        <div className="aurora-orb aurora-orb-1" />
        <div className="aurora-orb aurora-orb-2" />
        <div className="aurora-orb aurora-orb-3" />
      </div>

      <Layout>
        <AnimatePresence mode="wait">
          <div key={activePage}>
            {renderPage()}
          </div>
        </AnimatePresence>
      </Layout>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0E1420',
            color: '#F1F5F9',
            border: '1px solid rgba(37,99,235,0.2)',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#10B981', secondary: '#0E1420' },
          },
          error: {
            iconTheme: { primary: '#F43F5E', secondary: '#0E1420' },
          },
        }}
      />
    </div>
  )
}