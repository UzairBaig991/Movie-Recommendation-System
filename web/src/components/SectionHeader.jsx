import React from 'react'

export default function SectionHeader({ label, title, action }) {
  return (
    <div className="section-header">
      <div>
        <span className="eyebrow small">{label}</span>
        <h2>{title}</h2>
      </div>
      {action ? <button className="ghost-btn">{action}</button> : null}
    </div>
  )
}
