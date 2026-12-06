// Single place for the product name and the SIH 2026 problem-statement details.
// Change BRAND.name here and every screen updates.
export const BRAND = {
  name: 'SkillSetu',
  shortTagline: 'Academia–Industry Collaboration Portal',
  tagline: 'Skill mapping, internships and placements on one platform',
  email: 'team@skillsetu.example',
  partnerEmail: 'partnerships@skillsetu.example',
  storageKey: 'skillsetu_user',
}

// Official listing: https://www.sih.gov.in/sih2026PS
export const SIH = {
  edition: 'Smart India Hackathon 2026',
  psId: 'SIH26044',
  psNumber: '26044',
  title: 'Portal for Academia - Industry collaboration for Skill Mapping, Internships and Placement',
  organization: 'Ministry of Ayush',
  category: 'Software',
  theme: 'Smart Automation',
}

// The four stakeholder roles named in the problem statement.
export const ROLES = {
  student: { id: 'student', label: 'Student', route: '/student' },
  academician: { id: 'academician', label: 'Academician', route: '/academician' },
  industry: { id: 'industry', label: 'Industry', route: '/industry' },
  institution: { id: 'institution', label: 'Institution', route: '/institution' },
}
