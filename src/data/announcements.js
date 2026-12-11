export const announcements = [
  {
    id: 'ann_1',
    title: 'Semester 3 internal assessment schedule released',
    category: 'Academics',
    body:
      'The internal assessment timetable for Semester 3 is now available. Review the unit-wise coverage list and confirm your lab slot with the class coordinator before Friday. (Demo announcement.)',
    author: 'Examination Cell',
    date: '2026-12-09',
    pinned: true,
    priority: 'high',
    link: '/academics'
  },
  {
    id: 'ann_2',
    title: 'Demo placement drive registrations open',
    category: 'Placement',
    body:
      'Registrations for the upcoming demo placement drive are open until 18 December. Update your profile, target role and resume link before applying. All company data shown on this prototype is fictional. (Demo announcement.)',
    author: 'Placement Cell',
    date: '2026-12-08',
    pinned: true,
    priority: 'high',
    link: '/placement'
  },
  {
    id: 'ann_3',
    title: 'New DBMS and DSA study material added',
    category: 'Resources',
    body:
      'Twelve new topics across DBMS, DSA and Operating Systems now have written notes, recorded walkthroughs and FAQ sets. Check the Resources library for the latest additions. (Demo announcement.)',
    author: 'Academic Team',
    date: '2026-12-06',
    pinned: false,
    priority: 'normal',
    link: '/resources'
  },
  {
    id: 'ann_4',
    title: 'Mock interview slots for final semester students',
    category: 'Placement',
    body:
      'Peer mock interviews run every Wednesday and Saturday in the seminar hall. Bring one printed resume. Sign-up sheet is with the placement coordinator. (Demo announcement.)',
    author: 'Placement Cell',
    date: '2026-12-04',
    pinned: false,
    priority: 'normal',
    link: '/placement/prep'
  },
  {
    id: 'ann_5',
    title: 'Library access extended during assessment weeks',
    category: 'Campus',
    body:
      'The central library will remain open until 9:00 PM from 12 to 20 December. Reference copies of all recommended texts are available at the front desk. (Demo announcement.)',
    author: 'Library Committee',
    date: '2026-12-02',
    pinned: false,
    priority: 'low',
    link: null
  },
  {
    id: 'ann_6',
    title: 'Resume review clinic — book a 20-minute slot',
    category: 'Placement',
    body:
      'Faculty mentors will review resumes line by line. Book a slot through the placement portal and upload your latest draft as a PDF. (Demo announcement.)',
    author: 'Placement Cell',
    date: '2026-11-29',
    pinned: false,
    priority: 'normal',
    link: '/profile'
  }
]

export const announcementCategories = ['Academics', 'Placement', 'Resources', 'Campus']

export const notifications = [
  {
    id: 'ntf_1',
    title: 'Semester 3 assessment schedule is out',
    meta: 'Academics · 2h ago',
    unread: true,
    link: '/announcements'
  },
  {
    id: 'ntf_2',
    title: 'Demo placement drive registrations close 18 Dec',
    meta: 'Placement · 5h ago',
    unread: true,
    link: '/placement'
  },
  {
    id: 'ntf_3',
    title: 'New notes added: DBMS normalisation',
    meta: 'Resources · 1d ago',
    unread: false,
    link: '/academics/dbms'
  },
  {
    id: 'ntf_4',
    title: 'Amazon demo experience published',
    meta: 'Experiences · 2d ago',
    unread: false,
    link: '/placement/experiences'
  }
]
