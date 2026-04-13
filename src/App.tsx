import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from '@/pages/Login'
import STEGDashboard from '@/pages/STEGDashboard'
import ClientTracking from '@/pages/ClientTracking'
import SubmitReclamation from '@/pages/SubmitReclamation'
import ProtectedRoute from '@/router/ProtectedRoute'

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<STEGDashboard />} />
        <Route path="/tracking" element={<ClientTracking />} />
        <Route path="/submit" element={<SubmitReclamation />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  )
}

export default App