// Mock data for the SIH 2026 PS 26044 prototype (frontend only, no backend).
// Every list here maps to a feature named in the problem statement.

// ---------- Skill assessment (questionnaire + aptitude test) ----------
export const requiredLevels = {
  Programming: 80,
  'Data & Databases': 75,
  'Cloud & DevOps': 65,
  'Domain Knowledge': 70,
  Communication: 75,
  Teamwork: 70,
  'Critical Thinking': 75,
  'Time Management': 70,
}

export const assessmentQuestions = [
  { id: 'q1', skill: 'Programming', type: 'Technical', sharedBy: 'Infosys Springboard Labs', text: 'I can design and code a small module (with tests) without help.' },
  { id: 'q2', skill: 'Data & Databases', type: 'Technical', sharedBy: 'Analytics Pro', text: 'I can write SQL joins and clean a messy dataset.' },
  { id: 'q3', skill: 'Cloud & DevOps', type: 'Technical', sharedBy: 'CloudNest Systems', text: 'I can deploy a web app and set up a basic CI pipeline.' },
  { id: 'q4', skill: 'Domain Knowledge', type: 'Technical', sharedBy: 'Ayush Health-Tech Forum', text: 'I understand how digital health records and wellness data are structured.' },
  { id: 'q5', skill: 'Communication', type: 'Soft skill', sharedBy: 'TechCorp Solutions', text: 'I can explain a technical idea clearly to a non-technical person.' },
  { id: 'q6', skill: 'Teamwork', type: 'Soft skill', sharedBy: 'TechCorp Solutions', text: 'I work well in a team and give and take feedback politely.' },
  { id: 'q7', skill: 'Critical Thinking', type: 'Soft skill', sharedBy: 'Analytics Pro', text: 'I break a vague problem into steps and test my assumptions.' },
  { id: 'q8', skill: 'Time Management', type: 'Soft skill', sharedBy: 'CloudNest Systems', text: 'I plan my week and meet deadlines without last-minute rushes.' },
]

export const aptitudeQuestions = [
  { id: 'a1', text: 'A batch of 24 interns finishes a task in 10 days. How many days will 40 interns take at the same pace?', options: ['4', '6', '8', '12'], answer: 1 },
  { id: 'a2', text: 'Find the next number: 2, 6, 12, 20, 30, ?', options: ['38', '40', '42', '44'], answer: 2 },
  { id: 'a3', text: 'If all mentors are graduates and some graduates are developers, which statement must be true?', options: ['All mentors are developers', 'Some mentors may be developers', 'No mentor is a developer', 'All developers are mentors'], answer: 1 },
  { id: 'a4', text: 'A stipend of ₹20,000 is raised by 15%. What is the new stipend?', options: ['₹22,000', '₹23,000', '₹23,500', '₹24,000'], answer: 1 },
  { id: 'a5', text: 'Pick the word that does not belong: Python, Java, Excel, Kotlin.', options: ['Python', 'Java', 'Excel', 'Kotlin'], answer: 2 },
]

// A student who has already taken the test (shown first so the page is never empty).
export const savedSkillProfile = {
  takenOn: '2026-10-12',
  aptitudeScore: 4,
  aptitudeTotal: 5,
  scores: {
    Programming: 82,
    'Data & Databases': 68,
    'Cloud & DevOps': 42,
    'Domain Knowledge': 36,
    Communication: 74,
    Teamwork: 86,
    'Critical Thinking': 78,
    'Time Management': 64,
  },
}

// ---------- Skill mapping (industries, roles, programs) ----------
export const interestAreas = ['All', 'Software', 'Data & AI', 'Health-Tech', 'Design']

export const recommendedIndustries = [
  { id: 'ind1', name: 'Software & IT Services', match: 91, demand: 'Very high', openings: 128, area: 'Software' },
  { id: 'ind2', name: 'Data & Analytics', match: 84, demand: 'High', openings: 74, area: 'Data & AI' },
  { id: 'ind3', name: 'Health-Tech & Wellness', match: 71, demand: 'Growing', openings: 39, area: 'Health-Tech' },
  { id: 'ind4', name: 'Product Design & UX', match: 58, demand: 'Steady', openings: 22, area: 'Design' },
]

