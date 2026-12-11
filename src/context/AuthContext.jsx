import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { storage, STORAGE_KEYS } from '../lib/storage'
import { demoUsers } from '../data/users'
import { isCollegeEmail } from '../data/colleges'
import { uid } from '../lib/utils'

const AuthContext = createContext(null)

const loadUsers = () => {
  const existing = storage.get(STORAGE_KEYS.users, null)
  if (!Array.isArray(existing) || existing.length === 0) {
    storage.set(STORAGE_KEYS.users, demoUsers)
    return demoUsers
  }
  return existing
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => loadUsers())
  const [user, setUser] = useState(() => {
    const session = storage.get(STORAGE_KEYS.session, null)
    if (!session?.userId) return null
    const all = storage.get(STORAGE_KEYS.users, demoUsers)
    return all.find((u) => u.id === session.userId) || null
  })
  const [remembered, setRemembered] = useState(() => Boolean(storage.get(STORAGE_KEYS.session, null)))

  useEffect(() => {
    storage.set(STORAGE_KEYS.users, users)
  }, [users])

  const persistSession = useCallback((nextUser, remember) => {
    if (remember) {
      storage.set(STORAGE_KEYS.session, { userId: nextUser.id, at: new Date().toISOString() })
    } else {
      // Session still needs to survive a refresh during the demo, but is marked
      // ephemeral so a future backend can use a cookie instead.
      storage.set(STORAGE_KEYS.session, { userId: nextUser.id, at: new Date().toISOString(), ephemeral: true })
      storage.set('ephemeralSession', true)
    }
    setRemembered(remember)
    setUser(nextUser)
  }, [])

  const login = useCallback(
    ({ email, password, remember = false }) => {
      const target = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
      if (!target) return { ok: false, error: 'No account found with that college email.' }
      if (target.password !== password) return { ok: false, error: 'Incorrect password. Try the demo credentials below.' }
      if (target.status === 'suspended') return { ok: false, error: 'This account is suspended. Contact the administrator.' }
      persistSession(target, remember)
      return { ok: true, user: target }
    },
    [users, persistSession]
  )

  const register = useCallback(
    ({ name, email, password, confirmPassword, semester }) => {
      if (!isCollegeEmail(email)) {
        return { ok: false, error: 'Please use a valid college email domain.' }
      }
      if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
        return { ok: false, error: 'An account with that email already exists. Try logging in.' }
      }
      if (password.length < 8) return { ok: false, error: 'Password must be at least 8 characters.' }
      if (password !== confirmPassword) return { ok: false, error: 'Passwords do not match.' }
      const next = {
        id: uid('usr'),
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        semester: Number(semester),
        role: 'student',
        college: 'Northfield Institute of Technology',
        course: 'MCA',
        enrollmentNo: `MCA${new Date().getFullYear()}-${Math.floor(Math.random() * 900 + 100)}`,
        phone: '',
        location: '',
        headline: 'MCA student',
        targetRole: '',
        joinedAt: new Date().toISOString().slice(0, 10),
        avatarColor: 'violet',
        status: 'active'
      }
      setUsers((prev) => [...prev, next])
      persistSession(next, true)
      return { ok: true, user: next }
    },
    [users, persistSession]
  )

  const logout = useCallback(() => {
    storage.remove(STORAGE_KEYS.session)
    storage.remove('ephemeralSession')
    setUser(null)
    setRemembered(false)
  }, [])

  const updateProfile = useCallback(
    (patch) => {
      setUsers((prev) => {
        const next = prev.map((u) => (u.id === user?.id ? { ...u, ...patch } : u))
        return next
      })
      setUser((prev) => (prev ? { ...prev, ...patch } : prev))
      return { ok: true }
    },
    [user]
  )

  const changePassword = useCallback(
    ({ current, next }) => {
      const target = users.find((u) => u.id === user?.id)
      if (!target) return { ok: false, error: 'Session expired. Please log in again.' }
      if (target.password !== current) return { ok: false, error: 'Current password is incorrect.' }
      if (next.length < 8) return { ok: false, error: 'New password must be at least 8 characters.' }
      setUsers((prev) => prev.map((u) => (u.id === target.id ? { ...u, password: next } : u)))
      return { ok: true }
    },
    [users, user]
  )

  const requestPasswordReset = useCallback((email) => {
    const target = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
    if (!target) return { ok: false, error: 'No account found with that college email.' }
    return { ok: true, message: `Demo mode: a reset link would be sent to ${email}. No email is actually dispatched.` }
  }, [users])

  const value = useMemo(
    () => ({
      user,
      users,
      setUsers,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      remembered,
      login,
      register,
      logout,
      updateProfile,
      changePassword,
      requestPasswordReset
    }),
    [user, users, remembered, login, register, logout, updateProfile, changePassword, requestPasswordReset]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
