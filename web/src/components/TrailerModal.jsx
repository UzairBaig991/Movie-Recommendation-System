import React from 'react'

export default function TrailerModal({ movie, onClose }) {
  if (!movie) return null

  const src = movie.trailerUrl
    ? movie.trailerUrl
        .replace('watch?v=', 'embed/')
        .replace('youtu.be/', 'www.youtube.com/embed/')
        .replace('&feature=share', '')
        .replace('&t=', '?start=')
    : 'https://www.youtube.com/embed/dQw4w9WgXcQ'

  return (
    <div className="modal-backdrop" onClick={onClose} aria-modal="true" role="dialog">
      <div className="trailer-modal" onClick={(event) => event.stopPropagation()}>
        <button className="close-modal" onClick={onClose} aria-label="Close trailer modal">×</button>
        <div className="modal-header">
          <span className="eyebrow small">Official trailer</span>
          <h3>{movie.title}</h3>
        </div>

        <div className="video-frame">
          <iframe
            src={src}
            title={`${movie.title} trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  )
}
