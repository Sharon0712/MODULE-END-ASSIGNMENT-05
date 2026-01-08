import React, { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'
  const toast = useToast()

  const [loading, setLoading] = useState(false)

  const handleSubmit = async e => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const res = await login({ username, password })
    setLoading(false)
    if (!res.ok) {
      setError(res.message)
      toast?.show(res.message, 'error')
    } else {
      toast?.show('Signed in successfully', 'success')
      navigate(from, { replace: true })
    }
  }

  return (
    <main id="main" role="main" className="container" style={{ paddingTop: 24 }}>
      <div className="main-card">
        <h2 style={{ marginTop: 0, marginBottom: 6 }}>Sign in to TaskMaster</h2>
        <p className="small">Welcome back — please enter your credentials.</p>
        <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
          <div className="form-row">
            <label htmlFor="username">Username</label>
            <input id="username" className="input" autoComplete="username" required value={username} onChange={e => setUsername(e.target.value)} aria-required="true" autoFocus />
          </div>
          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input id="password" className="input" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} aria-required="true" />
          </div>
          <div className="form-row">
            <button className="btn" type="submit" disabled={loading} aria-label="Sign in">{loading ? 'Signing in...' : 'Login'}</button>
          </div>
        </form>
        {error && <p style={{ color: 'crimson' }}>{error}</p>}
        <p className="small">Don't have an account? <Link to="/register" className="accent">Register</Link></p>
      </div>
    </main>
  )
}
