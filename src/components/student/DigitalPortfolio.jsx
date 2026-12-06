import React from 'react'
import { BadgeCheck, Award, FolderGit2, Briefcase, Trophy, FileText, Lock, Upload, Download } from 'lucide-react'
import { Card, SectionTitle, Badge, Button, formatDate } from '../common/ui'
import { portfolio as p, documents } from '../../data/sihData'

const DigitalPortfolio = ({ name = 'Priya Sharma' }) => (
  <div className="space-y-6">
    <SectionTitle
      title="Digital portfolio"
      subtitle="Verified skills, certifications, projects, internships and achievements in one shareable profile."
      action={<Button variant="outline"><Download size={16} /> Share portfolio</Button>}
    />

    <Card className="bg-gradient-to-r from-primary-50 to-blue-50 border-primary-200">
      <h3 className="text-xl font-bold text-gray-900">{name}</h3>
      <p className="text-gray-600">{p.headline}</p>
    </Card>

    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <BadgeCheck className="w-5 h-5 text-green-600" /> Verified skills
        </h3>
        <div className="space-y-3">
          {p.verifiedSkills.map((s) => (
            <div key={s.id} className="flex justify-between items-center text-sm">
              <span className="font-medium text-gray-800">{s.name} <span className="text-gray-500 font-normal">· {s.level}</span></span>
              <Badge color="green">Verified by {s.by}</Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-purple-600" /> Certifications
        </h3>
        <div className="space-y-3">
          {p.certifications.map((c) => (
            <div key={c.id} className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-800">{c.title}</p>
              <p className="text-xs text-gray-500">{c.issuer} · {formatDate(c.date)} {c.verified && '· Verified'}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <FolderGit2 className="w-5 h-5 text-blue-600" /> Projects
        </h3>
        <div className="space-y-3">
          {p.projects.map((pr) => (
            <div key={pr.id}>
              <p className="text-sm font-medium text-gray-800">{pr.title}</p>
              <p className="text-sm text-gray-600">{pr.text}</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {pr.tags.map((t) => <span key={t} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded-md">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-primary-600" /> Internships
        </h3>
        <div className="space-y-3">
          {p.internships.map((i) => (
            <div key={i.id} className="flex justify-between items-start gap-2 text-sm">
              <div>
                <p className="font-medium text-gray-800">{i.title}</p>
                <p className="text-gray-500">{i.company} · {i.period}</p>
              </div>
              {i.verified && <Badge color="green">Verified</Badge>}
            </div>
          ))}
        </div>
        <h3 className="font-semibold text-gray-900 mt-6 mb-3 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" /> Achievements
        </h3>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
          {p.achievements.map((a) => <li key={a.id}>{a.text}</li>)}
        </ul>
      </Card>
    </div>

    <Card>
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <Lock className="w-5 h-5 text-gray-600" /> Secure documents
        </h3>
        <Button><Upload size={16} /> Upload document</Button>
      </div>
      <div className="divide-y divide-gray-100">
        {documents.map((d) => (
          <div key={d.id} className="py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-800">{d.name}</p>
                <p className="text-xs text-gray-500">{d.kind} · {d.size} · Updated {formatDate(d.updated)}</p>
              </div>
            </div>
            <Badge color="teal">Encrypted</Badge>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-3">Recruiters see a document only after you approve access.</p>
    </Card>
  </div>
)

export default DigitalPortfolio
