import React from 'react'
import { Target, Briefcase, GraduationCap, Bell, MapPin, Calendar } from 'lucide-react'
import { Card, SectionTitle, Badge, StatCard, ProgressBar, matchColor } from '../common/ui'
import { studentDashboardData } from '../../data/mockData'
import { requiredLevels, opportunities, trackedApplications } from '../../data/sihData'
import ActivityFeed from './ActivityFeed'
import NotificationsWidget from './NotificationsWidget'

const StudentHome = ({ applied, profile, onNavigate }) => {
  const p = studentDashboardData.studentProfile
  const scores = profile.scores
  const gaps = Object.entries(scores)
    .map(([skill, score]) => ({ skill, gap: requiredLevels[skill] - score, score }))
    .filter((r) => r.gap > 0)
    .sort((a, b) => b.gap - a.gap)
    .slice(0, 3)
  const readiness = Math.round(
    (Object.entries(scores).reduce((s, [k, v]) => s + Math.min(v, requiredLevels[k]) / requiredLevels[k], 0) / Object.keys(scores).length) * 100
  )
  const topMatches = [...opportunities].sort((a, b) => b.match - a.match).slice(0, 3)

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-xl p-6 border border-primary-200">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl font-bold">{p.name.charAt(0)}</span>
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-gray-900">{p.name}</h2>
              <div className="flex flex-wrap gap-x-4 text-sm text-gray-600">
                <span className="flex items-center gap-1"><MapPin size={13} />{p.institution}</span>
                <span className="flex items-center gap-1"><Calendar size={13} />{p.year} · {p.branch}</span>
              </div>
              <Badge color="teal">ID: {p.studentId}</Badge>
            </div>
          </div>
          <div className="w-full lg:w-72">
            <div className="flex justify-between text-sm font-medium text-gray-700 mb-2">
              <span>Industry readiness</span>
              <span>{readiness}%</span>
            </div>
            <ProgressBar value={readiness} height="h-3" />
            <p className="text-xs text-gray-500 mt-1">Based on your skill assessment</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-5">
          {p.skillsLearned.map((s) => (
            <span key={s} className="px-3 py-1 rounded-full text-sm font-medium bg-white text-primary-700 border border-primary-300">{s}</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Skill gaps to close" value={gaps.length} note="From your latest assessment" icon={Target} tone="text-orange-600 bg-orange-50" />
        <StatCard title="Matching openings" value={opportunities.filter((o) => o.match >= 80).length} note="80% match or higher" icon={Briefcase} tone="text-blue-600 bg-blue-50" />
        <StatCard title="Active applications" value={trackedApplications.length + applied.length} note="Internships and placements" icon={GraduationCap} tone="text-green-600 bg-green-50" />
        <StatCard title="Urgent notifications" value={studentDashboardData.notifications.filter((n) => n.priority === 'high' && n.unread).length} note="Action required" icon={Bell} tone="text-red-600 bg-red-50" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          <Card>
            <SectionTitle title="Your top skill gaps" subtitle="Close these to match more roles." />
            <div className="space-y-4">
              {gaps.map((g) => (
                <div key={g.skill}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-800">{g.skill}</span>
                    <span className="text-gray-500">{g.score} / {requiredLevels[g.skill]}</span>
                  </div>
                  <ProgressBar value={g.score} color="bg-orange-400" />
                </div>
              ))}
            </div>
            <div className="flex gap-4 mt-5 text-sm font-medium">
              <button onClick={() => onNavigate('assessment')} className="text-primary-600 hover:underline">View full skill profile</button>
              <button onClick={() => onNavigate('programs')} className="text-primary-600 hover:underline">Find learning programs</button>
            </div>
          </Card>

          <Card>
            <SectionTitle title="Best matches for you" subtitle="Ranked by skill compatibility." />
            <div className="space-y-3">
              {topMatches.map((o) => (
                <div key={o.id} className="flex flex-wrap items-center justify-between gap-2 p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{o.title}</p>
                    <p className="text-sm text-gray-500">{o.company} · {o.kind}</p>
                  </div>
                  <Badge color={matchColor(o.match)}>{o.match}% match</Badge>
                </div>
              ))}
            </div>
            <button onClick={() => onNavigate('opportunities')} className="mt-4 text-sm font-medium text-primary-600 hover:underline">
              Browse all openings
            </button>
          </Card>
        </div>
        <div className="space-y-8">
          <ActivityFeed />
          <NotificationsWidget />
        </div>
      </div>
    </div>
  )
}

export default StudentHome
