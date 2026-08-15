import React, { useEffect, useState } from 'react'
import api from './api'

export default function App() {
  const [users, setUsers] = useState([])
  const [movies, setMovies] = useState([])
  const [tmdbId, setTmdbId] = useState('')
  const [token, setToken] = useState(localStorage.getItem('admin_token') || '')
  const [weights, setWeights] = useState(null)
  const [evalRunning, setEvalRunning] = useState(false)
  const [evalResults, setEvalResults] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        const [uRes, mRes, wRes] = await Promise.all([api.get('/admin/users'), api.get('/admin/movies'), api.get('/admin/recommender/weights')])
        setUsers(uRes.data || [])
        setMovies(mRes.data || [])
        setWeights(wRes.data.weights || null)
      } catch (err) {
        console.warn('admin fetch failed', err)
      }
    }
    load()
  }, [])

  async function addMovie() {
    if (!tmdbId) return alert('Enter TMDB id')
    try {
      const res = await api.post(`/admin/movies/${tmdbId}`)
      setMovies(prev=>[res.data, ...prev])
      setTmdbId('')
    } catch (err) {
      console.error('add movie failed', err)
      alert('Failed to add movie (check console)')
    }
  }

  function saveToken() {
    localStorage.setItem('admin_token', token);
    window.location.reload();
  }

  async function saveWeights() {
    try {
      await api.put('/admin/recommender/weights', { weights })
      alert('Weights updated')
    } catch (err) {
      console.error('update weights failed', err)
      alert('Failed to update weights')
    }
  }

  async function runEvaluation() {
    setEvalRunning(true)
    setEvalResults(null)
    try {
      const res = await api.get('/admin/recommender/evaluate')
      setEvalResults(res.data)
    } catch (err) {
      console.error('evaluation failed', err)
      alert('Evaluation failed (see console)')
    } finally {
      setEvalRunning(false)
    }
  }

  return (
    <div className="container">
      <h1>CineMind Admin</h1>
      <section>
        <h3>Admin Token</h3>
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <input value={token} onChange={e=>setToken(e.target.value)} placeholder="Paste admin JWT token" style={{flex:1}} />
          <button onClick={saveToken}>Save Token</button>
        </div>
      </section>

      <section>
        <h2>Cache TMDB Movie</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          <input value={tmdbId} onChange={e=>setTmdbId(e.target.value)} placeholder="TMDB movie id" />
          <button onClick={addMovie}>Cache</button>
        </div>
      </section>

      <section>
        <h2>Recommender Settings</h2>
        {weights ? (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <label>Content: <input type="number" step="0.01" value={weights.content} onChange={e=>setWeights({...weights, content: Number(e.target.value)})} /></label>
            <label>Item: <input type="number" step="0.01" value={weights.item} onChange={e=>setWeights({...weights, item: Number(e.target.value)})} /></label>
            <label>Collaborative: <input type="number" step="0.01" value={weights.collaborative} onChange={e=>setWeights({...weights, collaborative: Number(e.target.value)})} /></label>
            <label>Popularity: <input type="number" step="0.01" value={weights.popularity} onChange={e=>setWeights({...weights, popularity: Number(e.target.value)})} /></label>
            <button onClick={saveWeights}>Save</button>
          </div>
        ) : (
          <p>Loading settings...</p>
        )}
      </section>

      <section>
        <h2>Cached Movies</h2>
        {movies.length === 0 ? (
          <p>No movies cached yet.</p>
        ) : (
          <ul>
            {movies.map(m => (
              <li key={m._id}>{m.title} ({m.releaseDate}) — {m.tmdbId}</li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>Recommender Evaluation</h2>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
          <button onClick={runEvaluation} disabled={evalRunning}>{evalRunning ? 'Running…' : 'Run Evaluation'}</button>
          <small>Runs the hybrid recommender for a sample user and returns explainable component scores.</small>
        </div>
        {evalResults ? (
          <div>
            <h4>Weights</h4>
            <pre style={{ background:'#f4f4f4', padding:8 }}>{JSON.stringify(evalResults.weights,null,2)}</pre>
            <h4>Top Results for {evalResults.user?.email}</h4>
            <ol>
              {evalResults.results.map(r => (
                <li key={r.id} style={{ marginBottom: 10 }}>
                  <strong>{r.movie.title}</strong> — score: {(r.score||0).toFixed(3)}
                  <div style={{ fontSize: 12, color: '#444' }}>
                    components: content={(r.components.content||0).toFixed(3)}, item={(r.components.item||0).toFixed(3)}, collaborative={(r.components.collaborative||0).toFixed(3)}, popularity={(r.components.popularity||0).toFixed(3)}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ) : evalRunning ? (
          <p>Running evaluation…</p>
        ) : null}
      </section>

      <section>
        <h2>Users</h2>
        {users.length === 0 ? (
          <p>No users loaded</p>
        ) : (
          <ul>
            {users.map(u => (
              <li key={u._id}>{u.name} — {u.email} — {u.role}</li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
