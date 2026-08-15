import React, { useState, useEffect } from 'react'
import api from './api'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import RecommendationsPage from './pages/RecommendationsPage'
import Auth from './pages/Auth'
import Profile from './pages/Profile'

const profiles = [
  { id: 'Main', label: 'Main', accent: 'CM' },
  { id: 'Kids', label: 'Kids', accent: 'K' },
  { id: 'Sci-Fi', label: 'Sci-Fi', accent: 'SF' },
  { id: 'Drama', label: 'Drama', accent: 'DR' }
]

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [route, setRoute] = useState('home')
  const [profileOpen, setProfileOpen] = useState(false)
  const [activeProfile, setActiveProfile] = useState('Main')

  useEffect(() => {
    api.setToken(token)
  }, [token])

  function handleLogout() {
    localStorage.removeItem('token')
    setToken('')
    setRoute('home')
  }

  return (
    <div className="app-shell">
      <Navbar
        route={route}
        setRoute={setRoute}
        token={token}
        onLogout={handleLogout}
        onProfileClick={() => setProfileOpen(true)}
        profileName={activeProfile}
        profiles={profiles}
        onChangeProfile={setActiveProfile}
      />

      <main className="page-shell">
        {route === 'home' && <LandingPage onExplore={() => setRoute(token ? 'discover' : 'login')} activeProfile={activeProfile} onProfileChange={setActiveProfile} />}
        {route === 'discover' && <Dashboard token={token} />}
        {route === 'favorites' && <Dashboard token={token} />}
        {route === 'recommendations' && <RecommendationsPage token={token} />}
        {route === 'login' && <Auth onLoggedIn={(newToken) => { setToken(newToken); localStorage.setItem('token', newToken); setRoute('discover') }} />}
        {route === 'profile' && <Profile />}
      </main>

      {profileOpen && (
        <div className="profile-sidebar-backdrop" onClick={() => setProfileOpen(false)}>
          <aside className="profile-sidebar" onClick={(event) => event.stopPropagation()}>
            <div className="profile-sidebar-header">
              <div className="avatar large">{profiles.find((profile) => profile.id === activeProfile)?.accent || 'CM'}</div>
              <div>
                <h3>{activeProfile}</h3>
                <span>Premium plan</span>
              </div>
            </div>
            <div className="profile-menu-list">
              {profiles.map((profile) => (
                <button
                  key={profile.id}
                  className={profile.id === activeProfile ? 'profile-menu-item active-profile' : 'profile-menu-item'}
                  onClick={() => {
                    setActiveProfile(profile.id)
                    setProfileOpen(false)
                  }}
                >
                  <span className="profile-mini-avatar">{profile.accent}</span>
                  {profile.label}
                </button>
              ))}
              <button className="profile-menu-item">Manage profiles</button>
              <button className="profile-menu-item">Account</button>
              <button className="profile-menu-item">Help center</button>
              <button className="profile-menu-item danger">Sign out</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