export const recommendedRoles = [
  { id: 'r1', title: 'Full Stack Developer (Entry level)', area: 'Software', match: 92, required: ['React', 'Node.js', 'SQL', 'Git'], gaps: ['Cloud & DevOps'] },
  { id: 'r2', title: 'Data Analyst Trainee', area: 'Data & AI', match: 83, required: ['SQL', 'Python', 'Dashboards', 'Statistics'], gaps: ['Data & Databases'] },
  { id: 'r3', title: 'Health Informatics Associate', area: 'Health-Tech', match: 69, required: ['Health data standards', 'SQL', 'Communication'], gaps: ['Domain Knowledge', 'Data & Databases'] },
  { id: 'r4', title: 'Frontend Engineer Apprentice', area: 'Software', match: 88, required: ['React', 'CSS', 'Accessibility'], gaps: [] },
  { id: 'r5', title: 'UX Research Intern', area: 'Design', match: 57, required: ['User research', 'Prototyping', 'Communication'], gaps: ['Domain Knowledge'] },
]

export const careerGuidance = [
  { id: 'g1', title: 'Your strongest fit: Full Stack Development', text: 'Programming (82) and Teamwork (86) already meet industry levels. Close the Cloud & DevOps gap to move from "good" to "interview-ready".' },
  { id: 'g2', title: 'Try a second path: Data Analytics', text: 'Your Critical Thinking score is high. A 6-week SQL and dashboard program lifts your Data & Databases score above the required 75.' },
  { id: 'g3', title: 'Explore a growing niche: Health-Tech', text: 'Digital health and wellness platforms are hiring. A short domain course on health data standards fills your Domain Knowledge gap.' },
]

// ---------- Learning programs published by industry ----------
export const learningPrograms = [
  { id: 'p1', title: 'Cloud Deployment Bootcamp', provider: 'CloudNest Systems', kind: 'Training', duration: '4 weeks', mode: 'Online', level: 'Intermediate', closes: '2026-12-20', skills: ['Cloud & DevOps'], seats: 120, enrolled: false, progress: 0 },
  { id: 'p2', title: 'SQL & Analytics Certification', provider: 'Analytics Pro', kind: 'Certification', duration: '6 weeks', mode: 'Online', level: 'Beginner', closes: '2026-12-28', skills: ['Data & Databases'], seats: 200, enrolled: true, progress: 55 },
  { id: 'p3', title: 'Health Data Standards Workshop', provider: 'Ayush Health-Tech Forum', kind: 'Workshop', duration: '2 days', mode: 'Hybrid', level: 'Beginner', closes: '2027-01-08', skills: ['Domain Knowledge'], seats: 60, enrolled: false, progress: 0 },
  { id: 'p4', title: 'Tech Interview Mentorship Circle', provider: 'TechCorp Solutions', kind: 'Mentorship', duration: '8 weeks', mode: 'Online', level: 'All levels', closes: '2027-01-15', skills: ['Communication', 'Programming'], seats: 40, enrolled: true, progress: 30 },
  { id: 'p5', title: 'Full Stack Project Track', provider: 'Infosys Springboard Labs', kind: 'Certification', duration: '10 weeks', mode: 'Online', level: 'Intermediate', closes: '2027-01-20', skills: ['Programming'], seats: 150, enrolled: true, progress: 85 },
]

export const programKinds = ['All', 'Training', 'Certification', 'Workshop', 'Mentorship']

export const integrationPartners = [
  { id: 'i1', name: 'Learning platform APIs', note: 'Course progress syncs into the portfolio' },
  { id: 'i2', name: 'Certification provider APIs', note: 'Certificates are verified with the issuer' },
  { id: 'i3', name: 'Institutional databases', note: 'Academic records come from the college ERP' },
]

