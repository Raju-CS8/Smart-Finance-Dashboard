import Sidebar from './Sidebar'
import Navbar from './Navbar'
import Modal from '@/components/ui/Modal'
import useStore from '@/store/useStore'

export default function Layout({ children }) {
  const { modal } = useStore()

  return (
    <div className="flex h-screen overflow-hidden relative z-10">
      {/* Sidebar */}
      <Sidebar />

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Global Modal */}
      {modal.open && <Modal />}
    </div>
  )
}