import React, { useMemo, useRef, useState } from 'react'
import HeroCarousel from '../components/HeroCarousel'
import SectionHeader from '../components/SectionHeader'
import MovieCard from '../components/MovieCard'
import SearchFilterBar from '../components/SearchFilterBar'
import TrailerModal from '../components/TrailerModal'
import ProfileSidebar from '../components/ProfileSidebar'

const trending = [
  { id: 1, title: 'Dune: Part Two', release_date: '2024', vote_average: 8.6, poster_path: '/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg', trailerUrl: 'https://www.youtube.com/watch?v=Way9Dexny3w', genre: 'action', category: 'trending', overview: 'Paul Atreides must navigate a dangerous desert planet while confronting betrayal and destiny.' },
  { id: 2, title: 'The Batman', release_date: '2022', vote_average: 8.0, poster_path: '/74xTEgt7R36Fpooo50r9T25onhq.jpg', trailerUrl: 'https://www.youtube.com/watch?v=mqqft2x_Aa4', genre: 'drama', category: 'trending', overview: 'A detective story lit with noir energy as Gotham’s masked vigilante hunts a serial killer.' },
  { id: 3, title: 'Spider-Man: Across the Spider-Verse', release_date: '2023', vote_average: 8.4, poster_path: '/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg', trailerUrl: 'https://www.youtube.com/watch?v=shW9i6k8cB0', genre: 'action', category: 'trending', overview: 'Miles Morales leaps through a multiverse of Spider-heroes and must protect the fragile balance.' },
  { id: 4, title: 'Inside Out 2', release_date: '2024', vote_average: 7.9, poster_path: '/vpnVM9B6NMmQpWeZvz8RnQWsevc.jpg', trailerUrl: 'https://www.youtube.com/watch?v=LEjhY15eCx0', genre: 'drama', category: 'trending', overview: 'Joy and the rest of Riley’s emotions navigate a new chapter of adolescence and emotional complexity.' },
  { id: 5, title: 'Interstellar', release_date: '2014', vote_average: 8.7, poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', trailerUrl: 'https://www.youtube.com/watch?v=zSWdZVtXT7E', genre: 'drama', category: 'trending', overview: 'A team of explorers travel through a wormhole in search of a new home for humanity.' },
  { id: 6, title: 'The Matrix', release_date: '1999', vote_average: 8.7, poster_path: '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', trailerUrl: 'https://www.youtube.com/watch?v=vKQi3bBA1y8', genre: 'action', category: 'trending', overview: 'A hacker discovers a hidden world of reality and rebellion against intelligent machines.' }
]

const bollywood = [
  { id: 7, title: '3 Idiots', release_date: '2009', vote_average: 8.4, poster_path: '/66A9MqXOyVFCssoloscw79z8T4I.jpg', trailerUrl: 'https://www.youtube.com/watch?v=xvszmYbZOnU', genre: 'drama', category: 'bollywood', overview: 'Three students challenge the system and discover what success truly means.' },
  { id: 8, title: 'DDLJ', release_date: '1995', vote_average: 8.1, poster_path: '/9O7qFhfPgM8iQq6CKhtFQ0TVg6W.jpg', trailerUrl: 'https://www.youtube.com/watch?v=7QoV2D8FrCk', genre: 'drama', category: 'bollywood', overview: 'A timeless romance about love, family, and the emotional pull of home and responsibility.' },
  { id: 9, title: 'Kabir Singh', release_date: '2019', vote_average: 7.7, poster_path: '/uKj6FanC9mMttT8kRPV8lUBRlfh.jpg', trailerUrl: 'https://www.youtube.com/watch?v=0lZbV0jF-7Q', genre: 'drama', category: 'bollywood', overview: 'A brilliant but reckless surgeon spirals into self-destruction and emotional chaos.' },
  { id: 10, title: 'Gully Boy', release_date: '2019', vote_average: 8.2, poster_path: '/yE5d3BUhE71pVG6QvD5QB5cCaQY.jpg', trailerUrl: 'https://www.youtube.com/watch?v=JfbVXq3xFWQ', genre: 'drama', category: 'bollywood', overview: 'A street rapper finds a voice that speaks to the hopes and struggles of his community.' }
]

const hollywood = [
  { id: 11, title: 'Inception', release_date: '2010', vote_average: 8.8, poster_path: '/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg', trailerUrl: 'https://www.youtube.com/watch?v=YoHD9XEInc0', genre: 'action', category: 'hollywood', overview: 'A thief enters dreams to plant an idea and must outsmart the architecture of the subconscious.' },
  { id: 12, title: 'Avatar', release_date: '2009', vote_average: 7.9, poster_path: '/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg', trailerUrl: 'https://www.youtube.com/watch?v=5PSNL1qE6VY', genre: 'action', category: 'hollywood', overview: 'A marine enters Pandora and becomes entangled in a struggle between worlds and identities.' },
  { id: 13, title: 'The Dark Knight', release_date: '2008', vote_average: 9.0, poster_path: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg', trailerUrl: 'https://www.youtube.com/watch?v=EXeTwQWrcwY', genre: 'action', category: 'hollywood', overview: 'Batman brings justice to Gotham while chaos erupts from a criminal mastermind’s plan.' },
  { id: 14, title: 'Arrival', release_date: '2016', vote_average: 7.9, poster_path: '/gZ8WvVAKMrmHFf3LdJSeL6P7TQb.jpg', trailerUrl: 'https://www.youtube.com/watch?v=tFMo3UJ4B4g', genre: 'drama', category: 'hollywood', overview: 'A linguist races to understand alien visitors whose arrival changes humanity forever.' }
]

const anime = [
  { id: 15, title: 'Your Name', release_date: '2016', vote_average: 8.5, poster_path: '/xq1Ugd62d23K2knRUx6xxuALTZB.jpg', trailerUrl: 'https://www.youtube.com/watch?v=xU47nhruN-Q', genre: 'drama', category: 'anime', overview: 'Two teenagers begin swapping bodies and discover a connection that spans years and oceans.' },
  { id: 16, title: 'Spirited Away', release_date: '2001', vote_average: 8.6, poster_path: '/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg', trailerUrl: 'https://www.youtube.com/watch?v=ByXuk9QqQkk', genre: 'drama', category: 'anime', overview: 'A girl enters a magical bathhouse world and must find her way home through courage and wonder.' },
  { id: 17, title: 'Princess Mononoke', release_date: '1997', vote_average: 8.3, poster_path: '/6pTqSq0zYIWcs8AK4M9XTMXWEA0.jpg', trailerUrl: 'https://www.youtube.com/watch?v=4OiMOHRDs14', genre: 'action', category: 'anime', overview: 'A prince is pulled into a struggle between forest gods, villagers, and industrial ambition.' },
  { id: 18, title: 'Weathering With You', release_date: '2019', vote_average: 8.1, poster_path: '/qgrqYY9hy3V7Tge1P6eZEpQvFhO.jpg', trailerUrl: 'https://www.youtube.com/watch?v=Q6iK6DjV_HY', genre: 'drama', category: 'anime', overview: 'A teen with a special gift searches for a way to stop the rain that threatens his city.' }
]

const allMovies = [...trending, ...bollywood, ...hollywood, ...anime]
const myList = trending.slice(0, 5)
const newReleases = [...hollywood.slice(0, 3), ...anime.slice(0, 2)]

function MovieRow({ title, subtitle, movies, onSelect, onTrailer, onPreview, accent = '#ff6b6b' }) {
  const rowRef = useRef(null)
  const autoScrollRef = useRef(null)

  const scrollRow = (direction) => {
    rowRef.current?.scrollBy({ left: direction * 320, behavior: 'smooth' })
  }

  const startAutoscroll = () => {
    if (!rowRef.current || autoScrollRef.current) return
    autoScrollRef.current = setInterval(() => {
      if (!rowRef.current) return
      const { scrollWidth, clientWidth, scrollLeft } = rowRef.current
      const maxScroll = scrollWidth - clientWidth
      if (scrollLeft >= maxScroll - 4) {
        rowRef.current.scrollTo({ left: 0, behavior: 'smooth' })
        return
      }
      rowRef.current.scrollBy({ left: 1.4, behavior: 'auto' })
    }, 22)
  }

  const stopAutoscroll = () => {
    if (autoScrollRef.current) {
      clearInterval(autoScrollRef.current)
      autoScrollRef.current = null
    }
  }

  React.useEffect(() => () => stopAutoscroll(), [])

  return (
    <section className="content-section">
      <SectionHeader label={title} title={subtitle} action="Explore" />
      <div className="movie-row-shell">
        <button className="row-arrow left" onClick={() => scrollRow(-1)} aria-label="Scroll left">‹</button>
        <div
          className="movie-row-strip"
          ref={rowRef}
          onMouseEnter={startAutoscroll}
          onMouseLeave={stopAutoscroll}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="movie-row-item"
              onMouseEnter={() => onPreview?.(movie)}
              onMouseLeave={() => onPreview?.(null)}
            >
              <MovieCard
                movie={movie}
                subtitle={title}
                accent={accent}
                onOpenTrailer={onTrailer}
                onSelect={onSelect}
              />
            </div>
          ))}
        </div>
        <button className="row-arrow right" onClick={() => scrollRow(1)} aria-label="Scroll right">›</button>
      </div>
    </section>
  )
}

