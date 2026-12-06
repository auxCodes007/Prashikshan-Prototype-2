import React from 'react'
import { Check } from 'lucide-react'
import { Card, SectionTitle, Badge, formatDate } from '../common/ui'
import { trackedApplications, pipelineStages, opportunities } from '../../data/sihData'

const ApplicationTracker = ({ applied }) => {
  const newOnes = applied.map((id) => {
    const o = opportunities.find((x) => x.id === id)
    return o && {
      id: `new-${id}`,
      title: o.title,
      company: o.company,
      kind: o.kind,
      stage: 0,
      appliedOn: new Date().toISOString().slice(0, 10),
      note: 'Application sent. The recruiter will review your skill profile.',
    }
  }).filter(Boolean)
  const all = [...newOnes, ...trackedApplications]

  return (
    <div className="space-y-6">
      <SectionTitle
        title="Application tracker"
        subtitle="Internships, apprenticeships and jobs share one pipeline, so you track everything in one place."
      />
      {all.map((a) => (
        <Card key={a.id}>
          <div className="flex flex-wrap justify-between items-start gap-2 mb-5">
            <div>
              <h3 className="font-semibold text-gray-900">{a.title}</h3>
              <p className="text-sm text-gray-600">{a.company} · applied {formatDate(a.appliedOn)}</p>
            </div>
            <Badge color="blue">{a.kind}</Badge>
          </div>
          <div className="flex items-center">
            {pipelineStages.map((stage, i) => {
              const done = i < a.stage
              const current = i === a.stage
              return (
                <React.Fragment key={stage}>
                  <div className="flex flex-col items-center text-center w-20 sm:w-24">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        done ? 'bg-green-500 text-white' : current ? 'bg-primary-600 text-white ring-4 ring-primary-100' : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {done ? <Check size={16} /> : i + 1}
                    </div>
                    <span className={`text-xs mt-2 ${current ? 'font-semibold text-gray-900' : 'text-gray-500'}`}>{stage}</span>
                  </div>
                  {i < pipelineStages.length - 1 && <div className={`flex-1 h-0.5 ${done ? 'bg-green-500' : 'bg-gray-200'}`} />}
                </React.Fragment>
              )
            })}
          </div>
          <p className="text-sm text-gray-600 mt-4 bg-gray-50 rounded-lg p-3">{a.note}</p>
        </Card>
      ))}
    </div>
  )
}

export default ApplicationTracker
