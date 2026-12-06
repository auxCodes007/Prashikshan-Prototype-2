import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { BRAND } from '../config/brand'

const guides = [
  {
    role: 'Student',
    steps: [
      'Log in and open Skill Assessment. Answer the industry questionnaire and the short aptitude test.',
      'Read your skill profile. Strengths and gaps are shown against the level industry expects.',
      'Open Skill Mapping for recommended industries, job roles and learning programs.',
      'Enrol in Learning Programs to close gaps. Then open Internships & Jobs and apply to openings that match.',
      'Use the Application Tracker to follow each application through screening, shortlist, interview and offer.',
      'Keep your Digital Portfolio and secure documents up to date. Recruiters see them only with your approval.',
    ],
  },
  {
    role: 'Academician',
    steps: [
      'Open Industry Opportunities to find faculty internships, industrial training, FDPs and consultancy.',
      'Apply with one click and track your applications from the overview.',
      'Use Student Mentoring to review progress reports and give mentor feedback.',
      'Join guest lectures, workshops and live projects from the Collaboration tab, and propose research projects with industry.',
    ],
  },
  {
    role: 'Industry',
    steps: [
      'Post internships, apprenticeships, projects and entry-level jobs with the skills you need.',
      'Share skill questions so student assessments reflect what you look for.',
      'Review candidates sorted by skill compatibility and eligibility, and move them through recruitment stages.',
      'Publish training, certifications, workshops and mentorship. Offer guest lectures and innovation challenges to institutions.',
    ],
  },
  {
    role: 'Institution',
    steps: [
      'Open the dashboard to see skill development, internship participation and placement progress.',
      'Compare departments and find the biggest skill gaps.',
      'Check skill demand trends against student supply.',
      'Download reports for committees and policymakers.',
    ],
  },
]

const faqs = [
  { q: 'Who can use the portal?', a: 'Students, academicians, industries and institutions. Each role has its own workspace and sees only what it needs.' },
  { q: 'How is my skill profile built?', a: 'From the questionnaire shared by industry and a short aptitude test. The portal compares your scores with the levels industry expects.' },
  { q: 'Are my documents safe?', a: 'Resumes, certificates, reports and academic records are stored securely. Recruiters see a document only after you approve access.' },
  { q: 'Can I see where my application stands?', a: 'Yes. Internships, apprenticeships and jobs share one tracker with clear stages.' },
]

const Guide = () => {
  const [open, setOpen] = useState(0)
  return (
    <div>
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container-custom max-w-4xl">
          <Link to="/" className="inline-flex items-center gap-2 text-primary-600 hover:underline mb-6">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">{BRAND.name} platform guide</h1>
          <p className="text-lg text-gray-600 mb-10">A short walkthrough for each role.</p>

          <div className="grid md:grid-cols-2 gap-6 mb-14">
            {guides.map((g) => (
              <div key={g.role} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">{g.role}</h2>
                <ol className="space-y-3">
                  {g.steps.map((s, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-700">
                      <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="bg-white rounded-xl border border-gray-200">
                <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex justify-between items-center p-4 text-left font-medium text-gray-900">
                  {f.q}
                  <ChevronDown className={`w-5 h-5 transition-transform ${open === i ? 'rotate-180' : ''}`} />
                </button>
                {open === i && <p className="px-4 pb-4 text-gray-600 text-sm">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Guide