// ---------- Opportunities (internships, jobs, projects, apprenticeships) ----------
export const opportunities = [
  { id: 'o1', kind: 'Internship', title: 'Full Stack Developer Intern', company: 'TechCorp Solutions', location: 'Bengaluru', mode: 'Hybrid', duration: '6 months', pay: '₹25,000/month', skills: ['React', 'Node.js', 'SQL'], match: 92, deadline: '2026-12-22', verified: true },
  { id: 'o2', kind: 'Job', title: 'Associate Software Engineer', company: 'Infosys Springboard Labs', location: 'Pune', mode: 'On-site', duration: 'Full time', pay: '₹6.5 LPA', skills: ['Java', 'SQL', 'Git'], match: 87, deadline: '2027-01-05', verified: true },
  { id: 'o3', kind: 'Apprenticeship', title: 'Data Analyst Apprentice', company: 'Analytics Pro', location: 'Hyderabad', mode: 'Hybrid', duration: '9 months', pay: '₹18,000/month', skills: ['SQL', 'Python', 'Dashboards'], match: 83, deadline: '2026-12-30', verified: true },
  { id: 'o4', kind: 'Project', title: 'Live Project: Wellness Records Dashboard', company: 'Ayush Health-Tech Forum', location: 'Remote', mode: 'Remote', duration: '10 weeks', pay: 'Certificate + mentorship', skills: ['React', 'Health data', 'Charts'], match: 74, deadline: '2027-01-10', verified: true },
  { id: 'o5', kind: 'Job', title: 'Frontend Engineer (Entry level)', company: 'CloudNest Systems', location: 'Remote', mode: 'Remote', duration: 'Full time', pay: '₹7 LPA', skills: ['React', 'CSS', 'Accessibility'], match: 88, deadline: '2027-01-12', verified: true },
  { id: 'o6', kind: 'Internship', title: 'UX Research Intern', company: 'PixelCraft Studio', location: 'Mumbai', mode: 'On-site', duration: '3 months', pay: '₹12,000/month', skills: ['User research', 'Prototyping'], match: 57, deadline: '2027-01-18', verified: false },
]

export const opportunityKinds = ['All', 'Internship', 'Job', 'Apprenticeship', 'Project']

// ---------- Application tracking (single pipeline for internships and placements) ----------
export const pipelineStages = ['Applied', 'Skill screening', 'Shortlisted', 'Interview', 'Offer']

export const trackedApplications = [
  { id: 't1', title: 'Full Stack Developer Intern', company: 'TechCorp Solutions', kind: 'Internship', stage: 3, appliedOn: '2026-11-18', note: 'Interview on 18 Dec, 2:00 PM (online)' },
  { id: 't2', title: 'Data Analyst Apprentice', company: 'Analytics Pro', kind: 'Apprenticeship', stage: 1, appliedOn: '2026-11-25', note: 'Skill screening test opens on 12 Dec' },
  { id: 't3', title: 'Associate Software Engineer', company: 'Infosys Springboard Labs', kind: 'Job', stage: 2, appliedOn: '2026-11-10', note: 'You are on the shortlist. Eligibility confirmed.' },
]

// ---------- Internship progress (mentor feedback and completion record) ----------
export const internshipProgress = {
  title: 'Full Stack Developer Intern',
  company: 'TechCorp Solutions',
  mentor: 'Rajesh Kumar',
  start: '2026-09-01',
  end: '2027-02-28',
  completion: 62,
  milestones: [
    { id: 'm1', label: 'Onboarding and environment setup', done: true },
    { id: 'm2', label: 'Authentication module delivered', done: true },
    { id: 'm3', label: 'Mid-term review with mentor', done: true },
    { id: 'm4', label: 'Search and filters feature', done: false },
    { id: 'm5', label: 'Final demo and internship report', done: false },
  ],
  feedback: [
    { id: 'f1', date: '2026-11-28', by: 'Rajesh Kumar (Mentor)', text: 'Good progress on authentication. Add more unit tests before the next review.' },
    { id: 'f2', date: '2026-11-14', by: 'Dr. Meera Iyer (Academician)', text: 'Weekly report is clear. Link your tasks to the skills you are practising.' },
  ],
  weeklyLog: [
    { id: 'w1', week: 'Week 14', hours: 38, summary: 'Built JWT login and role checks. Reviewed two pull requests.', skills: ['Node.js', 'JWT', 'Code review'], status: 'Submitted' },
    { id: 'w2', week: 'Week 13', hours: 40, summary: 'Fixed responsive issues and wrote API tests.', skills: ['CSS', 'Testing'], status: 'Approved' },
    { id: 'w3', week: 'Week 15', hours: 0, summary: '', skills: [], status: 'Pending' },
  ],
}

