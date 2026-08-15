import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Recommendations(){
  const [results, setResults] = useState([])
  useEffect(()=>{
    async function load(){
      try{
        const res = await api.get('/recommendations')
        setResults(res.results || [])
      }catch(e){ console.warn(e) }
    }
    load()
  },[])

  return (
    <div>
      <h2>Recommended For You</h2>
      <div className="grid">
        {results.map(r => (
          <div key={r.movie.id} className="card">
            <img src={r.movie.poster_path ? `https://image.tmdb.org/t/p/w342${r.movie.poster_path}` : ''} alt="poster" />
            <div className="card-body">
              <h3>{r.movie.title}</h3>
              <p>Score: {r.score.toFixed(3)}</p>
              <p className="muted">{r.reason}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
