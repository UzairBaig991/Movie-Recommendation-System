import React, { useEffect, useState } from 'react'
import api from '../api'
import MovieCard from '../components/MovieCard'

export default function Dashboard({ token }) {
  const [popular, setPopular] = useState([])
  const [recommendations, setRecommendations] = useState([])

  useEffect(() => {
    async function load() {
      try {
        const [popularRes, recRes] = await Promise.all([
          api.get('/movies/popular'),
          token ? api.get('/recommendations') : Promise.resolve({ results: [] })
        ])
        setPopular((popularRes.results || []).slice(0, 5))
        setRecommendations((recRes.results || []).slice(0, 4))
      } catch (error) {
        console.warn('dashboard load failed', error)
      }
    }
    load()
  }, [token])

  return (
    <div className="dashboard-shell">
      <section className="overview-panel">
        <div>
          <span className="eyebrow small">Welcome back</span>
          <h2>Movies tailored to your vibe</h2>
        </div>
        <button className="primary-btn">Update preferences</button>
      </section>

      <div className="two-column">
        <section className="panel">
          <h3>Popular now</h3>
          <div className="mini-list">
            {popular.map(movie => (
              <div key={movie.id} className="mini-row">
                <img src={movie.poster_path ? `https://image.tmdb.org/t/p/w200${movie.poster_path}` : ''} alt={movie.title} />
                <div>
                  <strong>{movie.title}</strong>
                  <small>{movie.release_date}</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <h3>Recommended for you</h3>
          <div className="mini-list">
            {recommendations.length > 0 ? recommendations.map((item, index) => (
              <div key={item.movie.id || index} className="mini-row">
                <img src={item.movie.poster_path ? `https://image.tmdb.org/t/p/w200${item.movie.poster_path}` : ''} alt={item.movie.title} />
                <div>
                  <strong>{item.movie.title}</strong>
                  <small>{item.reason}</small>
                </div>
              </div>
            )) : <p className="muted">Sign in to see your personalized picks.</p>}
          </div>
        </section>
      </div>

      <section className="panel">
        <h3>Pick of the day</h3>
        <div className="movie-grid compact">
          {(popular.length ? popular : [
            { id: 101, title: 'The Creator', release_date: '2023', vote_average: 7.2, poster_path: '/vBZ0qva1KdotZ4baG6x7Qn3Scre.jpg' }
          ]).map(movie => <MovieCard key={movie.id} movie={movie} subtitle="Top pick" accent="#10b981" />)}
        </div>
      </section>
    </div>
  )
}
