require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const cors = require('cors')
const path = require('path')

const User = require('./models/User')
const Task = require('./models/Task')
const auth = require('./middleware/auth')

const app = express()
const port = process.env.PORT || 5000

app.use(express.json())
app.use(cors())

const fs = require('fs')

// Serve built frontend if present (supports both dev and prod setups)
// Support both correct and misspelled frontend folder names for backwards compatibility
const possibleBuilds = [
  path.join(__dirname, '..', 'frontend', 'dist'),
  path.join(__dirname, '..', 'frountend', 'dist')
]
const foundBuild = possibleBuilds.find(p => fs.existsSync(p))
if (foundBuild) {
  app.use(express.static(foundBuild))
  // Serve index.html for all non-API routes (avoid capturing /api/*)
  app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(foundBuild, 'index.html'))
  })
} else {
  // Helpful root response during development when frontend is served separately
  app.get('/', (req, res) => res.send('API running — frontend is served separately during development'))
}

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/task-manager')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err))

// Auth routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password, role } = req.body
    if (!username || !password) return res.status(400).json({ message: 'Username and password are required' })
    const exists = await User.findOne({ username })
    if (exists) return res.status(409).json({ message: 'User already exists' })
    const salt = await bcrypt.genSalt(10)
    const hashed = await bcrypt.hash(password, salt)
    const newUser = new User({ username, password: hashed, role })
    await newUser.save()
    res.status(201).json({ message: 'User registered' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body
    if (!username || !password) return res.status(400).json({ message: 'Username and password are required' })
    const user = await User.findOne({ username })
    if (!user) return res.status(401).json({ message: 'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' })
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'secretkey', { expiresIn: '1h' })
    res.json({ token, user: { id: user._id, username: user.username, role: user.role } })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

// Protected task routes
app.get('/api/tasks', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 })
    res.json(tasks)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

app.post('/api/tasks', auth, async (req, res) => {
  try {
    const { title, description } = req.body
    if (!title) return res.status(400).json({ message: 'Title is required' })
    const task = new Task({ title, description, user: req.user.id })
    await task.save()
    res.status(201).json(task)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

app.put('/api/tasks/:id', auth, async (req, res) => {
  try {
    const { id } = req.params
    const task = await Task.findById(id)
    if (!task) return res.status(404).json({ message: 'Task not found' })
    if (task.user.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' })
    const updates = req.body
    Object.assign(task, updates)
    await task.save()
    res.json(task)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

app.delete('/api/tasks/:id', auth, async (req, res) => {
  try {
    const { id } = req.params
    const task = await Task.findById(id)
    if (!task) return res.status(404).json({ message: 'Task not found' })
    if (task.user.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' })
    await task.remove()
    res.json({ message: 'Task deleted' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

// Admin-only secret route
app.get('/api/secret', auth, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden: admin only' })
  res.json({ secret: 'THIS_IS_A_TOP_SECRET_FOR_ADMINS_ONLY' })
})

// Health check
app.get('/api/ping', (req, res) => res.json({ ok: true, env: process.env.NODE_ENV || 'development' }))

app.listen(port, () => console.log(`Server listening on port http://localhost:${port}`))
