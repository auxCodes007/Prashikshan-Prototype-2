import React, { useState } from 'react'
import { Clock, Users, Plug } from 'lucide-react'
import { Card, SectionTitle, Badge, Button, FilterChips, ProgressBar, formatDate } from '../common/ui'
import { learningPrograms, programKinds, integrationPartners } from '../../data/sihData'

const kindColor = { Training: 'blue', Certification: 'purple', Workshop: 'yellow', Mentorship: 'green' }

const LearningPrograms = () => {
  const [kind, setKind] = useState('All')
  const [enrolled, setEnrolled] = useState(learningPrograms.filter((p) => p.enrolled).map((p) => p.id))
  const list = learningPrograms.filter((p) => kind === 'All' || p.kind === kind)

  return (
    <div className="space-y-6">
      <SectionTitle
        title="Industry learning programs"
        subtitle="Training, certifications, workshops and mentorship published by companies, so you can gain in-demand skills before you apply."
      />
      <FilterChips options={programKinds} value={kind} onChange={setKind} />

      <div className="grid lg:grid-cols-2 gap-6">
        {list.map((p) => {
          const isIn = enrolled.includes(p.id)
          return (
            <Card key={p.id} className="flex flex-col">
              <div className="flex justify-between items-start gap-2 mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900">{p.title}</h3>
                  <p className="text-sm text-gray-600">by {p.provider}</p>
                </div>
                <Badge color={kindColor[p.kind]}>{p.kind}</Badge>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 mb-3">
                <span className="flex items-center gap-1"><Clock size={14} />{p.duration} · {p.mode}</span>
                <span className="flex items-center gap-1"><Users size={14} />{p.seats} seats</span>
              </div>
              <p className="text-xs text-gray-500 mb-3">Builds: {p.skills.join(', ')} · Level: {p.level}</p>
              {isIn && p.progress > 0 && (
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Your progress</span>
                    <span>{p.progress}%</span>
                  </div>
                  <ProgressBar value={p.progress} color="bg-green-500" />
                </div>
              )}
              <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                <span className="text-xs text-gray-500">Enrol by {formatDate(p.closes)}</span>
                {isIn ? (
                  <Button variant="done">Enrolled</Button>
                ) : (
                  <Button onClick={() => setEnrolled([...enrolled, p.id])}>Enrol</Button>
                )}
              </div>
            </Card>
          )
        })}
      </div>

      <Card>
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Plug className="w-5 h-5 text-primary-600" /> Connected systems
        </h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {integrationPartners.map((i) => (
            <div key={i.id} className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-800">{i.name}</p>
              <p className="text-xs text-gray-500 mt-1">{i.note}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default LearningPrograms
