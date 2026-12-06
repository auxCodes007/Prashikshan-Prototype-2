import React, { useState } from 'react'
import {
  LayoutDashboard, Briefcase, Users, BookOpen, Network, ClipboardList, Plus, Check, Calendar, Building2, UserCheck,
} from 'lucide-react'
import DashboardShell from '../components/common/DashboardShell'
import { Card, SectionTitle, Badge, Button, StatCard, ProgressBar, FilterChips, matchColor, formatDate } from '../components/common/ui'
import {
  industryPostings, candidates as seedCandidates, recruitmentStages, industryPrograms, collaborationEvents,
  assessmentQuestions, opportunityKinds, partnerInstitutions, demandTrends,
} from '../data/sihData'
import { useAuth } from '../contexts/AuthContext'

const items = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'postings', label: 'Internships & Jobs', icon: Briefcase },
  { id: 'candidates', label: 'Candidates & Recruitment', icon: Users },
  { id: 'questionnaire', label: 'Skill Questionnaire', icon: ClipboardList },
  { id: 'programs', label: 'Learning Programs', icon: BookOpen },
  { id: 'collaboration', label: 'Academia Collaboration', icon: Network },
]

const stageOrder = ['Applied', 'Skill screening', 'Shortlisted', 'Interview', 'Offer']

