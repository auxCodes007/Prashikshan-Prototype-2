import React, { useState } from 'react'
import { Search, MapPin, Clock, Wallet, ShieldCheck, Check } from 'lucide-react'
import { Card, SectionTitle, Badge, Button, FilterChips, matchColor, formatDate } from '../common/ui'
import { opportunities, opportunityKinds } from '../../data/sihData'

const Opportunities = ({ applied, onApply }) => {
  const [kind, setKind] = useState('All')
  const [query, setQuery] = useState('')
  const [sortByMatch, setSortByMatch] = useState(true)

  let list = opportunities.filter((o) => {
    const q = query.toLowerCase()
    const text = `${o.title} ${o.company} ${o.skills.join(' ')}`.toLowerCase()
    return (kind === 'All' || o.kind === kind) && text.includes(q)
  })
  if (sortByMatch) list = [...list].sort((a, b) => b.match - a.match)

  return (
    <div className="space-y-6">
      <SectionTitle
        title="Internships, jobs and projects"
        subtitle="Posted by industry with required skills. Match % comes from your skill profile."
      />
      <Card className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by role, company or skill"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <FilterChips options={opportunityKinds} value={kind} onChange={setKind} />
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" checked={sortByMatch} onChange={(e) => setSortByMatch(e.target.checked)} />
            Best match first
          </label>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {list.map((o) => {
          const isApplied = applied.includes(o.id)
          return (
            <Card key={o.id} className="flex flex-col">
              <div className="flex justify-between items-start gap-3 mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{o.title}</h3>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    {o.company}
                    {o.verified && <ShieldCheck size={14} className="text-green-600" title="Verified employer" />}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge color="blue">{o.kind}</Badge>
                  <Badge color={matchColor(o.match)}>{o.match}% match</Badge>
                </div>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 mb-3">
                <span className="flex items-center gap-1"><MapPin size={14} />{o.location} · {o.mode}</span>
                <span className="flex items-center gap-1"><Clock size={14} />{o.duration}</span>
                <span className="flex items-center gap-1"><Wallet size={14} />{o.pay}</span>
              </div>
              <div className="flex flex-wrap gap-1 mb-4">
                {o.skills.map((s) => (
                  <span key={s} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded-md">{s}</span>
                ))}
              </div>
              <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-500">Apply by {formatDate(o.deadline)}</span>
                {isApplied ? (
                  <Button variant="done"><Check size={16} /> Applied</Button>
                ) : (
                  <Button onClick={() => onApply(o.id)}>Apply now</Button>
                )}
              </div>
            </Card>
          )
        })}
      </div>
      {list.length === 0 && <p className="text-center text-gray-500 py-10">No openings match your search.</p>}
    </div>
  )
}

export default Opportunities