// ---------- Digital portfolio and documents ----------
export const portfolio = {
  headline: 'Full Stack Developer in the making · Third year B.Tech CSE',
  verifiedSkills: [
    { id: 's1', name: 'React', level: 'Advanced', by: 'Infosys Springboard Labs' },
    { id: 's2', name: 'Node.js', level: 'Intermediate', by: 'TechCorp Solutions' },
    { id: 's3', name: 'SQL', level: 'Intermediate', by: 'Analytics Pro' },
    { id: 's4', name: 'Teamwork', level: 'Strong', by: 'Mentor review' },
  ],
  certifications: [
    { id: 'c1', title: 'Full Stack Project Track', issuer: 'Infosys Springboard Labs', date: '2026-10-30', verified: true },
    { id: 'c2', title: 'Python Programming Basics', issuer: 'Analytics Pro', date: '2026-06-14', verified: true },
  ],
  projects: [
    { id: 'pr1', title: 'Campus Events Hub', text: 'React and Node app used by 1,200 students.', tags: ['React', 'Node.js', 'MongoDB'] },
    { id: 'pr2', title: 'Herbal Plant Identifier', text: 'Image classifier for common medicinal plants.', tags: ['Python', 'ML'] },
  ],
  internships: [
    { id: 'in1', title: 'Web Development Intern', company: 'StartupXYZ', period: 'May to Jul 2026', verified: true },
    { id: 'in2', title: 'Full Stack Developer Intern', company: 'TechCorp Solutions', period: 'Sep 2026 to Feb 2027 (ongoing)', verified: true },
  ],
  achievements: [
    { id: 'ac1', text: 'Winner, Inter-college Hackathon 2026' },
    { id: 'ac2', text: 'Top 5% in the Skill Assessment (Oct 2026)' },
  ],
}

export const documents = [
  { id: 'd1', name: 'Resume_Priya_Sharma.pdf', kind: 'Resume', size: '184 KB', updated: '2026-11-20', secure: true },
  { id: 'd2', name: 'Full_Stack_Certificate.pdf', kind: 'Certificate', size: '96 KB', updated: '2026-10-30', secure: true },
  { id: 'd3', name: 'Internship_Report_StartupXYZ.pdf', kind: 'Internship report', size: '1.2 MB', updated: '2026-08-05', secure: true },
  { id: 'd4', name: 'Semester_5_Marksheet.pdf', kind: 'Academic record', size: '210 KB', updated: '2026-09-02', secure: true },
]

// ---------- Industry side ----------
export const industryPostings = [
  { id: 'ip1', title: 'Full Stack Developer Intern', kind: 'Internship', skills: ['React', 'Node.js', 'SQL'], applicants: 64, status: 'Active' },
  { id: 'ip2', title: 'Associate Software Engineer', kind: 'Job', skills: ['Java', 'SQL', 'Git'], applicants: 112, status: 'Active' },
  { id: 'ip3', title: 'Data Analyst Apprentice', kind: 'Apprenticeship', skills: ['SQL', 'Python'], applicants: 38, status: 'Active' },
  { id: 'ip4', title: 'Live Project: Records Dashboard', kind: 'Project', skills: ['React', 'Charts'], applicants: 21, status: 'Closed' },
]

export const candidates = [
  { id: 'c1', name: 'Priya Sharma', college: 'Mumbai University', role: 'Full Stack Developer Intern', compatibility: 92, eligible: true, stage: 'Interview', skills: ['React', 'Node.js', 'SQL'] },
  { id: 'c2', name: 'Rahul Patel', college: 'COEP Pune', role: 'Associate Software Engineer', compatibility: 88, eligible: true, stage: 'Shortlisted', skills: ['Java', 'SQL', 'Git'] },
  { id: 'c3', name: 'Sneha Kumar', college: 'Anna University', role: 'Data Analyst Apprentice', compatibility: 81, eligible: true, stage: 'Skill screening', skills: ['Python', 'SQL'] },
  { id: 'c4', name: 'Aman Verma', college: 'NIT Warangal', role: 'Associate Software Engineer', compatibility: 74, eligible: true, stage: 'Applied', skills: ['Java', 'Git'] },
  { id: 'c5', name: 'Neha Singh', college: 'VIT Vellore', role: 'Full Stack Developer Intern', compatibility: 63, eligible: false, stage: 'Applied', skills: ['React'] },
]

