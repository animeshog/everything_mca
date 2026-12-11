import { useMemo } from 'react'
import Topbar from '../components/layout/Topbar'
import { PageContainer } from '../components/layout/AppLayout'
import {
  WelcomeBanner, HeroCards, RecentNotes, ViewedSubjects, UpcomingPlacements, AnnouncementFeed
} from '../components/dashboard/DashboardBlocks'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'

export default function Dashboard() {
  const { user } = useAuth()
  const { subjects, companies, experiences, announcements } = useData()

  const stats = useMemo(() => {
    const units = subjects.reduce((n, s) => n + s.units.length, 0)
    const topics = subjects.reduce((n, s) => n + s.topicCount, 0)
    return {
      subjects: subjects.length,
      units,
      topics,
      companies: companies.length,
      openRoles: companies.reduce((n, c) => n + (c.roles?.length || 0), 0),
      experiences: experiences.length,
      visitingCompanies: companies.filter((c) => c.lastVisited >= 2025).length,
      pdfs: topics,
      videos: topics,
      notesThisWeek: 12
    }
  }, [subjects, companies, experiences])

  const viewed = useMemo(() => {
    // In a real backend this comes from per-user view history.
    return ['dbms', 'dsa', 'web'].filter((id) => subjects.some((s) => s.id === id))
  }, [subjects])

  return (
    <>
      <Topbar
        title={`Welcome back, ${user?.name?.split(' ')[0] || 'student'}`}
        subtitle="Your MCA workspace at a glance"
      />
      <PageContainer>
        <div className="space-y-4">
          <WelcomeBanner user={user} stats={stats} />
          <HeroCards stats={stats} />

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <RecentNotes subjects={subjects} />
              <div className="grid gap-4 sm:grid-cols-2">
                <ViewedSubjects subjects={subjects} viewed={viewed} />
                <UpcomingPlacements companies={companies} />
              </div>
            </div>
            <div className="space-y-4">
              <AnnouncementFeed announcements={announcements} />
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  )
}
