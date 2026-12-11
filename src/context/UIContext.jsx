import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { storage } from '../lib/storage'

const UIContext = createContext(null)

export function UIContextProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => Boolean(storage.get('sidebarCollapsed', false)))
  const [searchOpen, setSearchOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [density, setDensity] = useState(() => storage.get('ui.density', 'comfortable'))

  useEffect(() => {
    storage.set('sidebarCollapsed', sidebarCollapsed)
  }, [sidebarCollapsed])

  useEffect(() => {
    storage.set('ui.density', density)
  }, [density])

  // Close transient overlays on Escape; open command palette with ⌘K / Ctrl+K.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((v) => !v)
      }
      if (e.key === 'Escape') {
        setSearchOpen(false)
        setNotificationsOpen(false)
        setSidebarOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const value = useMemo(
    () => ({
      sidebarOpen,
      setSidebarOpen,
      sidebarCollapsed,
      setSidebarCollapsed,
      searchOpen,
      setSearchOpen,
      notificationsOpen,
      setNotificationsOpen,
      density,
      setDensity
    }),
    [sidebarOpen, sidebarCollapsed, searchOpen, notificationsOpen, density]
  )

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export const useUI = () => {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error('useUI must be used inside UIContextProvider')
  return ctx
}
