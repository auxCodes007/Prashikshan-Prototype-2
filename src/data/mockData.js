import { BRAND } from '../config/brand'

// ---------- Landing page content ----------

// The key features listed in SIH 2026 PS 26044, shown as portal features.
export const featuresData = [
  { id: 1, title: 'Skill Assessment', description: 'Industry-shared questionnaires and aptitude tests build a skill profile with clear strengths and gaps.', icon: 'clipboard-check' },
  { id: 2, title: 'Skill Mapping', description: 'Get recommended industries, job roles and skill development programs based on your profile.', icon: 'compass' },
  { id: 3, title: 'Internships, Jobs and Projects', description: 'Industry posts internships, apprenticeships, projects and entry-level jobs. Students search, apply and track in one place.', icon: 'briefcase' },
  { id: 4, title: 'Industry Learning Programs', description: 'Training, certifications, workshops and mentorship from companies, so students gain in-demand skills before applying.', icon: 'graduation-cap' },
  { id: 5, title: 'Academician Portal', description: 'Faculty internships, industrial training, FDPs, consultancy and collaborative research projects.', icon: 'user-cog' },
  { id: 6, title: 'Industry–Academia Collaboration', description: 'Mentorship programs, workshops, guest lectures, innovation challenges and live industry projects.', icon: 'network' },
  { id: 7, title: 'Institution Dashboards', description: 'Monitor skill development, internship participation and placement progress with analytics.', icon: 'bar-chart-3' },
  { id: 8, title: 'Digital Portfolio', description: 'Verified skills, certifications, projects, internships and achievements that improve employability.', icon: 'badge-check' },
]

export const platformCapabilities = [
  'Role-based access for students, academicians, industries and institutions',
  'Secure document management for resumes, certificates and reports',
  'Integration with learning platforms and certification providers',
  'Analytics for institutions, industries and policymakers',
]

export const howItWorksSteps = [
  { id: 1, title: 'Assess', description: 'Students take the skill assessment shared by industry and get a skill profile with gaps.', icon: 'clipboard-check' },
  { id: 2, title: 'Map and learn', description: 'The portal recommends industries, roles and learning programs that close the gaps.', icon: 'compass' },
  { id: 3, title: 'Apply and track', description: 'Apply to internships and jobs. Track every application from one pipeline.', icon: 'send' },
  { id: 4, title: 'Get placed', description: 'Industry shortlists by skill match. Verified portfolios and dashboards show the outcome.', icon: 'award' },
]

export const challengePoints = [
  { id: 1, who: 'Students', text: 'Struggle to find which skills their chosen career needs.' },
  { id: 2, who: 'Industries', text: 'Struggle to find candidates with the right skill sets.' },
  { id: 3, who: 'Academicians', text: 'Have little visibility of industry internships and training that keep teaching current.' },
]

export const industryBenefits = [
  'Share skill questionnaires and see real skill profiles',
  'Shortlist candidates by skill compatibility and eligibility',
  'Publish training, certifications, workshops and mentorship',
]

export const navItems = [
  { name: 'Problem statement', href: '#problem-statement' },
  { name: 'Features', href: '#features' },
  { name: 'How it works', href: '#how-it-works' },
  { name: 'Guide', href: '/guide' },
  { name: 'Contact', href: `mailto:${BRAND.email}` },
]

// Four stakeholder roles named in the problem statement.
export const roleCardsData = [
  {
    id: 'student',
    title: 'Student',
    benefits: ['Take the skill assessment and see your gaps', 'Search, apply and track internships and jobs', 'Build a verified digital portfolio'],
    icon: 'graduation-cap',
    loginType: 'student',
  },
  {
    id: 'academician',
    title: 'Academician',
    benefits: ['Find faculty internships, FDPs and industrial training', 'Join consultancy and research projects', 'Mentor students and review their progress'],
    icon: 'users',
    loginType: 'academician',
  },
  {
    id: 'industry',
    title: 'Industry',
    benefits: ['Post internships, jobs and live projects', 'Shortlist by skill compatibility', 'Publish programs, guest lectures and challenges'],
    icon: 'building-2',
    loginType: 'industry',
  },
  {
    id: 'institution',
    title: 'Institution',
    benefits: ['Monitor skill development and placements', 'See skill gaps by department', 'Download reports for data-driven decisions'],
    icon: 'landmark',
    loginType: 'institution',
  },
]

// ---------- Student dashboard (profile, feed, notifications) ----------

export const studentDashboardData = {
  studentProfile: {
    name: 'Priya Sharma',
    email: 'priya.sharma@student.edu',
    studentId: 'ST23-0142',
    institution: 'Mumbai University',
    year: '3rd Year',
    branch: 'Computer Science Engineering',
    internshipsCompleted: 1,
    skillsLearned: ['JavaScript', 'React', 'Node.js', 'SQL', 'Python'],
  },

  recentActivity: [
    { id: 'act1', type: 'assignment_submitted', title: 'Submitted your week 14 progress report', course: 'TechCorp Solutions internship', timestamp: '2026-12-02T16:30:00Z', icon: 'check-circle' },
    { id: 'act2', type: 'grade_received', title: 'Skill screening score received', course: 'Data Analyst Apprentice · Analytics Pro', timestamp: '2026-12-01T09:15:00Z', icon: 'award', grade: '82%' },
    { id: 'act3', type: 'module_completed', title: 'Completed module: SQL joins and subqueries', course: 'SQL & Analytics Certification', timestamp: '2026-11-30T14:20:00Z', icon: 'book-open' },
    { id: 'act4', type: 'message_received', title: 'New mentor message from Rajesh Kumar', course: 'TechCorp Solutions', timestamp: '2026-11-28T11:45:00Z', icon: 'mail' },
  ],

  notifications: [
    { id: 'notif001', type: 'deadline', title: 'Weekly progress report due', message: 'Please submit your week 15 report for the TechCorp Solutions internship by Friday.', timestamp: '2026-12-04T10:00:00Z', deadline: '2026-12-11T23:59:00Z', priority: 'high', unread: true, actionRequired: true, category: 'logbook' },
    { id: 'notif002', type: 'opportunity', title: 'New match: Frontend Engineer (Entry level)', message: 'CloudNest Systems posted a role that matches your profile at 88%. Apply before 12 Jan.', timestamp: '2026-12-03T14:30:00Z', deadline: '2027-01-12T23:59:00Z', priority: 'medium', unread: true, actionRequired: true, category: 'application' },
    { id: 'notif003', type: 'interview', title: 'Interview scheduled: TechCorp Solutions', message: 'Your interview for Full Stack Developer Intern is on 18 Dec at 2:00 PM (online).', timestamp: '2026-12-02T16:15:00Z', deadline: '2026-12-18T14:00:00Z', priority: 'high', unread: false, actionRequired: true, category: 'interview' },
    { id: 'notif004', type: 'achievement', title: 'Certificate added to your portfolio', message: 'Full Stack Project Track from Infosys Springboard Labs is now verified.', timestamp: '2026-11-30T12:00:00Z', deadline: null, priority: 'low', unread: false, actionRequired: false, category: 'achievement' },
    { id: 'notif005', type: 'reminder', title: 'Close your Cloud & DevOps gap', message: 'Cloud Deployment Bootcamp by CloudNest Systems is open for enrolment until 20 Dec.', timestamp: '2026-11-29T09:00:00Z', deadline: '2026-12-20T23:59:00Z', priority: 'low', unread: false, actionRequired: false, category: 'progress' },
  ],
}
