import { NavLink, Link } from 'react-router-dom'
import {
  LayoutDashboard, GraduationCap, Briefcase, Library, Bookmark, Megaphone,
  User, Settings, ShieldCheck, ChevronsLeft, ChevronsRight, X, Sparkles, LogOut
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { useUI } from '../../context/UIContext'
import { useAuth } from '../../context/AuthContext'

const primaryNav = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/academics', label: 'Academics', icon: GraduationCap },
  { to: '/placement', label: 'Placement Hub', icon: Briefcase },
  { to: '/resources', label: 'Resources', icon: Library },
  { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
  { to: '/announcements', label: 'Announcements', icon: Megaphone },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings }
]

function Brand({ collapsed }) {
  return (
    <Link to="/dashboard" className="flex items-center gap-2.5 px-1 py-0.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-white shadow-soft">
        <Sparkles size={17} strokeWidth={2.2} />
      </span>
      {!collapsed && (
        <span className="min-w-0">
          <span className="block truncate font-display text-[14.5px] font-bold leading-tight text-ink-900">Everything MCA</span>
          <span className="block truncate text-[11px] font-medium text-ink-400">One platform. Entire journey.</span>
        </span>
      )}
    </Link>
  )
}

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, sidebarCollapsed, setSidebarCollapsed } = useUI()
  const { user, isAdmin, logout } = useAuth()

  const content = (mobile = false) => {
    const collapsed = mobile ? false : sidebarCollapsed
    return (
      <div className="flex h-full flex-col">
        <div className={cn('flex items-center justify-between gap-2 border-b border-ink-100 px-4 py-3.5', collapsed && 'justify-center px-2')}>
          <Brand collapsed={collapsed} />
          {mobile && (
            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-1.5 text-ink-400 transition hover:bg-ink-100"
              aria-label="Close navigation"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-3 scrollbar-thin" aria-label="Main navigation">
          {!collapsed && <p className="px-2.5 pb-2 pt-1 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-400">Workspace</p>}
          <ul className="space-y-1">
            {primaryNav.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={() => mobile && setSidebarOpen(false)}
                  title={collapsed ? label : undefined}
                  className={({ isActive }) =>
                    cn('nav-link', collapsed && 'justify-center px-0 py-2.5', isActive && 'nav-link-active')
                  }
                >
                  <Icon size={17} strokeWidth={2} className="shrink-0" />
                  {!collapsed && <span className="truncate">{label}</span>}
                </NavLink>
              </li>
            ))}
          </ul>

          {isAdmin && (
            <>
              {!collapsed && <p className="px-2.5 pb-2 pt-5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-400">Administration</p>}
              <ul className="space-y-1">
                <li>
                  <NavLink
                    to="/admin"
                    onClick={() => mobile && setSidebarOpen(false)}
                    title={collapsed ? 'Admin Dashboard' : undefined}
                    className={({ isActive }) => cn('nav-link', collapsed && 'justify-center px-0 py-2.5', isActive && 'nav-link-active')}
                  >
                    <ShieldCheck size={17} strokeWidth={2} className="shrink-0" />
                    {!collapsed && <span className="truncate">Admin Dashboard</span>}
                  </NavLink>
                </li>
              </ul>
            </>
          )}
        </nav>

        <div className="border-t border-ink-100 p-2.5">
          {!collapsed && (
            <div className="mb-2 rounded-xl border border-ink-200/80 bg-gradient-to-br from-violet-50 to-white p-3">
              <p className="text-[11.5px] font-semibold text-ink-800">Demo prototype</p>
              <p className="mt-0.5 text-[11px] leading-4 text-ink-500">
                Sample academic and placement data. No real college records.
              </p>
            </div>
          )}
          <div className={cn('flex items-center gap-2 rounded-xl p-1.5', collapsed && 'flex-col')}>
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-900 text-[11px] font-semibold text-white">
                {user?.name?.split(' ').map((p) => p[0]).slice(0, 2).join('') || 'EM'}
              </span>
              {!collapsed && (
                <span className="min-w-0">
                  <span className="block truncate text-[12.5px] font-semibold text-ink-800">{user?.name || 'Guest'}</span>
                  <span className="block truncate text-[11px] text-ink-400">
                    {user?.role === 'admin' ? 'Administrator' : `Semester ${user?.semester ?? '—'}`}
                  </span>
                </span>
              )}
            </div>
            <button
              onClick={logout}
              title="Log out"
              className="rounded-lg p-1.5 text-ink-400 transition hover:bg-ink-100 hover:text-ink-700"
              aria-label="Log out"
            >
              <LogOut size={15} />
            </button>
          </div>
          <button
            onClick={() => setSidebarCollapsed((v) => !v)}
            className="mt-1 hidden w-full items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11.5px] font-medium text-ink-400 transition hover:bg-ink-100 hover:text-ink-700 lg:flex"
          >
            {sidebarCollapsed ? <ChevronsRight size={14} /> : <><ChevronsLeft size={14} /> Collapse</>}
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Desktop rail */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 hidden border-r border-ink-200/70 bg-white transition-[width] duration-200 lg:block',
          sidebarCollapsed ? 'w-[68px]' : 'w-[248px]'
        )}
      >
        {content(false)}
      </aside>

      {/* Mobile drawer */}
      <div className={cn('fixed inset-0 z-50 lg:hidden', sidebarOpen ? 'pointer-events-auto' : 'pointer-events-none')}>
        <div
          className={cn('absolute inset-0 bg-ink-950/40 transition-opacity duration-200', sidebarOpen ? 'opacity-100' : 'opacity-0')}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
        <aside
          className={cn(
            'absolute inset-y-0 left-0 w-[280px] max-w-[85vw] border-r border-ink-200 bg-white transition-transform duration-250',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          {content(true)}
        </aside>
      </div>
    </>
  )
}