export const recruitmentStages = [
  { stage: 'Applied', count: 235 },
  { stage: 'Skill screening', count: 148 },
  { stage: 'Shortlisted', count: 62 },
  { stage: 'Interview', count: 27 },
  { stage: 'Offer', count: 11 },
]

export const industryPrograms = [
  { id: 'ig1', title: 'Cloud Deployment Bootcamp', kind: 'Training', seats: 120, enrolled: 96, status: 'Open' },
  { id: 'ig2', title: 'Tech Interview Mentorship Circle', kind: 'Mentorship', seats: 40, enrolled: 40, status: 'Full' },
  { id: 'ig3', title: 'DevOps Fundamentals Certificate', kind: 'Certification', seats: 150, enrolled: 54, status: 'Open' },
]

export const collaborationEvents = [
  { id: 'e1', kind: 'Guest lecture', title: 'Building scalable APIs', host: 'TechCorp Solutions', date: '2026-12-15', audience: 'B.Tech CSE, Year 3', status: 'Confirmed' },
  { id: 'e2', kind: 'Workshop', title: 'Data storytelling with dashboards', host: 'Analytics Pro', date: '2026-12-19', audience: 'All branches', status: 'Open for registration' },
  { id: 'e3', kind: 'Innovation challenge', title: 'Digital wellness hack week', host: 'Ayush Health-Tech Forum', date: '2027-01-12', audience: 'Teams of 4', status: 'Open for registration' },
  { id: 'e4', kind: 'Live industry project', title: 'Hospital queue optimiser', host: 'CloudNest Systems', date: '2027-01-20', audience: 'Final-year students', status: 'Proposed' },
  { id: 'e5', kind: 'Mentorship program', title: 'Women in tech mentoring', host: 'Infosys Springboard Labs', date: '2027-02-02', audience: 'Years 2 and 3', status: 'Confirmed' },
]

export const partnerInstitutions = [
  { id: 'pi1', name: 'Mumbai University', students: 480, agreement: 'Active', placed: 132 },
  { id: 'pi2', name: 'COEP Pune', students: 210, agreement: 'Active', placed: 64 },
  { id: 'pi3', name: 'Anna University', students: 150, agreement: 'Draft', placed: 0 },
]

export const demandTrends = [
  { skill: 'Cloud & DevOps', demand: 92, supply: 41 },
  { skill: 'Data & Analytics', demand: 88, supply: 58 },
  { skill: 'Programming', demand: 85, supply: 79 },
  { skill: 'Health-Tech domain', demand: 64, supply: 22 },
  { skill: 'Communication', demand: 76, supply: 68 },
]

// ---------- Academician portal ----------
export const academicianOpportunities = [
  { id: 'ac1', kind: 'Faculty internship', title: 'Cloud-native architecture (2 weeks)', host: 'CloudNest Systems', mode: 'On-site, Bengaluru', closes: '2026-12-28', applied: false },
  { id: 'ac2', kind: 'Industrial training', title: 'Applied machine learning for health data', host: 'Ayush Health-Tech Forum', mode: 'Hybrid', closes: '2027-01-10', applied: true },
  { id: 'ac3', kind: 'FDP', title: 'FDP on modern full stack teaching', host: 'Infosys Springboard Labs', mode: 'Online, 5 days', closes: '2027-01-15', applied: false },
  { id: 'ac4', kind: 'Consultancy', title: 'Curriculum review for data science electives', host: 'Analytics Pro', mode: 'Remote', closes: '2027-01-30', applied: false },
  { id: 'ac5', kind: 'Collaborative research', title: 'NLP for traditional medicine texts', host: 'Ayush Health-Tech Forum', mode: 'Joint project, 12 months', closes: '2027-02-10', applied: false },
]

export const academicianKinds = ['All', 'Faculty internship', 'Industrial training', 'FDP', 'Consultancy', 'Collaborative research']

