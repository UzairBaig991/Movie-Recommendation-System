import React, { useState } from 'react'
import LogoMark from './LogoMark'

export default function Navbar({ route, setRoute, token, onLogout, onProfileClick, profileName = 'Main', profiles = [], onChangeProfile }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { key: 'home', label: 'Home' },
    { key: 'discover', label: 'Discover' },
    { key: 'favorites', label: 'My List' },
    { key: 'recommendations', label: 'For You' }
  ]

  return (
    <header className="topbar">
      <div className="brand-wrap">
        <LogoMark />
        <div>
          <div className="brand-name">CineMind</div>
          <div className="brand-tag">Smart movie discovery</div>
        </div>
      </div>

      <nav className="nav">
        {navItems.map(item => (
          <button
            key={item.key}
            className={route === item.key ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setRoute(item.key)}
          >
            {item.label}
          </button>
        ))}

        <div className="nav-dropdown-wrap">
          <button className="nav-btn dropdown-trigger" onClick={() => setMenuOpen(!menuOpen)}>
            Browse ▾
          </button>

          {menuOpen && (
            <div className="nav-dropdown">
              <button onClick={() => { setRoute('discover'); setMenuOpen(false) }}>Discover</button>
              <button onClick={() => { setRoute('favorites'); setMenuOpen(false) }}>My List</button>
              <button onClick={() => { setRoute('recommendations'); setMenuOpen(false) }}>For You</button>
              <button onClick={() => { setRoute('home'); setMenuOpen(false) }}>Home</button>
            </div>
          )}
        </div>
      </nav>

      <div className="top-actions">
        {!token ? (
          <button className="primary-btn" onClick={() => setRoute('login')}>Sign in</button>
        ) : (
          <>
            <div className="header-profile-switcher">
              <button className="ghost-btn profile-pill" onClick={onProfileClick || (() => setRoute('profile'))}>
                <span className="profile-mini-avatar small">{profileName.slice(0, 2).toUpperCase()}</span>
                {profileName}
              </button>
              {profiles.length > 1 && (
                <div className="mini-profile-menu">
                  {profiles.map((profile) => (
                    <button key={profile.id} onClick={() => onChangeProfile?.(profile.id)} className={profile.id === profileName ? 'active' : ''}>
                      <span className="profile-mini-avatar tiny">{profile.accent}</span>
                      {profile.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button className="ghost-btn danger" onClick={onLogout}>Logout</button>
          </>
        )}
      </div>
    </header>
  )
}
