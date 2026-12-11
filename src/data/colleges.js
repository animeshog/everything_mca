/** Fictional demo college configuration. Domain validation uses this list. */

export const COLLEGE = {
  name: 'Northfield Institute of Technology',
  shortName: 'NIT Northfield',
  program: 'Master of Computer Applications (MCA)',
  domainHint: 'Use your college email, e.g. you@mca.edu',
  allowedDomains: ['mca.edu', 'college.edu', 'university.edu'],
  supportEmail: 'helpdesk@mca.edu'
}

export const SEMESTERS = [1, 2, 3, 4]

export const emailDomain = (email = '') => (email.split('@')[1] || '').toLowerCase()

export const isCollegeEmail = (email = '') => {
  const domain = emailDomain(email)
  if (!domain) return false
  return COLLEGE.allowedDomains.some((d) => domain === d || domain.endsWith(`.${d}`))
}

export const passwordStrength = (pw = '') => {
  if (!pw) return { score: 0, label: 'Empty', tone: 'ink' }
  let score = 0
  if (pw.length >= 8) score += 1
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1
  if (/\d/.test(pw)) score += 1
  if (/[^A-Za-z0-9]/.test(pw)) score += 1
  const map = [
    { label: 'Too short', tone: 'rose' },
    { label: 'Weak', tone: 'rose' },
    { label: 'Fair', tone: 'amber' },
    { label: 'Good', tone: 'emerald' },
    { label: 'Strong', tone: 'emerald' }
  ]
  return { score, ...map[score] }
}
