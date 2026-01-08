import React, { useEffect, useState } from 'react'
import { FiTrash2, FiCheck, FiPlus, FiRotateCw } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'

export default function Dashboard() {
  const { user, getTasks, createTask, updateTask, deleteTask } = useAuth()
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const toast = useToast()

  useEffect(() => {
    fetchTasks()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function fetchTasks() {
    setError(null)
    const res = await getTasks()
    if (res.ok) setTasks(res.tasks)
    else setError(res.message)
  }

  async function handleAdd(e) {
    e.preventDefault()
    if (!title) return setError('Title is required')
    setError(null)
    setLoading(true)
    const res = await createTask({ title, description })
    setLoading(false)
    if (res.ok) {
      setTasks(prev => [res.task, ...prev])
      setTitle('')
      setDescription('')
      toast?.show('Task created', 'success')
    } else {
      setError(res.message)
      toast?.show(res.message, 'error')
    }
  }

  async function toggleCompleted(t) {
    const res = await updateTask(t._id, { completed: !t.completed })
    if (res.ok) {
      setTasks(prev => prev.map(p => (p._id === res.task._id ? res.task : p)))
      toast?.show(t.completed ? 'Marked incomplete' : 'Marked complete', 'info')
    } else {
      setError(res.message)
      toast?.show(res.message, 'error')
    }
  }

  async function handleDelete(id) {
    const res = await deleteTask(id)
    if (res.ok) {
      setTasks(prev => prev.filter(p => p._id !== id))
      toast?.show('Task deleted', 'info')
    } else {
      setError(res.message)
      toast?.show(res.message, 'error')
    }
  }

  return (
    <main id="main" role="main" className="container" style={{ paddingTop: 24 }}>
      <div className="main-card">
        <h2 style={{ marginTop: 0 }}>Dashboard</h2>
        <p className="small">Welcome back, <strong>{user?.username}</strong> — your role is <em>{user?.role}</em>.</p>

        <section style={{ marginTop: 18 }}>
          <h3>Add Task</h3>
          <form onSubmit={handleAdd} style={{ marginTop: 8 }}>
            <div className="form-row">
              <label htmlFor="task-title" className="sr-only">Task title</label>
              <input id="task-title" className="input" aria-label="Task title" required value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div className="form-row">
              <label htmlFor="task-desc" className="sr-only">Task description</label>
              <textarea id="task-desc" className="input" rows={3} aria-label="Task description" value={description} onChange={e => setDescription(e.target.value)} />
            </div>
            <div className="form-row"><button className="btn" type="submit" aria-label="Add task">{loading ? 'Adding...' : 'Add Task'}</button></div>
          </form>
          {error && <p style={{ color: 'crimson' }}>{error}</p>}
          <div style={{ marginTop: 8 }} className="small">Tip: Use the check button to mark tasks done.</div>
        </section>

        <section style={{ marginTop: 20 }}>
          <h3>Your Tasks</h3>
          {tasks.length === 0 && <p>No tasks yet.</p>}
          <ul className="tasks-list">
            {tasks.map(t => (
              <li key={t._id} className="task-item" style={{ animation: 'fadeIn 300ms ease' }}>
                <div>
                  <input type="checkbox" aria-label={`Mark ${t.title} as completed`} checked={t.completed} onChange={() => toggleCompleted(t)} />
                </div>
                <div>
                  <h4 style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>{t.title}</h4>
                  <div className="task-meta">{t.description}</div>
                </div>
                <div className="task-actions">
                  <button className="btn" onClick={() => toggleCompleted(t)} aria-label={t.completed ? 'Mark as incomplete' : 'Mark as complete'}>{t.completed ? <><FiRotateCw /> Undo</> : <><FiCheck /> Done</>}</button>
                  <button className="link-btn" onClick={() => handleDelete(t._id)} aria-label={`Delete ${t.title}`}><FiTrash2 /></button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
