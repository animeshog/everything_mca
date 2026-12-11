/**
 * DATA CLIENT SEAM
 * -----------------
 * The prototype reads/writes localStorage through this module. When the
 * Node/Express + MongoDB backend is ready, replace the bodies below with
 * fetch() calls that hit the same resource names. Views never touch
 * localStorage directly, so no page code needs to change.
 *
 * Planned REST surface:
 *   GET    /api/subjects            POST   /api/subjects
 *   PATCH  /api/subjects/:id        DELETE /api/subjects/:id
 *   GET    /api/companies           POST   /api/companies
 *   GET    /api/experiences         POST   /api/experiences
 *   GET    /api/resources           POST   /api/resources
 *   GET    /api/announcements       POST   /api/announcements
 *   GET    /api/users               PATCH  /api/users/:id
 *   GET    /api/bookmarks?user=:id  POST   /api/bookmarks
 *   POST   /api/auth/login          POST   /api/auth/register
 */

import { storage, STORAGE_KEYS } from './storage'

const read = (collection, seed = []) => storage.get(collection, seed)
const write = (collection, rows) => storage.set(collection, rows)

export const db = {
  list(collection, seed) {
    return read(collection, seed)
  },
  save(collection, rows) {
    write(collection, rows)
    return rows
  },
  reset(collection, seed) {
    write(collection, seed)
    return seed
  }
}

export const COLLECTIONS = {
  users: STORAGE_KEYS.users,
  subjects: STORAGE_KEYS.subjects,
  companies: STORAGE_KEYS.companies,
  experiences: STORAGE_KEYS.experiences,
  resources: STORAGE_KEYS.resources,
  announcements: STORAGE_KEYS.announcements,
  bookmarks: STORAGE_KEYS.bookmarks
}
