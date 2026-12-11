import { cn } from '../../lib/utils'
import { useUI } from '../../context/UIContext'
import Sidebar from './Sidebar'

export default function AppLayout({ children }) {
  const { sidebarCollapsed } = useUI()
  return (
    <div className="min-h-screen bg-[#FAFAFB]">
      <Sidebar />
      <div className={cn('transition-[padding] duration-200', sidebarCollapsed ? 'lg:pl-[68px]' : 'lg:pl-[248px]')}>
        {children}
      </div>
    </div>
  )
}

export function PageContainer({ children, className, wide = false }) {
  return (
    <main className={cn('mx-auto w-full px-4 py-6 sm:px-6 sm:py-8', wide ? 'max-w-[1400px]' : 'max-w-[1180px]', className)}>
      {children}
    </main>
  )
}
