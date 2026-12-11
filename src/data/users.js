/** Demo student + admin accounts. Passwords are plaintext ONLY for this prototype. */

export const demoUsers = [
  {
    id: 'usr_animesh',
    name: 'Animesh Verma',
    email: 'animesh@mca.edu',
    password: 'demo1234',
    semester: 3,
    role: 'student',
    college: 'Northfield Institute of Technology',
    course: 'MCA',
    enrollmentNo: 'MCA2024-018',
    phone: '+91 98••• ••210',
    location: 'Pune, Maharashtra',
    headline: 'MCA student • backend & data curious',
    targetRole: 'Backend Engineer',
    joinedAt: '2024-07-18',
    avatarColor: 'violet'
  },
  {
    id: 'usr_admin',
    name: 'Dr. Priya Nair',
    email: 'admin@mca.edu',
    password: 'admin1234',
    semester: 4,
    role: 'admin',
    college: 'Northfield Institute of Technology',
    course: 'MCA',
    enrollmentNo: 'FAC-2201',
    phone: '+91 99••• ••431',
    location: 'Pune, Maharashtra',
    headline: 'Placement & academics coordinator',
    targetRole: 'Administrator',
    joinedAt: '2023-06-02',
    avatarColor: 'blue'
  },
  {
    id: 'usr_riya',
    name: 'Riya Sharma',
    email: 'riya@college.edu',
    password: 'demo1234',
    semester: 2,
    role: 'student',
    college: 'Northfield Institute of Technology',
    course: 'MCA',
    enrollmentNo: 'MCA2025-041',
    phone: '+91 97••• ••882',
    location: 'Indore, Madhya Pradesh',
    headline: 'Semester 2 • frontend enthusiast',
    targetRole: 'Frontend Developer',
    joinedAt: '2025-07-11',
    avatarColor: 'emerald'
  },
  {
    id: 'usr_kabir',
    name: 'Kabir Menon',
    email: 'kabir@mca.edu',
    password: 'demo1234',
    semester: 4,
    role: 'student',
    college: 'Northfield Institute of Technology',
    course: 'MCA',
    enrollmentNo: 'MCA2023-007',
    phone: '+91 90••• ••664',
    location: 'Kochi, Kerala',
    headline: 'Final semester • DSA + systems',
    targetRole: 'SDE',
    joinedAt: '2023-07-24',
    avatarColor: 'amber'
  }
]

export const demoCredentials = [
  { label: 'Student demo', email: 'animesh@mca.edu', password: 'demo1234' },
  { label: 'Admin demo', email: 'admin@mca.edu', password: 'admin1234' }
]
