import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Home(){
  const [popular, setPopular] = useState([])
  useEffect(()=>{
    async function load(){
      try{
        const res = await api.get('/movies/popular')
        setPopular(res.results || [])
      }catch(e){ console.warn(e) }
    }
    load()
  },[])

  return (
    <div>
      <h2>Popular Right Now</h2>
      <div className="grid">
        {popular.map(m => (
          <div key={m.id} className="card">
            <img src={m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : ''} alt="poster" />
            <div className="card-body">
              <h3>{m.title}</h3>
              <p>{m.release_date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
