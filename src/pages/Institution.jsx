import React, { useState } from 'react'
import { LayoutDashboard, Gauge, Briefcase, TrendingUp, FileText, Users, ClipboardCheck, GraduationCap, Network, Download, Lightbulb } from 'lucide-react'
import DashboardShell from '../components/common/DashboardShell'
import { Card, SectionTitle, Badge, Button, StatCard, ProgressBar } from '../components/common/ui'
import {
  institutionStats as s,
  departmentSkillData,
  skillGapSummary,
  placementOutcomes,
  topRecruiters,
  demandTrends,
  policyInsights,
  reportsCatalog,
  partnerInstitutions,
} from '../data/sihData'
import { useAuth } from '../contexts/AuthContext'

const items = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'skills', label: 'Skill Development', icon: Gauge },
  { id: 'internships', label: 'Internship Participation', icon: Briefcase },
  { id: 'placements', label: 'Placement Progress', icon: GraduationCap },
  { id: 'trends', label: 'Skill Demand Trends', icon: TrendingUp },
  { id: 'reports', label: 'Reports', icon: FileText },
]

const BarRow = ({ label, value, color = 'bg-primary-500', suffix = '%' }) => (
  <div>
    <div className="flex justify-between text-sm mb-1">
      <span className="font-medium text-gray-800">{label}</span>
      <span className="text-gray-500">{value}{suffix}</span>
    </div>
    <ProgressBar value={value} color={color} height="h-3" />
  </div>
)

const Overview = () => {
  const max = Math.max(...placementOutcomes.map((p) => p.placed))
  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard title="Students" value={s.students.toLocaleString('en-IN')} icon={Users} />
        <StatCard title="Skill assessed" value={s.assessed.toLocaleString('en-IN')} note={`${Math.round((s.assessed / s.students) * 100)}% of students`} icon={ClipboardCheck} tone="text-blue-600 bg-blue-50" />
        <StatCard title="Internship participation" value={`${s.internshipParticipation}%`} icon={Briefcase} tone="text-purple-600 bg-purple-50" />
        <StatCard title="Placement readiness" value={`${s.placementReadiness}%`} icon={Gauge} tone="text-orange-600 bg-orange-50" />
        <StatCard title="Students placed" value={s.placed} icon={GraduationCap} tone="text-green-600 bg-green-50" />
        <StatCard title="Industry partners" value={s.industryPartners} icon={Network} tone="text-teal-600 bg-teal-50" />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <SectionTitle title="Offers by month" subtitle="Placement outcomes in 2026" />
          <div className="flex items-end gap-3 h-44">
            {placementOutcomes.map((p) => (
              <div key={p.month} className="flex-1 flex flex-col items-center justify-end h-full">
                <span className="text-xs text-gray-600 mb-1">{p.placed}</span>
                <div className="w-full bg-primary-500 rounded-t-md" style={{ height: `${(p.placed / max) * 100}%` }} />
                <span className="text-xs text-gray-500 mt-2">{p.month}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SectionTitle title="Insights for decision makers" subtitle="Data-driven pointers for institutions and policymakers" />
          <div className="space-y-3">
            {policyInsights.map((p) => (
              <div key={p.id} className="flex gap-3">
                <Lightbulb className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{p.title}</p>
                  <p className="text-sm text-gray-600">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  )
}

const Skills = () => (
  <>
    <SectionTitle title="Skill development by department" subtitle="Average readiness from skill assessments." />
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4">Placement readiness</h3>
        <div className="space-y-4">
          {departmentSkillData.map((d) => (
            <BarRow key={d.dept} label={d.dept} value={d.readiness} color={d.readiness >= 70 ? 'bg-green-500' : 'bg-orange-400'} />
          ))}
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4">Biggest skill gaps (share of students below industry level)</h3>
        <div className="space-y-4">
          {skillGapSummary.map((g) => (
            <BarRow key={g.skill} label={g.skill} value={g.gap} color="bg-red-400" />
          ))}
        </div>
      </Card>
    </div>
  </>
)

const Internships = () => (
  <>
    <SectionTitle title="Internship participation" subtitle="Share of students who completed or are doing an internship." />
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4">By department</h3>
        <div className="space-y-4">
          {departmentSkillData.map((d) => (
            <BarRow key={d.dept} label={d.dept} value={d.internships} color="bg-purple-500" />
          ))}
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4">Industry partner agreements</h3>
        <div className="space-y-3">
          {partnerInstitutions.map((p) => (
            <div key={p.id} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg text-sm">
              <div>
                <p className="font-medium text-gray-900">{p.name}</p>
                <p className="text-gray-500">{p.students} students linked</p>
              </div>
              <Badge color={p.agreement === 'Active' ? 'green' : 'yellow'}>{p.agreement}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  </>
)

const Placements = () => (
  <>
    <SectionTitle title="Placement progress" subtitle="Recruitment outcomes and top recruiters." />
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4">Placed by department</h3>
        <div className="space-y-4">
          {departmentSkillData.map((d) => (
            <BarRow key={d.dept} label={d.dept} value={d.placed} color="bg-green-500" />
          ))}
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4">Top recruiters</h3>
        <div className="divide-y divide-gray-100">
          {topRecruiters.map((r) => (
            <div key={r.id} className="py-3 flex justify-between items-center text-sm">
              <span className="font-medium text-gray-900">{r.name}</span>
              <span className="text-gray-500">{r.offers} offers · {r.openRoles} open roles</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  </>
)

const Trends = () => (
  <>
    <SectionTitle title="Skill demand trends" subtitle="Demand from industry against supply from students (index out of 100)." />
    <Card>
      <div className="space-y-6">
        {demandTrends.map((t) => (
          <div key={t.skill}>
            <p className="text-sm font-medium text-gray-800 mb-2">{t.skill}</p>
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="w-16 text-xs text-gray-500">Demand</span>
                <div className="flex-1"><ProgressBar value={t.demand} color="bg-blue-500" height="h-3" /></div>
                <span className="w-8 text-xs text-gray-600">{t.demand}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-16 text-xs text-gray-500">Supply</span>
                <div className="flex-1"><ProgressBar value={t.supply} color="bg-green-500" height="h-3" /></div>
                <span className="w-8 text-xs text-gray-600">{t.supply}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  </>
)

const Reports = () => (
  <>
    <SectionTitle title="Reports" subtitle="Download dashboards as reports for committees and policymakers." />
    <div className="grid lg:grid-cols-2 gap-6">
      {reportsCatalog.map((r) => (
        <Card key={r.id} className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-semibold text-gray-900 flex items-center gap-2"><FileText className="w-5 h-5 text-primary-600" />{r.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{r.period}</p>
            <p className="text-sm text-gray-700 mt-2">{r.summary}</p>
          </div>
          <Button variant="outline"><Download size={16} /> Download</Button>
        </Card>
      ))}
    </div>
  </>
)

const Institution = () => {
  const [active, setActive] = useState('overview')
  const { user } = useAuth()
  const name = user?.institution || 'Mumbai University'

  const content = {
    overview: <Overview />,
    skills: <Skills />,
    internships: <Internships />,
    placements: <Placements />,
    trends: <Trends />,
    reports: <Reports />,
  }[active]

  return (
    <DashboardShell
      roleLabel="Institution"
      items={items}
      active={active}
      onChange={setActive}
      headerName={name}
      headerSub="Skill development, internships and placement analytics"
    >
      {content}
    </DashboardShell>
  )
}

export default Institution
