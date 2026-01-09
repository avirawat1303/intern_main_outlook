import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Sidebar from './components/Sidebar'
import DailyReminder from './components/DailyReminder'
import SignIn from './pages/SignIn'
import Mail from './pages/Mail'
import Calendar from './pages/Calendar'
import People from './pages/People'
import Tasks from './pages/Tasks'
import Video from './pages/Video'
import Apps from './pages/Apps'
import About from './pages/About'
import DailyTask from './pages/DailyTask'
import './App.css'

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) return <SignIn />;

  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/people" replace />} />
          <Route path="/mail" element={<Mail />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/people" element={<People />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/video" element={<Video />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/about" element={<About />} />
          <Route path="/daily-task" element={<DailyTask />} />
        </Routes>
      </div>
      <DailyReminder />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App

