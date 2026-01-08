/* eslint react-refresh/only-export-components: 0 */
import React, { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext(null)

export function useToast() { return useContext(ToastContext) }

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const show = useCallback((message, type = 'info', timeout = 3500) => {
    const id = Date.now() + Math.random()
    setToasts(t => [...t, { id, message, type }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), timeout)
  }, [])

  const remove = useCallback(id => setToasts(t => t.filter(x => x.id !== id)), [])

  return (
    <ToastContext.Provider value={{ show, remove }}>
      {children}
      <div style={{ position: 'fixed', right: 18, bottom: 18, zIndex: 9999 }} aria-live="polite" role="status">
        {toasts.map(t => (
          <div key={t.id} style={{ marginBottom: 8, minWidth: 260 }} className={`main-card ${t.type}`}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ flex: 1 }}>{t.message}</div>
              <button onClick={() => remove(t.id)} className="link-btn" aria-label="Dismiss notification">Dismiss</button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}