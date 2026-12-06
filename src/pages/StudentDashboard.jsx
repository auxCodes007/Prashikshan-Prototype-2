import React, { useState } from 'react'
import { motion } from 'framer-motion'
import StudentSidebar from '../components/student/StudentSidebar'
import StudentHeader from '../components/student/StudentHeader'
import StudentHome from '../components/student/StudentHome'
import SkillAssessment from '../components/student/SkillAssessment'
import SkillMapping from '../components/student/SkillMapping'
import Opportunities from '../components/student/Opportunities'
import ApplicationTracker from '../components/student/ApplicationTracker'
import LearningPrograms from '../components/student/LearningPrograms'
import InternshipProgress from '../components/student/InternshipProgress'
import DigitalPortfolio from '../components/student/DigitalPortfolio'
import NotificationsWidget from '../components/student/NotificationsWidget'
import { BRAND, SIH } from '../config/brand'
import { savedSkillProfile } from '../data/sihData'

const titles = {
  dashboard: 'Dashboard',
  assessment: 'Skill Assessment',
  mapping: 'Skill Mapping',
  opportunities: 'Internships & Jobs',
  applications: 'Application Tracker',
  programs: 'Learning Programs',
  progress: 'Internship Progress',
  portfolio: 'Digital Portfolio',
  notifications: 'Notifications',
}

const StudentDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [applied, setApplied] = useState([])
  const [profile, setProfile] = useState(savedSkillProfile)

  const handleApply = (id) => setApplied((prev) => (prev.includes(id) ? prev : [...prev, id]))

  const renderContent = () => {
    switch (activeSection) {
      case 'assessment':
        return <SkillAssessment profile={profile} onProfileChange={setProfile} />
      case 'mapping':
        return <SkillMapping onNavigate={setActiveSection} />
      case 'opportunities':
        return <Opportunities applied={applied} onApply={handleApply} />
      case 'applications':
        return <ApplicationTracker applied={applied} />
      case 'programs':
        return <LearningPrograms />
      case 'progress':
        return <InternshipProgress />
      case 'portfolio':
        return <DigitalPortfolio />
      case 'notifications':
        return <NotificationsWidget />
      default:
        return <StudentHome applied={applied} profile={profile} onNavigate={setActiveSection} />
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <StudentSidebar activeSection={activeSection} onSectionChange={setActiveSection} />

      <div className="flex-1 flex flex-col min-w-0">
        <StudentHeader title={titles[activeSection] || 'Dashboard'} searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <main className="flex-1 overflow-auto">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }}
            className="p-6 max-w-7xl mx-auto"
          >
            {renderContent()}
          </motion.div>
        </main>

        <footer className="border-t border-gray-200 bg-white px-6 py-4">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div>© {new Date().getFullYear()} {BRAND.name} · {SIH.edition} · {SIH.psId}</div>
            <div className="flex items-center space-x-4">
              <button className="hover:text-primary-600 transition-colors">Help</button>
              <button className="hover:text-primary-600 transition-colors">Privacy</button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default StudentDashboard
