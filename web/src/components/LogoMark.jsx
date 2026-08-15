import React from 'react';

export default function LogoMark({ compact = false }) {
  return (
    <div className={compact ? 'brand-mark compact' : 'brand-mark'} aria-label="CineMind logo">
      <svg viewBox="0 0 120 120" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="cinemindGrad" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#ff6b6b" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <rect x="10" y="20" width="100" height="80" rx="18" fill="url(#cinemindGrad)" opacity="0.18" />
        <path d="M28 82V38h20l20 24V38h18v44H66L46 58v24H28Z" fill="url(#cinemindGrad)" />
        <circle cx="85" cy="42" r="8" fill="#ffb703" />
      </svg>
    </div>
  );
}
