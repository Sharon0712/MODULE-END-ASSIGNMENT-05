import React from 'react'
import { Link } from 'react-router-dom'

export default function Unauthorized() {
  return (
    <main id="main" role="main" style={{ padding: 20 }}>
      <h2>Unauthorized</h2>
      <p>You do not have permission to view this page.</p>
      <p><Link to="/">Return home</Link></p>
    </main>
  )
}
