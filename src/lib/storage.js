/**
 * Thin localStorage wrapper.
 *
 * Every read/write is namespaced under `emca:` so this prototype can later be
 * swapped for an HTTP client (Node/Express + MongoDB) without touching views:
 *   storage.get(key)   -> GET  /api/<key>
 *   storage.set(key,v) -> PUT  /api/<key>
 * See src/lib/dataClient.js for the seam.
 */

const PREFIX = 'emca:'

export const storage = {
  get(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(PREFIX + key)
      if (raw === null) return fallback
      return JSON.parse(raw)
    } catch {
      return fallback
    }
  },

  set(key, value) {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
      return true
    } catch {
      return false
    }
  },

  remove(key) {
    try {
      window.localStorage.removeItem(PREFIX + key)
    } catch {
      /* ignore */
    }
  },

  keys() {
    try {
      return Object.keys(window.localStorage)
        .filter((k) => k.startsWith(PREFIX))
        .map((k) => k.slice(PREFIX.length))
    } catch {
      return []
    }
  }
}

export const STORAGE_KEYS = {
  users: 'users',
  session: 'session',
  subjects: 'subjects',
  companies: 'companies',
  experiences: 'experiences',
  resources: 'resources',
  announcements: 'announcements',
  bookmarks: 'bookmarks',
  bookmarksByUser: 'bookmarksByUser',
  seedVersion: 'seedVersion'
}
