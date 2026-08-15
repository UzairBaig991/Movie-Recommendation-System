import React from 'react'

export default function ProfileSidebar({ open, onClose, profiles = [], activeProfile = 'Main', onChangeProfile }) {
  if (!open) return null

  return (
    <div className="profile-sidebar-backdrop" onClick={onClose}>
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
                onChangeProfile?.(profile.id)
                onClose?.()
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
  )
}
