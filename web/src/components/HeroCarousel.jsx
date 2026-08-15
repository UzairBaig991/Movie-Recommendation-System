import React, { useEffect, useState } from 'react';

const slides = [
  {
    title: 'Midnight City',
    subtitle: 'Sci‑Fi • Thriller • Mystery',
    description: 'Discover dark futures, smart twists, and cinematic stories crafted for your next movie night.',
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1600&q=80',
    accent: '#ff6b6b',
    trailerUrl: 'https://www.youtube.com/watch?v=Way9Dexny3w'
  },
  {
    title: 'Love in Motion',
    subtitle: 'Romance • Drama • Feel-good',
    description: 'Warm stories, emotional arcs, and unforgettable romance picks designed for a perfect evening.',
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1600&q=80',
    accent: '#8b5cf6',
    trailerUrl: 'https://www.youtube.com/watch?v=Q6iK6DjV_HY'
  },
  {
    title: 'Action Pulse',
    subtitle: 'Action • Adventure • Blockbusters',
    description: 'High-energy, adrenaline-filled movies with stunning visuals and pulse-racing suspense.',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1600&q=80',
    accent: '#10b981',
    trailerUrl: 'https://www.youtube.com/watch?v=YoHD9XEInc0'
  }
];

export default function HeroCarousel({ onExplore, onPlay }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[active];

  return (
    <section className="hero-carousel">
      <div
        className="hero-slide"
        style={{
          backgroundImage: `linear-gradient(120deg, rgba(8,10,18,0.55), rgba(8,10,18,0.2)), url(${slide.image})`
        }}
      >
        <div className="hero-slide-content">
          <span className="eyebrow">CineMind Spotlight</span>
          <h1>{slide.title}</h1>
          <p className="hero-subtitle">{slide.subtitle}</p>
          <p className="hero-description">{slide.description}</p>

          <div className="hero-actions">
            <button className="primary-btn" onClick={() => onPlay ? onPlay(slide) : onExplore?.()}>
              ▶ Play now
            </button>
            <button className="ghost-btn" onClick={() => onPlay ? onPlay(slide) : onExplore?.()}>
              Watch trailer
            </button>
          </div>

          <div className="stats-row">
            <div><strong>18K+</strong><span>titles</span></div>
            <div><strong>96%</strong><span>match rate</span></div>
            <div><strong>4.8/5</strong><span>user love</span></div>
          </div>
        </div>

        <div className="hero-side-card" style={{ borderColor: `${slide.accent}66` }}>
          <div className="hero-side-badge" style={{ background: slide.accent }}>Top 10</div>
          <h3>Now Trending</h3>
          <div className="hero-side-row">
            <span>4.9</span>
            <small>Audience score</small>
          </div>
          <div className="hero-side-row">
            <span>2h 14m</span>
            <small>Runtime</small>
          </div>
        </div>
      </div>

      <div className="hero-dots" aria-label="Hero slide navigation">
        {slides.map((item, index) => (
          <button
            key={item.title}
            className={index === active ? 'dot active' : 'dot'}
            onClick={() => setActive(index)}
            aria-label={`Show slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
