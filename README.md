# SkillSetu: Academia–Industry Collaboration Portal

Frontend prototype for **Smart India Hackathon 2026, Problem Statement SIH26044**
*Portal for Academia - Industry collaboration for Skill Mapping, Internships and Placement*
(Ministry of Ayush, Software, Smart Automation).

The product name lives in one place: `src/config/brand.js`. Change `BRAND.name` and every screen updates. The browser tab title and meta description in `index.html` are plain text, so edit them there too.

## What the portal covers

The four roles named in the problem statement each get a role-based workspace.

| Role | Route | What they can do |
|---|---|---|
| Student | `/student` | Skill assessment (questionnaire and aptitude test), skill profile with gaps, skill mapping (industries, roles, programs), internships and jobs with match %, application tracker, learning programs, internship progress and mentor feedback, digital portfolio, secure documents |
| Academician | `/academician` | Faculty internships, industrial training, FDPs, consultancy, collaborative research, student mentoring, collaboration events |
| Industry | `/industry` | Post internships, jobs, apprenticeships and projects, share skill questions, shortlist by skill compatibility, recruitment stages, publish learning programs, guest lectures and challenges |
| Institution | `/institution` | Dashboards for skill development, internship participation, placement progress, skill demand trends, reports |

Platform-wide features from the problem statement: role-based access, secure document management, connected learning platforms and certification providers (shown as UI), and analytics for institutions, industries and policymakers.

## Scope

This is a **frontend and UI prototype**. All data is mock data in `src/data/`. Login is a mock sign-in that stores the role in `localStorage`. There is no backend, real integration or real AI matching. Match percentages and the skill profile are demo calculations.

## Tech stack

React 18, Vite, Tailwind CSS, Framer Motion, React Router, Lucide icons.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

Demo login: pick any role on the home page, enter any valid email and any password (Academician, Industry and Institution also ask for a name).

## Structure

```
src/
├── config/brand.js          # product name and SIH26044 details
├── data/mockData.js         # landing page content, student profile and feed
├── data/sihData.js          # mock data for every dashboard
├── components/common/       # shared UI pieces and dashboard shell
├── components/student/      # student dashboard sections
├── components/              # landing page sections
└── pages/                   # Home, Guide, Student, Academician, Industry, Institution
```
