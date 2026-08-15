import React from 'react'

export default function SearchFilterBar({ query, setQuery, filter, setFilter, sort, setSort, counts }) {
  return (
    <div className="filter-panel">
      <div className="search-box">
        <span>⌕</span>
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search titles, genres, mood..."
          aria-label="Search movie catalog"
        />
      </div>

      <div className="filter-row">
        <select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter by category">
          <option value="all">All</option>
          <option value="trending">Trending</option>
          <option value="bollywood">Bollywood</option>
          <option value="hollywood">Hollywood</option>
          <option value="anime">Anime</option>
          <option value="action">Action</option>
          <option value="drama">Drama</option>
        </select>

        <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort results">
          <option value="popular">Popular</option>
          <option value="rating">Top rated</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      <div className="filter-counts">
        <span>{counts.total} titles</span>
        <span>{counts.trending} trending</span>
        <span>{counts.new} fresh</span>
      </div>
    </div>
  )
}
