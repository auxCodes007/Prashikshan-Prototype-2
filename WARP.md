# WARP.md

Guidance for working in this repository.

Project: SkillSetu, SIH 2026 PS SIH26044 frontend prototype (React + Vite + Tailwind). See README.md.

Commands

- npm install
- npm run dev (http://localhost:5173)
- npm run build (output in dist/)
- npm run preview
- npm run lint

Architecture

- Routes (src/App.jsx): `/` home, `/guide`, and role-gated `/student`, `/academician`, `/industry`, `/institution`. Gates read the role from AuthContext.
- Auth (src/contexts/AuthContext.jsx): mock login, user stored in localStorage under `BRAND.storageKey`.
- Brand and SIH details: src/config/brand.js is the single source for the product name and PS 26044 fields.
- Data: src/data/mockData.js (landing content, student profile) and src/data/sihData.js (all dashboard mock data).
- Shared UI: src/components/common/ui.jsx and DashboardShell.jsx (used by Academician, Industry, Institution). The student dashboard keeps its own sidebar and header in src/components/student/.
