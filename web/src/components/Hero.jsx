import React from 'react'

export default function Hero({ onExplore }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">AI-powered movie guidance</span>
        <h1>Find the perfect movie for your mood.</h1>
        <p>
          Personalized recommendations for blockbusters, animated gems, hidden favorites, and feel-good classics.
        </p>
        <div className="hero-actions">
          <button className="primary-btn" onClick={onExplore}>Explore picks</button>
          <button className="ghost-btn">Watch trailer</button>
        </div>
        <div className="stats-row">
          <div><strong>18K+</strong><span>titles</span></div>
          <div><strong>96%</strong><span>match rate</span></div>
          <div><strong>4.8/5</strong><span>user love</span></div>
        </div>
      </div>
      <div className="hero-poster">
        <div className="poster-card large">
          <div className="poster-overlay"></div>
          <div className="poster-badges">
            <span>Trending</span>
            <span>Top 10</span>
          </div>
          <div className="poster-meta">
            <h3>Movie Night</h3>
            <p>Action • Drama • Sci-Fi</p>
          </div>
        </div>
      </div>
    </section>
  )
}
