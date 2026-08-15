import React, { useState } from 'react'
import api from '../api'

export default function Auth({ onLoggedIn }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register'
      const payload = mode === 'login' ? { email: form.email, password: form.password } : form
      const res = await api.post(endpoint, payload)
      if (res.token) {
        localStorage.setItem('token', res.token)
        onLoggedIn(res.token)
      }
    } catch (error) {
      alert(error.message || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-panel">
        <div className="auth-copy">
          <span className="eyebrow small">Welcome</span>
          <h1>Unlock your next favorite movie.</h1>
          <p>Personalized, intelligent recommendations for every mood, genre, and late-night watchlist.</p>
        </div>

        <form className="auth-form" onSubmit={submit}>
          <div className="switch-row">
            <button type="button" className={mode === 'login' ? 'toggle active' : 'toggle'} onClick={() => setMode('login')}>Login</button>
            <button type="button" className={mode === 'register' ? 'toggle active' : 'toggle'} onClick={() => setMode('register')}>Register</button>
          </div>

          {mode === 'register' && (
            <input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="Full name"
            />
          )}
          <input
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            placeholder="Email address"
            type="email"
          />
          <input
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            placeholder="Password"
            type="password"
          />
          <button className="primary-btn wide" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  )
}
