import React from 'react'
import { CheckCircle, Circle, MessageSquare, Download } from 'lucide-react'
import { Card, SectionTitle, Badge, Button, ProgressBar, formatDate } from '../common/ui'
import { internshipProgress as p } from '../../data/sihData'

const statusColor = { Approved: 'green', Submitted: 'blue', Pending: 'yellow' }

const InternshipProgress = () => (
  <div className="space-y-6">
    <SectionTitle
      title="Internship progress"
      subtitle="Milestones, mentor feedback and your completion record."
      action={<Button variant="outline"><Download size={16} /> Completion record</Button>}
    />

    <Card>
      <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{p.title}</h3>
          <p className="text-sm text-gray-600">
            {p.company} · Mentor: {p.mentor} · {formatDate(p.start)} to {formatDate(p.end)}
          </p>
        </div>
        <Badge color="green">In progress</Badge>
      </div>
      <div className="flex justify-between text-sm text-gray-600 mb-1">
        <span>Completion</span>
        <span>{p.completion}%</span>
      </div>
      <ProgressBar value={p.completion} height="h-3" />
    </Card>

    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4">Milestones</h3>
        <ul className="space-y-3">
          {p.milestones.map((m) => (
            <li key={m.id} className="flex items-center gap-3 text-sm">
              {m.done ? <CheckCircle className="w-5 h-5 text-green-500" /> : <Circle className="w-5 h-5 text-gray-300" />}
              <span className={m.done ? 'text-gray-800' : 'text-gray-500'}>{m.label}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary-600" /> Mentor feedback
        </h3>
        <div className="space-y-4">
          {p.feedback.map((f) => (
            <div key={f.id} className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-800">{f.text}</p>
              <p className="text-xs text-gray-500 mt-2">{f.by} · {formatDate(f.date)}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>

    <Card>
      <h3 className="font-semibold text-gray-900 mb-4">Weekly progress reports</h3>
      <div className="space-y-3">
        {p.weeklyLog.map((w) => (
          <div key={w.id} className="flex flex-wrap items-center justify-between gap-3 p-3 border border-gray-200 rounded-lg">
            <div className="min-w-0">
              <p className="font-medium text-gray-900 text-sm">{w.week} {w.hours > 0 && <span className="text-gray-500 font-normal">· {w.hours} hours</span>}</p>
              <p className="text-sm text-gray-600">{w.summary || 'Not written yet.'}</p>
              {w.skills.length > 0 && <p className="text-xs text-gray-500 mt-1">Skills practised: {w.skills.join(', ')}</p>}
            </div>
            <div className="flex items-center gap-2">
              <Badge color={statusColor[w.status]}>{w.status}</Badge>
              {w.status === 'Pending' && <Button>Write report</Button>}
            </div>
          </div>
        ))}
      </div>
    </Card>
  </div>
)

export default InternshipProgress
