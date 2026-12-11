import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

import AppLayout, { PageContainer } from './components/layout/AppLayout'
import Topbar from './components/layout/Topbar'

import Landing from './pages/Landing'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import Dashboard from './pages/Dashboard'
import Academics from './pages/academics/Academics'
import SubjectDetail from './pages/academics/SubjectDetail'
import TopicDetail from './pages/academics/TopicDetail'
import PlacementHub from './pages/placement/PlacementHub'
import CompanyDetail from './pages/placement/CompanyDetail'
import Experiences from './pages/placement/Experiences'
import PrepHub from './pages/placement/PrepHub'
import Resources from './pages/Resources'
import Bookmarks from './pages/Bookmarks'
import Announcements from './pages/Announcements'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import Help from './pages/Help'
import AdminDashboard from './pages/admin/AdminDashboard'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}

function RequireAdmin({ children }) {
  const { isAuthenticated, isAdmin } = useAuth()
  const location = useLocation()
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />
  if (!isAdmin) return <Navigate to="/dashboard" replace />
  return children
}

function withShell(element) {
  return <AppLayout>{element}</AppLayout>
}

function NotFound() {
  return (
    <>
      <Topbar title="Page not found" />
      <PageContainer>
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="font-display text-[64px] font-bold leading-none tracking-[-0.04em] text-ink-200">404</p>
          <h2 className="mt-2 font-display text-[20px] font-bold text-ink-900">This page does not exist</h2>
          <p className="mt-1.5 max-w-sm text-[13.5px] leading-6 text-ink-500">
            The link may be out of date, or the record was removed from the demo dataset.
          </p>
          <div className="mt-5 flex gap-2">
            <Link to="/dashboard" className="btn-primary">Back to dashboard</Link>
            <Link to="/help" className="btn-outline">Help</Link>
          </div>
        </div>
      </PageContainer>
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/dashboard" element={<RequireAuth>{withShell(<Dashboard />)}</RequireAuth>} />
        <Route path="/academics" element={<RequireAuth>{withShell(<Academics />)}</RequireAuth>} />
        <Route path="/academics/:subjectId" element={<RequireAuth>{withShell(<SubjectDetail />)}</RequireAuth>} />
        <Route path="/academics/:subjectId/topics/:topicId" element={<RequireAuth>{withShell(<TopicDetail />)}</RequireAuth>} />

        <Route path="/placement" element={<RequireAuth>{withShell(<PlacementHub />)}</RequireAuth>} />
        <Route path="/placement/companies/:companyId" element={<RequireAuth>{withShell(<CompanyDetail />)}</RequireAuth>} />
        <Route path="/placement/experiences" element={<RequireAuth>{withShell(<Experiences />)}</RequireAuth>} />
        <Route path="/placement/prep" element={<RequireAuth>{withShell(<PrepHub />)}</RequireAuth>} />

        <Route path="/resources" element={<RequireAuth>{withShell(<Resources />)}</RequireAuth>} />
        <Route path="/bookmarks" element={<RequireAuth>{withShell(<Bookmarks />)}</RequireAuth>} />
        <Route path="/announcements" element={<RequireAuth>{withShell(<Announcements />)}</RequireAuth>} />
        <Route path="/profile" element={<RequireAuth>{withShell(<Profile />)}</RequireAuth>} />
        <Route path="/settings" element={<RequireAuth>{withShell(<Settings />)}</RequireAuth>} />
        <Route path="/help" element={<RequireAuth>{withShell(<Help />)}</RequireAuth>} />

        <Route path="/admin" element={<RequireAdmin>{withShell(<AdminDashboard />)}</RequireAdmin>} />

        <Route path="*" element={<RequireAuth>{withShell(<NotFound />)}</RequireAuth>} />
      </Routes>
    </>
  )
}