export default function LandingPage({ onExplore, activeProfile = 'Main', onProfileChange }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('popular')
  const [activeTrailer, setActiveTrailer] = useState(null)
  const [selectedMovie, setSelectedMovie] = useState(trending[0])
  const [previewMovie, setPreviewMovie] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false)

  const filteredMovies = useMemo(() => {
    const term = query.trim().toLowerCase()
    let next = allMovies.filter((movie) => {
      const matchesQuery = !term || movie.title.toLowerCase().includes(term) || movie.genre.toLowerCase().includes(term) || movie.category.toLowerCase().includes(term)
      const matchesFilter = filter === 'all' || movie.category === filter || movie.genre === filter
      return matchesQuery && matchesFilter
    })

    next = next.sort((a, b) => {
      if (sort === 'rating') return (b.vote_average || 0) - (a.vote_average || 0)
      if (sort === 'newest') return Number(b.release_date || 0) - Number(a.release_date || 0)
      return (b.vote_average || 0) - (a.vote_average || 0)
    })

    return next
  }, [query, filter, sort])

  const counts = {
    total: allMovies.length,
    trending: allMovies.filter((movie) => movie.category === 'trending').length,
    new: allMovies.filter((movie) => Number(movie.release_date) >= 2023).length
  }

  const heroMovie = filteredMovies[0] || trending[0]

  return (
    <div className="landing-page">
      <HeroCarousel onExplore={onExplore} onPlay={(movie) => setActiveTrailer(movie || heroMovie)} />

      {query && (
        <div className="search-overlay">
          <div className="search-overlay-panel">
            <div className="search-overlay-header">
              <h3>Search results</h3>
              <button className="ghost-btn" onClick={() => setQuery('')}>Clear</button>
            </div>
            <div className="search-result-grid">
              {filteredMovies.length ? filteredMovies.slice(0, 8).map((movie) => (
                <button key={movie.id} className="search-result-item" onClick={() => { setSelectedMovie(movie); setQuery('') }}>
                  <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt={movie.title} />
                  <div>
                    <strong>{movie.title}</strong>
                    <span>{movie.category}</span>
                  </div>
                </button>
              )) : <div className="empty-state">No matching titles found.</div>}
            </div>
          </div>
        </div>
      )}

      <section className="content-section">
        <SearchFilterBar
          query={query}
          setQuery={setQuery}
          filter={filter}
          setFilter={setFilter}
          sort={sort}
          setSort={setSort}
          counts={counts}
        />
      </section>

      <section className="content-section top-banner-section">
        <div className="top-banner" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,10,18,0.82), rgba(8,10,18,0.1)), url(https://image.tmdb.org/t/p/original${heroMovie.poster_path})` }}>
          <div className="top-banner-copy">
            <span className="eyebrow small">Featured tonight</span>
            <h1>{heroMovie.title}</h1>
            <p>{heroMovie.overview}</p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => setSelectedMovie(heroMovie)}>▶ Play</button>
              <button className="ghost-btn" onClick={() => setActiveTrailer(heroMovie)}>More info</button>
            </div>
          </div>
        </div>
      </section>

      <MovieRow
        title="My List"
        subtitle="Continue watching"
        movies={myList}
        onSelect={setSelectedMovie}
        onTrailer={setActiveTrailer}
        onPreview={setPreviewMovie}
        accent="#ff6b6b"
      />

      <MovieRow
        title="Trending"
        subtitle="Popular right now"
        movies={filteredMovies.slice(0, 6)}
        onSelect={setSelectedMovie}
        onTrailer={setActiveTrailer}
        onPreview={setPreviewMovie}
        accent="#ff6b6b"
      />

      <MovieRow
        title="New Releases"
        subtitle="Fresh on the platform"
        movies={newReleases}
        onSelect={setSelectedMovie}
        onTrailer={setActiveTrailer}
        onPreview={setPreviewMovie}
        accent="#10b981"
      />

      {selectedMovie && (
        <div className="movie-detail-overlay" onClick={() => setSelectedMovie(null)}>
          <aside className="movie-detail-modal" onClick={(event) => event.stopPropagation()}>
            <button className="close-drawer" onClick={() => setSelectedMovie(null)} aria-label="Close details">×</button>
            <div className="detail-hero" style={{ backgroundImage: `linear-gradient(180deg, rgba(7,11,20,0.1), rgba(7,11,20,0.9)), url(https://image.tmdb.org/t/p/original${selectedMovie.poster_path})` }}>
              <div className="detail-hero-copy">
                <span className="eyebrow small">{selectedMovie.category}</span>
                <h3>{selectedMovie.title}</h3>
                <div className="detail-meta-row">
                  <span>{selectedMovie.release_date}</span>
                  <span>{selectedMovie.vote_average?.toFixed(1)} ★</span>
                  <span>{selectedMovie.genre}</span>
                  <span>2h 12m</span>
                </div>
                <div className="detail-actions">
                  <button className="primary-btn" onClick={() => setActiveTrailer(selectedMovie)}>▶ Play trailer</button>
                  <button className="ghost-btn" onClick={() => setSelectedMovie(null)}>+ My List</button>
                </div>
              </div>
            </div>
            <div className="detail-copy">
              <div className="detail-section">
                <h4>Overview</h4>
                <p>{selectedMovie.overview}</p>
              </div>
              <div className="detail-section">
                <h4>Cast</h4>
                <div className="cast-row">
                  <span>Timothée Chalamet</span>
                  <span>Zendaya</span>
                  <span>Rebecca Ferguson</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}

      {previewMovie && (
        <div className="hover-preview" onMouseLeave={() => setPreviewMovie(null)}>
          <div className="hover-preview-video">
            <iframe
              src={previewMovie.trailerUrl?.replace('watch?v=', 'embed/').replace('&feature=share', '')}
              title={`${previewMovie.title} preview`}
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
          <div className="hover-preview-body">
            <h4>{previewMovie.title}</h4>
            <p>{previewMovie.overview}</p>
          </div>
        </div>
      )}

      <ProfileSidebar
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        profiles={[
          { id: 'Main', label: 'Main', accent: 'CM' },
          { id: 'Kids', label: 'Kids', accent: 'K' },
          { id: 'Sci-Fi', label: 'Sci-Fi', accent: 'SF' },
          { id: 'Drama', label: 'Drama', accent: 'DR' }
        ]}
        activeProfile={activeProfile}
        onChangeProfile={(profileId) => {
          onProfileChange?.(profileId)
          setProfileOpen(false)
        }}
      />
      <TrailerModal movie={activeTrailer} onClose={() => setActiveTrailer(null)} />
    </div>
  )
}
