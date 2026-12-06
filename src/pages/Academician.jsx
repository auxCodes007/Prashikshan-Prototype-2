import React, { useState } from 'react'
import { LayoutDashboard, Briefcase, Users, Network, FlaskConical, Check, Calendar, ClipboardCheck } from 'lucide-react'
import DashboardShell from '../components/common/DashboardShell'
import { Card, SectionTitle, Badge, Button, StatCard, FilterChips, ProgressBar, formatDate } from '../components/common/ui'
import {
  academicianOpportunities,
  academicianKinds,
  mentees,
  pendingReviews,
  collaborationEvents,
  researchPartnerships,
} from '../data/sihData'
import { useAuth } from '../contexts/AuthContext'

const items = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'opportunities', label: 'Industry Opportunities', icon: Briefcase },
  { id: 'mentoring', label: 'Student Mentoring', icon: Users },
  { id: 'collaboration', label: 'Collaboration', icon: Network },
  { id: 'research', label: 'Research Projects', icon: FlaskConical },
]

const kindColor = {
  'Faculty internship': 'blue',
  'Industrial training': 'purple',
  FDP: 'yellow',
  Consultancy: 'green',
  'Collaborative research': 'teal',
}

const Overview = ({ go, applied }) => (
  <>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="Open opportunities" value={academicianOpportunities.length} note="Internships, FDPs, consultancy" icon={Briefcase} />
      <StatCard title="My applications" value={applied.length} note="Faculty opportunities" icon={Check} tone="text-green-600 bg-green-50" />
      <StatCard title="Students mentored" value={mentees.length} note="Internship mentoring" icon={Users} tone="text-blue-600 bg-blue-50" />
      <StatCard title="Reviews pending" value={pendingReviews.length} note="Progress reports" icon={ClipboardCheck} tone="text-orange-600 bg-orange-50" />
    </div>
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <SectionTitle title="Closing soon" subtitle="Opportunities for faculty" />
        <div className="space-y-3">
          {academicianOpportunities.slice(0, 3).map((o) => (
            <div key={o.id} className="flex justify-between items-center gap-2 p-3 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 text-sm">{o.title}</p>
                <p className="text-xs text-gray-500">{o.host} · closes {formatDate(o.closes)}</p>
              </div>
              <Badge color={kindColor[o.kind]}>{o.kind}</Badge>
            </div>
          ))}
        </div>
        <button onClick={() => go('opportunities')} className="mt-4 text-sm font-medium text-primary-600 hover:underline">See all opportunities</button>
      </Card>
      <Card>
        <SectionTitle title="Upcoming industry sessions" subtitle="Guest lectures, workshops and challenges" />
        <div className="space-y-3">
          {collaborationEvents.slice(0, 3).map((e) => (
            <div key={e.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
              <Calendar className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium text-gray-900 text-sm">{e.title}</p>
                <p className="text-xs text-gray-500">{e.kind} · {e.host} · {formatDate(e.date)}</p>
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => go('collaboration')} className="mt-4 text-sm font-medium text-primary-600 hover:underline">Open collaboration</button>
      </Card>
    </div>
  </>
)

const Opportunities = ({ applied, setApplied }) => {
  const [kind, setKind] = useState('All')
  const list = academicianOpportunities.filter((o) => kind === 'All' || o.kind === kind)
  return (
    <>
      <SectionTitle title="Industry opportunities for academicians" subtitle="Faculty internships, industrial training, FDPs, consultancy and collaborative research." />
      <FilterChips options={academicianKinds} value={kind} onChange={setKind} />
      <div className="grid lg:grid-cols-2 gap-6">
        {list.map((o) => {
          const isApplied = applied.includes(o.id) || o.applied
          return (
            <Card key={o.id} className="flex flex-col">
              <div className="flex justify-between items-start gap-2 mb-2">
                <h3 className="font-semibold text-gray-900">{o.title}</h3>
                <Badge color={kindColor[o.kind]}>{o.kind}</Badge>
              </div>
              <p className="text-sm text-gray-600">Hosted by {o.host}</p>
              <p className="text-sm text-gray-500 mb-4">{o.mode}</p>
              <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                <span className="text-sm text-gray-500">Apply by {formatDate(o.closes)}</span>
                {isApplied ? (
                  <Button variant="done"><Check size={16} /> Applied</Button>
                ) : (
                  <Button onClick={() => setApplied([...applied, o.id])}>Apply</Button>
                )}
              </div>
            </Card>
          )
        })}
      </div>
    </>
  )
}

const Mentoring = () => {
  const [reviewed, setReviewed] = useState([])
  return (
    <>
      <SectionTitle title="Student mentoring" subtitle="Track internship progress, give mentor feedback and approve completion records." />
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4">My mentees</h3>
        <div className="space-y-4">
          {mentees.map((m) => (
            <div key={m.id}>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-1">
                <div>
                  <span className="font-medium text-gray-900">{m.name}</span>
                  <span className="text-sm text-gray-500"> · {m.internship}</span>
                </div>
                <div className="flex items-center gap-2">
                  {m.pending > 0 && <Badge color="yellow">{m.pending} reports pending</Badge>}
                  <Badge color={m.status === 'On track' ? 'green' : 'red'}>{m.status}</Badge>
                </div>
              </div>
              <ProgressBar value={m.progress} color={m.status === 'On track' ? 'bg-green-500' : 'bg-orange-400'} />
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4">Progress reports to review</h3>
        <div className="space-y-3">
          {pendingReviews.map((r) => (
            <div key={r.id} className="flex flex-wrap justify-between items-center gap-2 p-3 border border-gray-200 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900">{r.item}</p>
                <p className="text-xs text-gray-500">{r.student} · submitted {formatDate(r.submitted)}</p>
              </div>
              {reviewed.includes(r.id) ? (
                <Badge color="green">Feedback sent</Badge>
              ) : (
                <Button onClick={() => setReviewed([...reviewed, r.id])}>Approve with feedback</Button>
              )}
            </div>
          ))}
        </div>
      </Card>
    </>
  )
}

const Collaboration = () => (
  <>
    <SectionTitle title="Industry–academia collaboration" subtitle="Mentorship programs, workshops, guest lectures, innovation challenges and live industry projects." />
    <div className="grid lg:grid-cols-2 gap-6">
      {collaborationEvents.map((e) => (
        <Card key={e.id}>
          <div className="flex justify-between items-start gap-2 mb-2">
            <h3 className="font-semibold text-gray-900">{e.title}</h3>
            <Badge color="blue">{e.kind}</Badge>
          </div>
          <p className="text-sm text-gray-600">{e.host} · {formatDate(e.date)}</p>
          <p className="text-sm text-gray-500">For: {e.audience}</p>
          <div className="mt-4 flex items-center justify-between">
            <Badge color={e.status === 'Confirmed' ? 'green' : e.status === 'Proposed' ? 'gray' : 'yellow'}>{e.status}</Badge>
            <Button variant="outline">Register my class</Button>
          </div>
        </Card>
      ))}
    </div>
  </>
)

const Research = () => (
  <>
    <SectionTitle title="Collaborative research" subtitle="Joint projects with industry partners." action={<Button>Propose a project</Button>} />
    <div className="grid lg:grid-cols-2 gap-6">
      {researchPartnerships.map((r) => (
        <Card key={r.id}>
          <div className="flex justify-between items-start gap-2 mb-2">
            <h3 className="font-semibold text-gray-900">{r.title}</h3>
            <Badge color={r.stage === 'Active' ? 'green' : 'yellow'}>{r.stage}</Badge>
          </div>
          <p className="text-sm text-gray-600">Partner: {r.partner}</p>
          <p className="text-sm text-gray-500">{r.members} team members</p>
        </Card>
      ))}
    </div>
  </>
)

const Academician = () => {
  const [active, setActive] = useState('overview')
  const [applied, setApplied] = useState([])
  const { user } = useAuth()
  const name = user?.email ? `Prof. ${user.email.split('@')[0]}` : 'Dr. Meera Iyer'

  const content = {
    overview: <Overview go={setActive} applied={applied} />,
    opportunities: <Opportunities applied={applied} setApplied={setApplied} />,
    mentoring: <Mentoring />,
    collaboration: <Collaboration />,
    research: <Research />,
  }[active]

  return (
    <DashboardShell
      roleLabel="Academician"
      items={items}
      active={active}
      onChange={setActive}
      headerName={name}
      headerSub={user?.institution ? `Academician at ${user.institution}` : 'Academician'}
    >
      {content}
    </DashboardShell>
  )
}

export default Academician
