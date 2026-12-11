/** Small presentation/format helpers shared across the app. */

export const cn = (...parts) => parts.filter(Boolean).join(' ')

export const uid = (prefix = 'id') =>
  `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`

/** 12.5 -> "₹12.5 LPA", 4 -> "₹4 LPA", 0 -> "Not disclosed" */
export const formatCtc = (lpa) => {
  const num = Number(lpa)
  if (!num || Number.isNaN(num)) return 'Not disclosed'
  return `₹${num % 1 === 0 ? num : num.toFixed(1)} LPA`
}

export const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')

export const titleCase = (s = '') => s.replace(/\b\w/g, (c) => c.toUpperCase())

export const semesterLabel = (n) => `Semester ${n}`

export const formatDate = (iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) => {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleDateString('en-IN', opts)
}

export const relativeTime = (iso) => {
  if (!iso) return ''
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.round(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.round(hours / 24)
  if (days < 30) return `${days}d ago`
  return formatDate(iso, { day: 'numeric', month: 'short' })
}

export const greeting = () => {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export const clamp = (n, min, max) => Math.min(Math.max(n, min), max)

/** Cheap debounce for search inputs. */
export const debounce = (fn, wait = 220) => {
  let t
  return (...args) => {
    clearTimeout(t)
    t = setTimeout(() => fn(...args), wait)
  }
}

export const matchesQuery = (haystack = '', query = '') => {
  if (!query.trim()) return true
  const terms = query.toLowerCase().trim().split(/\s+/)
  const hay = String(haystack).toLowerCase()
  return terms.every((t) => hay.includes(t))
}

export const average = (arr = []) =>
  arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0

export const companyInitialsColor = (name = '') => {
  const palettes = [
    'bg-violet-100 text-violet-700',
    'bg-blue-100 text-blue-700',
    'bg-emerald-100 text-emerald-700',
    'bg-amber-100 text-amber-700',
    'bg-rose-100 text-rose-700',
    'bg-cyan-100 text-cyan-700',
    'bg-indigo-100 text-indigo-700'
  ]
  let hash = 0
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) % 997
  return palettes[hash % palettes.length]
}

export const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
