import React, { useEffect, useState } from 'react'
import { FiSun, FiMoon } from 'react-icons/fi'

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <button
      className="link-btn"
      aria-label="Toggle theme"
      onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
      title="Toggle theme"
      style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      {theme === 'dark' ? <FiSun /> : <FiMoon />}
      <span className="small" style={{ marginLeft: 6 }}>{theme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  )
}