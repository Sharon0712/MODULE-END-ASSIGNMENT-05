import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'

export default function Register() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('user')
  const [adminCode, setAdminCode] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()

  const handleSubmit = async e => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const res = await register({ username, password, role, adminCode })
    setLoading(false)
    if (!res.ok) {
      setError(res.message)
      toast?.show(res.message, 'error')
    } else {
      toast?.show('Account created. Please sign in', 'success')
      navigate('/login')
    }
  }

  return (
    <main id="main" role="main" className="container" style={{ paddingTop: 24 }}>
      <div className="main-card">
        <h2 style={{ marginTop: 0 }}>Create an account</h2>
        <p className="small">Choose your username and password.</p>
        <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
          <div className="form-row">
            <label htmlFor="reg-username">Username</label>
            <input id="reg-username" className="input" autoComplete="username" required value={username} onChange={e => setUsername(e.target.value)} />
          </div>
          <div className="form-row">
            <label htmlFor="reg-password">Password</label>
            <input id="reg-password" className="input" type="password" autoComplete="new-password" required value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <div className="form-row">
            <label htmlFor="reg-role">Role</label>
            <select id="reg-role" className="input" value={role} onChange={e => setRole(e.target.value)}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {role === 'admin' && (
            <div className="form-row">
              <label htmlFor="admin-code">Admin Code</label>
              <input id="admin-code" className="input" value={adminCode} onChange={e => setAdminCode(e.target.value)} placeholder="Enter admin code" />
              <small className="small">For demo: use <code>letmein</code> as admin code.</small>
            </div>
          )}

          <div className="form-row"><button className="btn" type="submit" disabled={loading} aria-label="Register account">{loading ? 'Creating account...' : 'Register'}</button></div>
        </form>
        {error && <p style={{ color: 'crimson' }}>{error}</p>}
      </div>
    </main>
  )
}
