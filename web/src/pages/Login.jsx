import React, { useState } from 'react'
import api from '../api'

export default function Login({ onLogin }){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function submit(e){
    e.preventDefault()
    try{
      const res = await api.post('/auth/login', { email, password })
      if (res.token) onLogin(res.token)
    }catch(err){
      alert('Login failed')
    }
  }

  return (
    <form onSubmit={submit} className="login">
      <h2>Sign in</h2>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Sign in</button>
    </form>
  )
}
