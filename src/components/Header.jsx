import { useState, useEffect } from 'react'

function Header({ title, subtitle, isOnline, onToggleOnline }) {
  const [time, setTime] = useState(new Date())
  const [glitch, setGlitch] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitch(true)
      setTimeout(() => setGlitch(false), 100)
    }, 8000 + Math.random() * 4000)
    return () => clearInterval(glitchInterval)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <header className="header" data-glitch={glitch}>
      <div className="header-left">
        <div className="logo-group">
          <span className="logo-icon" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="2" y="2" width="28" height="28" rx="6" stroke="currentColor" strokeWidth="2"/>
              <path d="M8 16L14 22L24 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="16" cy="16" r="5" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
            </svg>
          </span>
          <div className="logo-text">
            <h1 className={glitch ? 'glitch' : ''} data-text={title}>{title}</h1>
            <span className="subtitle">{subtitle}</span>
          </div>
        </div>
        <div className="divider-vertical" aria-hidden="true" />
      </div>

      <div className="header-center">
        <div className="status-group">
          <div className={`status-indicator ${isOnline ? 'online' : 'offline'}`} role="status" aria-live="polite">
            <span className="status-dot" aria-hidden="true" />
            <span className="status-text">{isOnline ? 'ONLINE' : 'OFFLINE'}</span>
            <span className="status-pulse" aria-hidden="true" />
          </div>
          <button
            className="toggle-btn"
            onClick={() => onToggleOnline(!isOnline)}
            aria-label={isOnline ? 'Go offline' : 'Go online'}
            disabled={glitch}
          >
            <span className="btn-text">{isOnline ? 'DISCONNECT' : 'CONNECT'}</span>
            <span className="btn-arrow" aria-hidden="true">▶</span>
          </button>
        </div>
      </div>

      <div className="header-right">
        <div className="sys-time" aria-label="System time">
          <span className="time-label">SYS TIME</span>
          <span className="time-value">{formatTime(time)}</span>
        </div>
        <div className="sys-date" aria-label="System date">
          <span className="date-label">DATE</span>
          <span className="date-value">{formatDate(time)}</span>
        </div>
        <div className="divider-vertical" aria-hidden="true" />
        <div className="version-badge" aria-label="Version">
          <span className="ver-label">BUILD</span>
          <span className="ver-value">3.7.2-rc1</span>
        </div>
      </div>
    </header>
  )
}

export default Header