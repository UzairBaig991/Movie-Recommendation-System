import React from 'react'

export default function MovieCard({ movie, subtitle, accent, onOpenTrailer, onSelect }) {
  const image = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=500&q=80'

  function handleClick() {
    if (onSelect) onSelect(movie)
  }

  return (
    <article className="movie-card" onClick={handleClick} role="button" tabIndex={0} onKeyDown={(event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        handleClick()
      }
    }}>
      <div className="movie-poster-wrap">
        <img src={image} alt={movie.title} className="movie-poster" />
        <div className="movie-badge" style={{ background: accent || '#ff6b6b' }}>{subtitle || 'Featured'}</div>
        {onOpenTrailer && (
          <button className="trailer-chip" onClick={(event) => {
            event.stopPropagation()
            onOpenTrailer(movie)
          }}>
            ▶ Trailer
          </button>
        )}
      </div>
      <div className="movie-info">
        <h4>{movie.title}</h4>
        <div className="movie-meta">
          <span>{movie.release_date || '2024'}</span>
          <span>{movie.vote_average ? `${movie.vote_average.toFixed(1)} ★` : 'New'}</span>
        </div>
      </div>
    </article>
  )
}
