import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()
  return (
    <main id="main" role="main" className="container" style={{ paddingTop: 24 }}>
      <div className="main-card hero-card">
        <div>
          <h1 style={{ margin: 0 }}>Manage tasks, simplify life</h1>
          <p className="small" style={{ marginTop: 8 }}>
            Hold yourself accountable with a simple, fast task manager. Create tasks, set status, and keep track of your day.
          </p>
          <div style={{ marginTop: 16 }}>
            {user ? (
              <Link to="/dashboard" className="btn">Open Dashboard</Link>
            ) : (
              <>
                <Link to="/register" className="btn">Get started</Link>
                <Link to="/login" style={{ marginLeft: 12 }} className="link-btn">Sign in</Link>
              </>
            )}
          </div>
        </div>

        <aside style={{ textAlign: 'center' }}>
          <img src="/src/assets/logo.svg" alt="TaskMaster logo" style={{ width: 120, height: 120 }} />
          <p className="small" style={{ marginTop: 8, color: 'var(--muted)' }}>Available locally. Build and deploy to serve the app from the backend.</p>
        </aside>
      </div>

      <div style={{ marginTop: 20 }} className="main-card">
        <h3>How it works</h3>
        <ul>
          <li>Create an account and log in</li>
          <li>Add tasks and mark them done</li>
          <li>Edit or delete tasks as needed</li>
        </ul>
      </div>
    </main>
  )
}
