import React, { useState } from 'react'
import { Building2, Briefcase, GraduationCap, Compass } from 'lucide-react'
import { Card, SectionTitle, Badge, FilterChips, ProgressBar, matchColor } from '../common/ui'
import {
  interestAreas,
  recommendedIndustries,
  recommendedRoles,
  careerGuidance,
  learningPrograms,
} from '../../data/sihData'

const SkillMapping = ({ onNavigate }) => {
  const [area, setArea] = useState('All')
  const industries = recommendedIndustries.filter((i) => area === 'All' || i.area === area)
  const roles = recommendedRoles.filter((r) => area === 'All' || r.area === area)
  const programs = learningPrograms.filter((p) => !p.enrolled).slice(0, 3)

  return (
    <div className="space-y-6">
      <SectionTitle
        title="Skill mapping"
        subtitle="Industries, job roles and programs picked from your skill profile and interests."
      />
      <FilterChips options={interestAreas} value={area} onChange={setArea} />

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-primary-600" /> Recommended industries
          </h3>
          <div className="space-y-4">
            {industries.map((i) => (
              <div key={i.id}>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium text-gray-800">{i.name}</span>
                  <Badge color={matchColor(i.match)}>{i.match}% match</Badge>
                </div>
                <ProgressBar value={i.match} />
                <p className="text-xs text-gray-500 mt-1">
                  Demand: {i.demand} · {i.openings} open roles
                </p>
              </div>
            ))}
            {industries.length === 0 && <p className="text-sm text-gray-500">No industries in this area yet.</p>}
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary-600" /> Skill development programs for you
          </h3>
          <div className="space-y-3">
            {programs.map((p) => (
              <div key={p.id} className="p-3 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{p.title}</p>
                    <p className="text-xs text-gray-500">{p.provider} · {p.duration}</p>
                  </div>
                  <Badge color="blue">{p.kind}</Badge>
                </div>
                <p className="text-xs text-gray-600 mt-2">Closes the gap in: {p.skills.join(', ')}</p>
              </div>
            ))}
          </div>
          <button onClick={() => onNavigate('programs')} className="mt-4 text-sm font-medium text-primary-600 hover:underline">
            See all learning programs
          </button>
        </Card>
      </div>

      <Card>
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-primary-600" /> Job roles that fit you
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {roles.map((r) => (
            <div key={r.id} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex justify-between items-start gap-2 mb-2">
                <p className="font-medium text-gray-900">{r.title}</p>
                <Badge color={matchColor(r.match)}>{r.match}%</Badge>
              </div>
              <div className="flex flex-wrap gap-1 mb-2">
                {r.required.map((s) => (
                  <span key={s} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded-md">{s}</span>
                ))}
              </div>
              {r.gaps.length > 0 ? (
                <p className="text-xs text-orange-600">Gap to close: {r.gaps.join(', ')}</p>
              ) : (
                <p className="text-xs text-green-600">No skill gap. You are ready to apply.</p>
              )}
            </div>
          ))}
        </div>
        <button onClick={() => onNavigate('opportunities')} className="mt-4 text-sm font-medium text-primary-600 hover:underline">
          Find matching openings
        </button>
      </Card>

      <Card>
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Compass className="w-5 h-5 text-primary-600" /> Career guidance
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {careerGuidance.map((g) => (
            <div key={g.id} className="p-4 bg-primary-50 rounded-lg border border-primary-100">
              <p className="font-semibold text-gray-900 text-sm mb-1">{g.title}</p>
              <p className="text-sm text-gray-600">{g.text}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default SkillMapping
