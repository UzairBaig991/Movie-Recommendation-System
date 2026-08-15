import React from 'react'

export default function Profile() {
  return (
    <div className="profile-panel panel">
      <h3>Profile</h3>
      <div className="profile-grid">
        <div className="avatar">CM</div>
        <div>
          <h4>Movie lover</h4>
          <p className="muted">Favorite genres: Animation, Sci-Fi, Thrillers</p>
          <p className="muted">Watch streak: 12 days</p>
        </div>
      </div>
      <div className="chip-row">
        <span>Action</span>
        <span>Adventure</span>
        <span>Animation</span>
        <span>Drama</span>
      </div>
    </div>
  )
}
