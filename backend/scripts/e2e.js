// Simple E2E smoke script using fetch (Node 18+)
const base = process.env.BASE || 'http://localhost:5000'

async function register(username, password) {
  const res = await fetch(`${base}/api/auth/register`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ username, password })
  })
  return { status: res.status, body: await res.text() }
}

async function login(username, password) {
  const res = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ username, password })
  })
  const body = await res.json().catch(() => null)
  return { status: res.status, body }
}

async function createTask(token, title) {
  const res = await fetch(`${base}/api/tasks`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json', 'Authorization': `Bearer ${token}`},
    body: JSON.stringify({ title })
  })
  const body = await res.json().catch(() => null)
  return { status: res.status, body }
}

async function getTasks(token) {
  const res = await fetch(`${base}/api/tasks`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  const body = await res.json().catch(() => null)
  return { status: res.status, body }
}

;(async () => {
  console.log('Starting E2E smoke test...')
  const u = 'e2euser'
  const p = 'pass123'

  console.log('Registering...')
  console.log(await register(u, p))
  console.log('Logging in...')
  const loginRes = await login(u, p)
  console.log(loginRes)
  if (loginRes.status !== 200) {
    console.error('Login failed — aborting')
    process.exit(1)
  }
  const token = loginRes.body.token
  console.log('Creating task...')
  console.log(await createTask(token, 'E2E test task'))
  console.log('Fetching tasks...')
  console.log(await getTasks(token))
})();