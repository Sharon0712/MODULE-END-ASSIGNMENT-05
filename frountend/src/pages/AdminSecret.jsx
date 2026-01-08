import React from 'react'
import { useAuth } from '../context/AuthContext'

export default function AdminSecret() {
  const { user } = useAuth()
  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Secret</h2>
      <p>This page is only visible to admins.</p>
      <div style={{ marginTop: 20, padding: 10, border: '1px solid #ddd' }}>
        <strong>Secret message:</strong>
        <p>"Welcome, {user?.username}! The admin message is: \"The launch code is 42.\""</p>
      </div>
    </div>
  )
}
