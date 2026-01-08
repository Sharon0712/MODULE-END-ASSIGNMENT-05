import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import ThemeToggle from './components/ThemeToggle'
import { ToastProvider } from './components/Toast'
import './App.css'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import AdminSecret from './pages/AdminSecret'
import Unauthorized from './pages/Unauthorized'

function Nav() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to="/" aria-label="TaskMaster Home" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }} onClick={() => setOpen(false)}>
            <img src="/src/assets/logo.svg" alt="TaskMaster logo" style={{ width: 36, height: 36 }} />
            <div className="brand">TaskMaster</div>
          </Link>
        </div>

        <button className="nav-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(prev => !prev)}>
          <span aria-hidden>☰</span>
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`} role="navigation" aria-label="Main navigation">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
              <Link to="/admin-secret" onClick={() => setOpen(false)}>Admin</Link>
              <button className="btn link-btn" onClick={() => { setOpen(false); logout() }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
              <Link to="/register" className="accent" onClick={() => setOpen(false)}>Register</Link>
            </>
          )}
        </nav>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Nav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/admin-secret" element={<ProtectedRoute requiredRole="admin"><AdminSecret /></ProtectedRoute>} />
            <Route path="/unauthorized" element={<Unauthorized />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  )
}
