import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Guide from './pages/Guide'
import Academician from './pages/Academician'
import Institution from './pages/Institution'
import StudentDashboard from './pages/StudentDashboard'
import Industry from './pages/Industry'
import { AuthProvider, useAuth } from './contexts/AuthContext'

function AcademicianRoute() {
  const { user } = useAuth()
  if (!user || user.role !== 'academician') return <Navigate to="/" replace />
  return <Academician />
}

function InstitutionRoute() {
  const { user } = useAuth()
  if (!user || user.role !== 'institution') return <Navigate to="/" replace />
  return <Institution />
}

function StudentRoute() {
  const { user } = useAuth()
  if (!user || user.role !== 'student') return <Navigate to="/" replace />
  return <StudentDashboard />
}

function IndustryRoute() {
  const { user } = useAuth()
  if (!user || user.role !== 'industry') return <Navigate to="/" replace />
  return <Industry />
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/guide" element={<Guide />} />
            <Route path="/academician" element={<AcademicianRoute />} />
            <Route path="/institution" element={<InstitutionRoute />} />
            <Route path="/student" element={<StudentRoute />} />
            <Route path="/industry" element={<IndustryRoute />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App