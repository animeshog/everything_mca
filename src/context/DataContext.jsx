import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { storage, STORAGE_KEYS } from '../lib/storage'
import { subjects as seedSubjects } from '../data/subjects'
import { companies as seedCompanies } from '../data/companies'
import { experiences as seedExperiences } from '../data/experiences'
import { resources as seedResources } from '../data/resources'
import { announcements as seedAnnouncements } from '../data/announcements'
import { useAuth } from './AuthContext'
import { uid } from '../lib/utils'

const DataContext = createContext(null)

const SEED_VERSION = '2026-12-11.1'

const bump = (arr) => arr
const useCollection = (key, seed) => {
  const [rows, setRows] = useState(() => {
    const saved = storage.get(key, null)
    return Array.isArray(saved) ? saved : seed
  })
  useEffect(() => {
    storage.set(key, rows)
  }, [key, rows])
  return [rows, setRows]
}

export function DataProvider({ children }) {
  const { user } = useAuth()

  // Re-seed once when the data schema/content version changes.
  useEffect(() => {
    if (storage.get(STORAGE_KEYS.seedVersion) !== SEED_VERSION) {
      storage.set(STORAGE_KEYS.subjects, seedSubjects)
      storage.set(STORAGE_KEYS.companies, seedCompanies)
      storage.set(STORAGE_KEYS.experiences, seedExperiences)
      storage.set(STORAGE_KEYS.resources, seedResources)
      storage.set(STORAGE_KEYS.announcements, seedAnnouncements)
      storage.set(STORAGE_KEYS.seedVersion, SEED_VERSION)
      setSubjects(seedSubjects)
      setCompanies(seedCompanies)
      setExperiences(seedExperiences)
      setResources(seedResources)
      setAnnouncements(seedAnnouncements)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [subjects, setSubjects] = useCollection(STORAGE_KEYS.subjects, seedSubjects)
  const [companies, setCompanies] = useCollection(STORAGE_KEYS.companies, seedCompanies)
  const [experiences, setExperiences] = useCollection(STORAGE_KEYS.experiences, seedExperiences)
  const [resources, setResources] = useCollection(STORAGE_KEYS.resources, seedResources)
  const [announcements, setAnnouncements] = useCollection(STORAGE_KEYS.announcements, seedAnnouncements)

  // Bookmarks are per-user so the admin and student demos stay separate.
  const bookmarkKey = user ? `${STORAGE_KEYS.bookmarksByUser}:${user.id}` : `${STORAGE_KEYS.bookmarksByUser}:guest`
  const [bookmarkMap, setBookmarkMap] = useState(() => storage.get(bookmarkKey, {}))

  useEffect(() => {
    setBookmarkMap(storage.get(bookmarkKey, {}))
  }, [bookmarkKey])

  const persistBookmarks = useCallback(
    (next) => {
      setBookmarkMap(next)
      storage.set(bookmarkKey, next)
    },
    [bookmarkKey]
  )

  const toggleBookmark = useCallback(
    (entry) => {
      const next = { ...bookmarkMap }
      if (next[entry.id]) {
        delete next[entry.id]
        persistBookmarks(next)
        return false
      }
      next[entry.id] = { ...entry, savedAt: new Date().toISOString() }
      persistBookmarks(next)
      return true
    },
    [bookmarkMap, persistBookmarks]
  )

  const isBookmarked = useCallback((id) => Boolean(bookmarkMap[id]), [bookmarkMap])
  const clearBookmarks = useCallback(() => {
    persistBookmarks({})
  }, [persistBookmarks])
  const bookmarks = useMemo(
    () => Object.values(bookmarkMap).sort((a, b) => (a.savedAt < b.savedAt ? 1 : -1)),
    [bookmarkMap]
  )

  /* ---------------------------- Academics CRUD --------------------------- */
  const saveSubject = useCallback((draft) => {
    setSubjects((prev) => {
      if (draft.id && prev.some((s) => s.id === draft.id)) {
        return prev.map((s) => (s.id === draft.id ? { ...s, ...draft } : s))
      }
      return [{ ...draft, id: draft.id || uid('sub'), units: [], unitCount: 0, topicCount: 0 }, ...prev]
    })
  }, [setSubjects])

  const deleteSubject = useCallback((id) => setSubjects((prev) => prev.filter((s) => s.id !== id)), [setSubjects])

  const saveUnit = useCallback((subjectId, draft) => {
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id !== subjectId) return s
        const units = draft.id && s.units.some((u) => u.id === draft.id)
          ? s.units.map((u) => (u.id === draft.id ? { ...u, ...draft } : u))
          : [...s.units, { ...draft, id: draft.id || uid('unit'), topics: [] }]
        return { ...s, units, unitCount: units.length, topicCount: units.reduce((n, u) => n + u.topics.length, 0) }
      })
    )
  }, [setSubjects])

  const deleteUnit = useCallback((subjectId, unitId) => {
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id !== subjectId) return s
        const units = s.units.filter((u) => u.id !== unitId)
        return { ...s, units, unitCount: units.length, topicCount: units.reduce((n, u) => n + u.topics.length, 0) }
      })
    )
  }, [setSubjects])

  const saveTopic = useCallback((subjectId, unitId, draft) => {
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id !== subjectId) return s
        const units = s.units.map((u) => {
          if (u.id !== unitId) return u
          const topics = draft.id && u.topics.some((t) => t.id === draft.id)
            ? u.topics.map((t) => (t.id === draft.id ? { ...t, ...draft } : t))
            : [...u.topics, { ...draft, id: draft.id || uid('topic') }]
          return { ...u, topics }
        })
        return { ...s, units, topicCount: units.reduce((n, u) => n + u.topics.length, 0) }
      })
    )
  }, [setSubjects])

  const deleteTopic = useCallback((subjectId, unitId, topicId) => {
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id !== subjectId) return s
        const units = s.units.map((u) => (u.id === unitId ? { ...u, topics: u.topics.filter((t) => t.id !== topicId) } : u))
        return { ...s, units, topicCount: units.reduce((n, u) => n + u.topics.length, 0) }
      })
    )
  }, [setSubjects])

  /* ---------------------------- Placement CRUD --------------------------- */
  const saveCompany = useCallback((draft) => {
    setCompanies((prev) => {
      if (draft.id && prev.some((c) => c.id === draft.id)) {
        return prev.map((c) => (c.id === draft.id ? { ...c, ...draft } : c))
      }
      return [{ ...draft, id: draft.id || uid('co') }, ...prev]
    })
  }, [setCompanies])

  const deleteCompany = useCallback((id) => setCompanies((prev) => prev.filter((c) => c.id !== id)), [setCompanies])

  const saveExperience = useCallback((draft) => {
    setExperiences((prev) => {
      if (draft.id && prev.some((e) => e.id === draft.id)) {
        return prev.map((e) => (e.id === draft.id ? { ...e, ...draft } : e))
      }
      return [{ ...draft, id: draft.id || uid('exp') }, ...prev]
    })
  }, [setExperiences])

  const deleteExperience = useCallback((id) => setExperiences((prev) => prev.filter((e) => e.id !== id)), [setExperiences])

  /* --------------------------- Resources CRUD ---------------------------- */
  const saveResource = useCallback((draft) => {
    setResources((prev) => {
      if (draft.id && prev.some((r) => r.id === draft.id)) {
        return prev.map((r) => (r.id === draft.id ? { ...r, ...draft } : r))
      }
      return [{ ...draft, id: draft.id || uid('res') }, ...prev]
    })
  }, [setResources])

  const deleteResource = useCallback((id) => setResources((prev) => prev.filter((r) => r.id !== id)), [setResources])

  const saveAnnouncement = useCallback((draft) => {
    setAnnouncements((prev) => {
      if (draft.id && prev.some((a) => a.id === draft.id)) {
        return prev.map((a) => (a.id === draft.id ? { ...a, ...draft } : a))
      }
      return [{ ...draft, id: draft.id || uid('ann') }, ...prev]
    })
  }, [setAnnouncements])

  const deleteAnnouncement = useCallback((id) => setAnnouncements((prev) => prev.filter((a) => a.id !== id)), [setAnnouncements])

  const resetDemoData = useCallback(() => {
    storage.set(STORAGE_KEYS.subjects, seedSubjects)
    storage.set(STORAGE_KEYS.companies, seedCompanies)
    storage.set(STORAGE_KEYS.experiences, seedExperiences)
    storage.set(STORAGE_KEYS.resources, seedResources)
    storage.set(STORAGE_KEYS.announcements, seedAnnouncements)
    storage.set(STORAGE_KEYS.seedVersion, SEED_VERSION)
    setSubjects(bump(seedSubjects))
    setCompanies(bump(seedCompanies))
    setExperiences(bump(seedExperiences))
    setResources(bump(seedResources))
    setAnnouncements(bump(seedAnnouncements))
  }, [setSubjects, setCompanies, setExperiences, setResources, setAnnouncements])

  const value = useMemo(
    () => ({
      subjects,
      companies,
      experiences,
      resources,
      announcements,
      bookmarks,
      bookmarkMap,
      toggleBookmark,
      isBookmarked,
      clearBookmarks,
      saveSubject,
      deleteSubject,
      saveUnit,
      deleteUnit,
      saveTopic,
      deleteTopic,
      saveCompany,
      deleteCompany,
      saveExperience,
      deleteExperience,
      saveResource,
      deleteResource,
      saveAnnouncement,
      deleteAnnouncement,
      resetDemoData
    }),
    [
      subjects, companies, experiences, resources, announcements, bookmarks, bookmarkMap,
      toggleBookmark, isBookmarked, clearBookmarks, saveSubject, deleteSubject, saveUnit, deleteUnit,
      saveTopic, deleteTopic, saveCompany, deleteCompany, saveExperience, deleteExperience,
      saveResource, deleteResource, saveAnnouncement, deleteAnnouncement, resetDemoData
    ]
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export const useData = () => {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used inside DataProvider')
  return ctx
}
