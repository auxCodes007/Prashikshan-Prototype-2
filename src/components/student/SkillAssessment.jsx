import React, { useState } from 'react'
import { ClipboardCheck, RotateCcw, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react'
import { Card, SectionTitle, Badge, Button, ProgressBar, formatDate } from '../common/ui'
import { assessmentQuestions, aptitudeQuestions, savedSkillProfile, requiredLevels } from '../../data/sihData'

export const SkillProfileView = ({ profile }) => {
  const rows = Object.entries(profile.scores).map(([skill, score]) => ({
    skill,
    score,
    required: requiredLevels[skill],
    gap: Math.max(0, requiredLevels[skill] - score),
  }))
  const strengths = rows.filter((r) => r.gap === 0)
  const gaps = rows.filter((r) => r.gap > 0).sort((a, b) => b.gap - a.gap)
  const overall = Math.round(rows.reduce((s, r) => s + Math.min(r.score, r.required) / r.required, 0) / rows.length * 100)

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        <Card className="text-center">
          <p className="text-sm text-gray-500">Industry readiness</p>
          <p className="text-4xl font-bold text-primary-600 mt-1">{overall}%</p>
          <p className="text-xs text-gray-500 mt-1">Against skills shared by industry</p>
        </Card>
        <Card className="text-center">
          <p className="text-sm text-gray-500">Strengths</p>
          <p className="text-4xl font-bold text-green-600 mt-1">{strengths.length}</p>
          <p className="text-xs text-gray-500 mt-1">Skills at or above industry level</p>
        </Card>
        <Card className="text-center">
          <p className="text-sm text-gray-500">Skill gaps</p>
          <p className="text-4xl font-bold text-orange-500 mt-1">{gaps.length}</p>
          <p className="text-xs text-gray-500 mt-1">Aptitude test: {profile.aptitudeScore}/{profile.aptitudeTotal}</p>
        </Card>
      </div>

      <Card>
        <SectionTitle title="Your skill profile" subtitle="The thin line on each bar is the level industry expects." />
        <div className="space-y-4">
          {rows.map((r) => (
            <div key={r.skill}>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-800">{r.skill}</span>
                <span className="text-gray-500">
                  {r.score} / {r.required} required
                </span>
              </div>
              <div className="relative">
                <ProgressBar value={r.score} color={r.gap === 0 ? 'bg-green-500' : 'bg-orange-400'} height="h-3" />
                <div className="absolute top-[-3px] h-[18px] w-0.5 bg-gray-700" style={{ left: `${r.required}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" /> Strengths
          </h3>
          <div className="flex flex-wrap gap-2">
            {strengths.map((s) => (
              <Badge key={s.skill} color="green">{s.skill} · {s.score}</Badge>
            ))}
            {strengths.length === 0 && <p className="text-sm text-gray-500">No skill is at industry level yet.</p>}
          </div>
        </Card>
        <Card>
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" /> Gaps to close
          </h3>
          <ul className="space-y-2">
            {gaps.map((g) => (
              <li key={g.skill} className="flex justify-between text-sm">
                <span className="text-gray-800">{g.skill}</span>
                <Badge color="yellow">{g.gap} points short</Badge>
              </li>
            ))}
            {gaps.length === 0 && <p className="text-sm text-gray-500">Great work. No gaps found.</p>}
          </ul>
        </Card>
      </div>
    </div>
  )
}

const SkillAssessment = ({ profile, onProfileChange }) => {
  const [mode, setMode] = useState('result') // result | questionnaire | aptitude
  const [ratings, setRatings] = useState({})
  const [choices, setChoices] = useState({})

  const allRated = assessmentQuestions.every((q) => ratings[q.id])
  const allAnswered = aptitudeQuestions.every((q) => choices[q.id] !== undefined)

  const start = () => {
    setRatings({})
    setChoices({})
    setMode('questionnaire')
  }

  const finish = () => {
    const correct = aptitudeQuestions.filter((q) => choices[q.id] === q.answer).length
    const boost = (correct / aptitudeQuestions.length - 0.6) * 10 // small adjustment from the aptitude test
    const scores = {}
    assessmentQuestions.forEach((q) => {
      const base = ratings[q.id] * 20
      scores[q.skill] = Math.round(Math.max(0, Math.min(100, base + (q.skill === 'Critical Thinking' ? boost * 2 : boost))))
    })
    onProfileChange({ takenOn: new Date().toISOString().slice(0, 10), aptitudeScore: correct, aptitudeTotal: aptitudeQuestions.length, scores })
    setMode('result')
  }

  if (mode === 'questionnaire') {
    return (
      <div className="space-y-6">
        <SectionTitle
          title="Step 1 of 2 · Skills questionnaire"
          subtitle="Questions are shared by industry. Rate yourself honestly from 1 (beginner) to 5 (expert)."
        />
        {assessmentQuestions.map((q, i) => (
          <Card key={q.id}>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge color={q.type === 'Technical' ? 'blue' : 'purple'}>{q.type}</Badge>
              <span className="text-xs text-gray-500">Shared by {q.sharedBy}</span>
            </div>
            <p className="font-medium text-gray-900 mb-3">
              {i + 1}. {q.text}
            </p>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setRatings((r) => ({ ...r, [q.id]: n }))}
                  className={`w-11 h-11 rounded-lg border text-sm font-semibold transition-colors ${
                    ratings[q.id] === n
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-primary-50'
                  }`}
                  aria-label={`Rate ${n}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </Card>
        ))}
        <div className="flex justify-between">
          <Button variant="ghost" onClick={() => setMode('result')}>Cancel</Button>
          <Button disabled={!allRated} className={!allRated ? 'opacity-50 cursor-not-allowed' : ''} onClick={() => setMode('aptitude')}>
            Next: aptitude test <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    )
  }

  if (mode === 'aptitude') {
    return (
      <div className="space-y-6">
        <SectionTitle title="Step 2 of 2 · Aptitude test" subtitle="Five quick questions on numbers and reasoning." />
        {aptitudeQuestions.map((q, i) => (
          <Card key={q.id}>
            <p className="font-medium text-gray-900 mb-3">
              {i + 1}. {q.text}
            </p>
            <div className="grid sm:grid-cols-2 gap-2">
              {q.options.map((opt, idx) => (
                <button
                  key={opt}
                  onClick={() => setChoices((c) => ({ ...c, [q.id]: idx }))}
                  className={`text-left px-4 py-2.5 rounded-lg border text-sm transition-colors ${
                    choices[q.id] === idx
                      ? 'bg-primary-50 border-primary-500 text-primary-800 font-medium'
                      : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </Card>
        ))}
        <div className="flex justify-between">
          <Button variant="ghost" onClick={() => setMode('questionnaire')}>Back</Button>
          <Button disabled={!allAnswered} className={!allAnswered ? 'opacity-50 cursor-not-allowed' : ''} onClick={finish}>
            Generate my skill profile
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <SectionTitle
        title="Skill assessment and profile"
        subtitle={`Last taken on ${formatDate(profile.takenOn)}. The profile compares you with skills shared by industry.`}
        action={
          <Button onClick={start}>
            {profile === savedSkillProfile ? <ClipboardCheck size={16} /> : <RotateCcw size={16} />}
            {profile === savedSkillProfile ? 'Retake assessment' : 'Retake again'}
          </Button>
        }
      />
      <SkillProfileView profile={profile} />
    </div>
  )
}

export default SkillAssessment
