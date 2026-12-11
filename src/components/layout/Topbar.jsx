import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import {
  Menu, Bell, ChevronDown, User, Settings, LogOut, ShieldCheck, Circle, Search, HelpCircle
} from 'lucide-react'
import { SearchTrigger, default as GlobalSearch } from './GlobalSearch'
import { useUI } from '../../context/UIContext'
import { useAuth } from '../../context/AuthContext'
import { notifications as seedNotifications } from '../../data/announcements'
import { relativeTime, cn } from '../../lib/utils'

export default function Topbar({ title, subtitle, actions }) {
  const { setSidebarOpen, notificationsOpen, setNotificationsOpen, setSearchOpen } = useUI()
  const { user, isAdmin, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [notes, setNotes] = useState(seedNotifications)
  const menuRef = useRef(null)
  const bellRef = useRef(null)
  const navigate = useNavigate()

  const unread = notes.filter((n) => n.unread).length

  useEffect(() => {
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
      if (bellRef.current && !bellRef.current.contains(e.target)) setNotificationsOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [setNotificationsOpen])

  const go = (path) => {
    setMenuOpen(false)
    setNotificationsOpen(false)
    navigate(path)
  }

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-ink-200/70 bg-[#FAFAFB]/85 backdrop-blur-md">
        <div className="flex h-[62px] items-center gap-3 px-4 sm:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="-ml-1 rounded-lg p-2 text-ink-500 transition hover:bg-ink-100 hover:text-ink-800 lg:hidden"
            aria-label="Open navigation"
          >
            <Menu size={19} />
          </button>

          <div className="min-w-0 flex-1">
            {title ? (
              <>
                <h1 className="truncate font-display text-[16px] font-semibold leading-tight text-ink-900">{title}</h1>
                {subtitle && <p className="hidden truncate text-[12px] text-ink-500 sm:block">{subtitle}</p>}
              </>
            ) : (
              <div className="hidden max-w-md sm:block">
                <SearchTrigger />
              </div>
            )}
          </div>

          {title && (
            <div className="hidden w-[248px] shrink-0 lg:block xl:w-[288px]">
              <SearchTrigger />
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSearchOpen(true)}
              className="rounded-lg p-2 text-ink-500 transition hover:bg-ink-100 hover:text-ink-800 lg:hidden"
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            {actions}

            <div className="relative" ref={bellRef}>
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative rounded-lg p-2 text-ink-500 transition hover:bg-ink-100 hover:text-ink-800"
                aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
              >
                <Bell size={18} />
                {unread > 0 && (
                  <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-600 px-1 text-[9px] font-bold text-white ring-2 ring-[#FAFAFB]">
                    {unread}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-[320px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-pop animate-scale-in">
                  <div className="flex items-center justify-between border-b border-ink-100 px-4 py-3">
                    <p className="text-[13px] font-semibold text-ink-900">Notifications</p>
                    <button
                      onClick={() => setNotes((prev) => prev.map((n) => ({ ...n, unread: false })))}
                      className="text-[11.5px] font-medium text-violet-600 hover:text-violet-700"
                    >
                      Mark all read
                    </button>
                  </div>
                  <ul className="max-h-[320px] overflow-y-auto scrollbar-thin">
                    {notes.map((n) => (
                      <li key={n.id}>
                        <button
                          onClick={() => {
                            setNotes((prev) => prev.map((x) => (x.id === n.id ? { ...x, unread: false } : x)))
                            go(n.link)
                          }}
                          className="flex w-full items-start gap-2.5 border-b border-ink-50 px-4 py-3 text-left transition last:border-0 hover:bg-ink-50"
                        >
                          <Circle
                            size={7}
                            className={cn('mt-1.5 shrink-0', n.unread ? 'fill-violet-500 text-violet-500' : 'fill-ink-200 text-ink-200')}
                          />
                          <span className="min-w-0">
                            <span className={cn('block text-[12.5px] leading-5', n.unread ? 'font-medium text-ink-900' : 'text-ink-600')}>
                              {n.title}
                            </span>
                            <span className="mt-0.5 block text-[11px] text-ink-400">{n.meta}</span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/announcements"
                    onClick={() => setNotificationsOpen(false)}
                    className="block border-t border-ink-100 bg-ink-50/50 px-4 py-2.5 text-center text-[12px] font-medium text-ink-600 transition hover:bg-ink-100"
                  >
                    View all announcements
                  </Link>
                </div>
              )}
            </div>

            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 rounded-xl border border-transparent p-1 pr-1.5 transition hover:border-ink-200 hover:bg-white"
                aria-label="User menu"
                aria-expanded={menuOpen}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-900 text-[11px] font-semibold text-white">
                  {user?.name?.split(' ').map((p) => p[0]).slice(0, 2).join('') || 'EM'}
                </span>
                <ChevronDown size={14} className={cn('hidden text-ink-400 transition-transform sm:block', menuOpen && 'rotate-180')} />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-[248px] overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-pop animate-scale-in">
                  <div className="border-b border-ink-100 px-4 py-3">
                    <p className="truncate text-[13px] font-semibold text-ink-900">{user?.name}</p>
                    <p className="truncate text-[11.5px] text-ink-500">{user?.email}</p>
                    <span className={cn(
                      'mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold',
                      isAdmin ? 'bg-violet-100 text-violet-700' : 'bg-ink-100 text-ink-600'
                    )}>
                      {isAdmin ? <ShieldCheck size={10} /> : <User size={10} />}
                      {isAdmin ? 'Administrator' : `Semester ${user?.semester}`}
                    </span>
                  </div>
                  <div className="p-1.5">
                    <button onClick={() => go('/profile')} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-ink-600 transition hover:bg-ink-50 hover:text-ink-900">
                      <User size={15} className="text-ink-400" /> My profile
                    </button>
                    <button onClick={() => go('/settings')} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-ink-600 transition hover:bg-ink-50 hover:text-ink-900">
                      <Settings size={15} className="text-ink-400" /> Settings
                    </button>
                    {isAdmin && (
                      <button onClick={() => go('/admin')} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-ink-600 transition hover:bg-ink-50 hover:text-ink-900">
                        <ShieldCheck size={15} className="text-ink-400" /> Admin dashboard
                      </button>
                    )}
                    <button onClick={() => go('/help')} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-ink-600 transition hover:bg-ink-50 hover:text-ink-900">
                      <HelpCircle size={15} className="text-ink-400" /> Help & demo notes
                    </button>
                  </div>
                  <div className="border-t border-ink-100 p-1.5">
                    <button
                      onClick={logout}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-rose-600 transition hover:bg-rose-50"
                    >
                      <LogOut size={15} /> Log out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      <GlobalSearch />
    </>
  )
}
