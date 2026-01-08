/* eslint react-refresh/only-export-components: 0 */
import React, { createContext, useContext, useState, useEffect } from 'react'
import api from '../api'

const AuthContext = createContext(null)

// Keep this for demo admin creation (frontend guarded)
const ADMIN_CODE = 'letmein'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('auth_user')) || null
    } catch {
      return null
    }
  })

  const [token, setToken] = useState(() => localStorage.getItem('auth_token') || null)

  useEffect(() => {
    if (user) localStorage.setItem('auth_user', JSON.stringify(user))
    else localStorage.removeItem('auth_user')
  }, [user])

  useEffect(() => {
    if (token) {
      localStorage.setItem('auth_token', token)
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    } else {
      localStorage.removeItem('auth_token')
      delete api.defaults.headers.common['Authorization']
    }
  }, [token])

  async function register({ username, password, role = 'user', adminCode }) {
    if (!username || !password) {
      return { ok: false, message: 'Username and password are required' }
    }
    if (role === 'admin' && adminCode !== ADMIN_CODE) {
      return { ok: false, message: 'Invalid admin code' }
    }

    try {
      await api.post('/api/auth/register', { username, password, role })
      return { ok: true }
    } catch (err) {
      return { ok: false, message: err.response?.data?.message || err.message }
    }
  }

  async function login({ username, password }) {
    if (!username || !password) return { ok: false, message: 'Username and password are required' }
    try {
      const res = await api.post('/api/auth/login', { username, password })
      setToken(res.data.token)
      setUser(res.data.user)
      return { ok: true }
    } catch (err) {
      return { ok: false, message: err.response?.data?.message || err.message }
    }
  }

  function logout() {
    setUser(null)
    setToken(null)
  }

  async function getTasks() {
    try {
      const res = await api.get('/api/tasks')
      return { ok: true, tasks: res.data }
    } catch (err) {
      return { ok: false, message: err.response?.data?.message || err.message }
    }
  }

  async function createTask({ title, description }) {
    try {
      const res = await api.post('/api/tasks', { title, description })
      return { ok: true, task: res.data }
    } catch (err) {
      return { ok: false, message: err.response?.data?.message || err.message }
    }
  }

  async function updateTask(id, updates) {
    try {
      const res = await api.put(`/api/tasks/${id}`, updates)
      return { ok: true, task: res.data }
    } catch (err) {
      return { ok: false, message: err.response?.data?.message || err.message }
    }
  }

  async function deleteTask(id) {
    try {
      await api.delete(`/api/tasks/${id}`)
      return { ok: true }
    } catch (err) {
      return { ok: false, message: err.response?.data?.message || err.message }
    }
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout, getTasks, createTask, updateTask, deleteTask, ADMIN_CODE }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