export const mentees = [
  { id: 'mt1', name: 'Priya Sharma', internship: 'TechCorp Solutions', progress: 62, pending: 1, status: 'On track' },
  { id: 'mt2', name: 'Rahul Patel', internship: 'Analytics Pro', progress: 80, pending: 0, status: 'On track' },
  { id: 'mt3', name: 'Sneha Kumar', internship: 'PixelCraft Studio', progress: 38, pending: 3, status: 'Needs attention' },
  { id: 'mt4', name: 'Aman Verma', internship: 'CloudNest Systems', progress: 47, pending: 2, status: 'Needs attention' },
]

export const pendingReviews = [
  { id: 'rv1', student: 'Priya Sharma', item: 'Week 14 progress report', submitted: '2026-12-02' },
  { id: 'rv2', student: 'Sneha Kumar', item: 'Mid-term internship report', submitted: '2026-12-01' },
  { id: 'rv3', student: 'Aman Verma', item: 'Week 12 progress report', submitted: '2026-11-29' },
]

export const researchPartnerships = [
  { id: 'rp1', title: 'NLP for traditional medicine texts', partner: 'Ayush Health-Tech Forum', stage: 'Proposal', members: 4 },
  { id: 'rp2', title: 'Low-cost IoT sensors for herbal storage', partner: 'CloudNest Systems', stage: 'Active', members: 6 },
]

// ---------- Institution dashboard ----------
export const institutionStats = {
  students: 1840,
  assessed: 1296,
  internshipParticipation: 74,
  placementReadiness: 68,
  placed: 412,
  industryPartners: 38,
}

export const departmentSkillData = [
  { dept: 'CSE', readiness: 82, internships: 88, placed: 76 },
  { dept: 'IT', readiness: 77, internships: 81, placed: 70 },
  { dept: 'ECE', readiness: 66, internships: 69, placed: 58 },
  { dept: 'Mechanical', readiness: 54, internships: 57, placed: 44 },
  { dept: 'Civil', readiness: 49, internships: 52, placed: 38 },
]

export const skillGapSummary = [
  { skill: 'Cloud & DevOps', gap: 51 },
  { skill: 'Health-Tech domain', gap: 42 },
  { skill: 'Data & Databases', gap: 30 },
  { skill: 'Time Management', gap: 14 },
]

export const placementOutcomes = [
  { month: 'Jul', placed: 28 },
  { month: 'Aug', placed: 41 },
  { month: 'Sep', placed: 63 },
  { month: 'Oct', placed: 98 },
  { month: 'Nov', placed: 112 },
  { month: 'Dec', placed: 70 },
]

export const topRecruiters = [
  { id: 'tr1', name: 'TechCorp Solutions', offers: 46, openRoles: 12 },
  { id: 'tr2', name: 'Infosys Springboard Labs', offers: 38, openRoles: 9 },
  { id: 'tr3', name: 'Analytics Pro', offers: 27, openRoles: 6 },
  { id: 'tr4', name: 'CloudNest Systems', offers: 19, openRoles: 8 },
]

export const policyInsights = [
  { id: 'pl1', title: 'Skill demand is outpacing supply in cloud roles', text: 'Demand index 92 against a supply index of 41 across 38 partner companies.' },
  { id: 'pl2', title: 'Core branches lag in internship participation', text: 'Participation is 52% in Civil and 57% in Mechanical against 88% in CSE. Remote and hybrid roles can close this gap.' },
  { id: 'pl3', title: 'Verified portfolios speed up shortlisting', text: 'Students with verified portfolios reach the interview stage 1.6 times faster.' },
]

export const reportsCatalog = [
  { id: 'rc1', title: 'Placement readiness report', period: 'Nov 2026', summary: 'Department-wise readiness and skill-gap summary' },
  { id: 'rc2', title: 'Internship participation report', period: 'Nov 2026', summary: 'Active, completed and pending internships' },
  { id: 'rc3', title: 'Recruitment outcomes report', period: 'Q3 2026', summary: 'Offers, acceptances and top recruiters' },
  { id: 'rc4', title: 'Skill demand trends', period: 'Q3 2026', summary: 'Demand against supply for 20 skills' },
]