const Overview = ({ go }) => {
  const top = recruitmentStages[0].count
  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active postings" value={industryPostings.filter((p) => p.status === 'Active').length} note="Internships, jobs, projects" icon={Briefcase} />
        <StatCard title="Applications" value={top} note="Across all postings" icon={Users} tone="text-blue-600 bg-blue-50" />
        <StatCard title="Offers made" value={recruitmentStages[4].count} icon={Check} tone="text-green-600 bg-green-50" />
        <StatCard title="Partner institutions" value={partnerInstitutions.length} icon={Building2} tone="text-purple-600 bg-purple-50" />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <SectionTitle title="Recruitment funnel" subtitle="From application to offer" />
          <div className="space-y-3">
            {recruitmentStages.map((r) => (
              <div key={r.stage}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-800">{r.stage}</span>
                  <span className="text-gray-500">{r.count}</span>
                </div>
                <ProgressBar value={(r.count / top) * 100} height="h-3" />
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SectionTitle title="Skill demand trends" subtitle="Demand against student supply (index out of 100)" />
          <div className="space-y-3">
            {demandTrends.map((t) => (
              <div key={t.skill} className="flex items-center gap-3 text-sm">
                <span className="w-36 text-gray-800">{t.skill}</span>
                <div className="flex-1 relative">
                  <ProgressBar value={t.demand} color="bg-blue-500" height="h-3" />
                  <div className="absolute top-[-3px] h-[18px] w-0.5 bg-green-600" style={{ left: `${t.supply}%` }} />
                </div>
              </div>
            ))}
            <p className="text-xs text-gray-500">Blue bar: demand. Green line: supply from students.</p>
          </div>
        </Card>
      </div>
      <Card>
        <SectionTitle title="Quick actions" />
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => go('postings')}><Plus size={16} /> Post an opening</Button>
          <Button variant="outline" onClick={() => go('candidates')}>Review shortlist</Button>
          <Button variant="outline" onClick={() => go('programs')}>Publish a program</Button>
          <Button variant="outline" onClick={() => go('collaboration')}>Offer a guest lecture</Button>
        </div>
      </Card>
    </>
  )
}

const Postings = () => {
  const [list, setList] = useState(industryPostings)
  const [filter, setFilter] = useState('All')
  const [form, setForm] = useState({ open: false, title: '', kind: 'Internship', skills: '' })

  const add = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    setList([
      { id: `ip${Date.now()}`, title: form.title.trim(), kind: form.kind, skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean), applicants: 0, status: 'Active' },
      ...list,
    ])
    setForm({ open: false, title: '', kind: 'Internship', skills: '' })
  }

  const shown = list.filter((p) => filter === 'All' || p.kind === filter)
  return (
    <>
      <SectionTitle
        title="Internships, apprenticeships, projects and jobs"
        subtitle="Post openings with the skills you need. Students get recommendations from their skill profile."
        action={<Button onClick={() => setForm({ ...form, open: !form.open })}><Plus size={16} /> New posting</Button>}
      />
      {form.open && (
        <Card>
          <form onSubmit={add} className="grid md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Cloud Engineer Intern" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                {opportunityKinds.filter((k) => k !== 'All').map((k) => <option key={k}>{k}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Required skills</label>
              <input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="React, SQL" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
            </div>
            <div className="md:col-span-4 flex gap-2">
              <Button type="submit">Publish</Button>
              <Button type="button" variant="ghost" onClick={() => setForm({ ...form, open: false })}>Cancel</Button>
            </div>
          </form>
        </Card>
      )}
      <FilterChips options={opportunityKinds} value={filter} onChange={setFilter} />
      <div className="grid lg:grid-cols-2 gap-6">
        {shown.map((p) => (
          <Card key={p.id}>
            <div className="flex justify-between items-start gap-2 mb-2">
              <h3 className="font-semibold text-gray-900">{p.title}</h3>
              <Badge color={p.status === 'Active' ? 'green' : 'gray'}>{p.status}</Badge>
            </div>
            <div className="flex flex-wrap gap-1 mb-3">
              <Badge color="blue">{p.kind}</Badge>
              {p.skills.map((s) => <span key={s} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded-md">{s}</span>)}
            </div>
            <p className="text-sm text-gray-600">{p.applicants} applicants</p>
          </Card>
        ))}
      </div>
    </>
  )
}

const Candidates = () => {
  const [list, setList] = useState(seedCandidates)
  const [eligibleOnly, setEligibleOnly] = useState(false)

  const advance = (id) =>
    setList(list.map((c) => {
      const i = stageOrder.indexOf(c.stage)
      return c.id === id && i < stageOrder.length - 1 ? { ...c, stage: stageOrder[i + 1] } : c
    }))

  const sorted = [...list].filter((c) => !eligibleOnly || c.eligible).sort((a, b) => b.compatibility - a.compatibility)
  return (
    <>
      <SectionTitle
        title="Candidates and recruitment"
        subtitle="Shortlist by skill compatibility and eligibility. Move candidates through the recruitment stages."
        action={
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" checked={eligibleOnly} onChange={(e) => setEligibleOnly(e.target.checked)} /> Eligible only
          </label>
        }
      />
      <Card className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-gray-500 border-b">
              <th className="pb-3">Candidate</th>
              <th className="pb-3">Applied for</th>
              <th className="pb-3">Skill compatibility</th>
              <th className="pb-3">Eligibility</th>
              <th className="pb-3">Stage</th>
              <th className="pb-3" />
            </tr>
          </thead>
          <tbody>
            {sorted.map((c) => (
              <tr key={c.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="py-3">
                  <p className="font-medium text-gray-900">{c.name}</p>
                  <p className="text-xs text-gray-500">{c.college}</p>
                </td>
                <td className="py-3 text-gray-700">{c.role}</td>
                <td className="py-3 w-48">
                  <div className="flex items-center gap-2">
                    <div className="flex-1"><ProgressBar value={c.compatibility} color={c.compatibility >= 85 ? 'bg-green-500' : 'bg-primary-500'} /></div>
                    <Badge color={matchColor(c.compatibility)}>{c.compatibility}%</Badge>
                  </div>
                </td>
                <td className="py-3"><Badge color={c.eligible ? 'green' : 'red'}>{c.eligible ? 'Eligible' : 'Not eligible'}</Badge></td>
                <td className="py-3"><Badge color="blue">{c.stage}</Badge></td>
                <td className="py-3">
                  {c.stage !== 'Offer' && c.eligible && <Button variant="outline" onClick={() => advance(c.id)}>Move forward</Button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  )
}

const Questionnaire = () => {
  const [extra, setExtra] = useState([])
  const [text, setText] = useState('')
  const add = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setExtra([...extra, { id: `x${Date.now()}`, skill: 'Custom', type: 'Technical', sharedBy: 'Your company', text: text.trim() }])
    setText('')
  }
  return (
    <>
      <SectionTitle title="Skill questionnaire" subtitle="Questions shared by industry are used to assess students. The results become their skill profile." />
      <Card>
        <form onSubmit={add} className="flex gap-3">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a question, e.g. I can containerise an app with Docker." className="flex-1 px-3 py-2 border border-gray-300 rounded-lg" />
          <Button type="submit"><Plus size={16} /> Add</Button>
        </form>
      </Card>
      <div className="space-y-3">
        {[...extra, ...assessmentQuestions].map((q) => (
          <Card key={q.id} className="!p-4 flex flex-wrap justify-between items-center gap-2">
            <div>
              <p className="text-sm text-gray-900">{q.text}</p>
              <p className="text-xs text-gray-500 mt-1">Skill: {q.skill} · Shared by {q.sharedBy}</p>
            </div>
            <Badge color={q.type === 'Technical' ? 'blue' : 'purple'}>{q.type}</Badge>
          </Card>
        ))}
      </div>
    </>
  )
}

const Programs = () => {
  const [list, setList] = useState(industryPrograms)
  const publish = (kind) =>
    setList([{ id: `ig${Date.now()}`, title: `New ${kind.toLowerCase()} (draft)`, kind, seats: 50, enrolled: 0, status: 'Open' }, ...list])
  return (
    <>
      <SectionTitle title="Industry learning programs" subtitle="Publish training, certifications, workshops and mentorship so students gain in-demand skills before applying." />
      <div className="flex flex-wrap gap-3">
        {['Training', 'Certification', 'Workshop', 'Mentorship'].map((k) => (
          <Button key={k} variant="outline" onClick={() => publish(k)}><Plus size={16} /> {k}</Button>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        {list.map((p) => (
          <Card key={p.id}>
            <div className="flex justify-between items-start gap-2 mb-2">
              <h3 className="font-semibold text-gray-900">{p.title}</h3>
              <Badge color={p.status === 'Open' ? 'green' : 'gray'}>{p.status}</Badge>
            </div>
            <p className="text-sm text-gray-600 mb-2">{p.kind} · {p.enrolled} of {p.seats} seats filled</p>
            <ProgressBar value={(p.enrolled / p.seats) * 100} />
          </Card>
        ))}
      </div>
    </>
  )
}

const Collaboration = () => {
  const [joined, setJoined] = useState([])
  return (
    <>
      <SectionTitle title="Collaboration with academia" subtitle="Guest lectures, workshops, innovation challenges, live projects and mentorship programs." />
      <div className="grid lg:grid-cols-2 gap-6">
        {collaborationEvents.map((e) => (
          <Card key={e.id}>
            <div className="flex justify-between items-start gap-2 mb-2">
              <h3 className="font-semibold text-gray-900">{e.title}</h3>
              <Badge color="blue">{e.kind}</Badge>
            </div>
            <p className="text-sm text-gray-600 flex items-center gap-1"><Calendar size={14} /> {formatDate(e.date)} · {e.host}</p>
            <p className="text-sm text-gray-500">Audience: {e.audience}</p>
            <div className="mt-4">
              {joined.includes(e.id) ? (
                <Button variant="done"><UserCheck size={16} /> You are a speaker</Button>
              ) : (
                <Button variant="outline" onClick={() => setJoined([...joined, e.id])}>Offer to speak or mentor</Button>
              )}
            </div>
          </Card>
        ))}
      </div>
      <Card>
        <h3 className="font-semibold text-gray-900 mb-3">Partner institutions</h3>
        <div className="divide-y divide-gray-100">
          {partnerInstitutions.map((p) => (
            <div key={p.id} className="py-3 flex justify-between text-sm">
              <span className="font-medium text-gray-900">{p.name}</span>
              <span className="text-gray-500">{p.students} students · {p.placed} placed · agreement {p.agreement.toLowerCase()}</span>
            </div>
          ))}
        </div>
      </Card>
    </>
  )
}

const Industry = () => {
  const [active, setActive] = useState('overview')
  const { user } = useAuth()
  const company = user?.institution || 'TechCorp Solutions'

  const content = {
    overview: <Overview go={setActive} />,
    postings: <Postings />,
    candidates: <Candidates />,
    questionnaire: <Questionnaire />,
    programs: <Programs />,
    collaboration: <Collaboration />,
  }[active]

  return (
    <DashboardShell
      roleLabel="Industry"
      items={items}
      active={active}
      onChange={setActive}
      headerName={company}
      headerSub="Hire by skills, publish programs and collaborate with academia"
    >
      {content}
    </DashboardShell>
  )
}

export default Industry
