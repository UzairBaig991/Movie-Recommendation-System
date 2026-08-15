import React, { useEffect, useState } from 'react'
import api from '../api'

export default function RecommendationsPage({ token }) {
  const [recs, setRecs] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!token) return
    async function load() {
      setLoading(true)
      try {
        const res = await api.get('/recommendations')
        setRecs(res.results || [])
      } catch (error) {
        console.warn('recommendations failed', error)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [token])

  if (!token) {
    return <div className="panel empty-state">Sign in to see personalized recommendations.</div>
  }

  return (
    <div className="recommend-panel">
      <h2>Your recommendation feed</h2>
      {loading ? <p>Finding movie matches...</p> : (
        <div className="movie-grid">
          {recs.map((item, idx) => (
            <article key={idx} className="movie-card featured">
              <img src={item.movie.poster_path ? `https://image.tmdb.org/t/p/w500${item.movie.poster_path}` : ''} alt={item.movie.title} />
              <div className="movie-info">
                <h4>{item.movie.title}</h4>
                <p className="muted">{item.reason}</p>
                <div className="movie-meta">
                  <span>{item.movie.release_date}</span>
                  <span>{(item.score || 0).toFixed(3)} score</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
