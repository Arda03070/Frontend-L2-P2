import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useLang } from '../i18n.jsx'

const links = [
  { to: '/', key: 'home', end: true, icon: 'home' },
  { to: '/projecten', key: 'projects', icon: 'code' },
  { to: '/opleiding', key: 'education', icon: 'book' },
  { to: '/ervaring', key: 'experience', icon: 'work' },
  { to: '/contact', key: 'contact', icon: 'mail' },
]

function Icon({ name }) {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  if (name === 'home') {
    return (
      <svg {...props}>
        <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" />
      </svg>
    )
  }

  if (name === 'code') {
    return (
      <svg {...props}>
        <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" />
      </svg>
    )
  }

  if (name === 'book') {
    return (
      <svg {...props}>
        <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H20v16H7.5A2.5 2.5 0 0 0 5 21.5z" />
        <path d="M5 5.5A2.5 2.5 0 0 1 7.5 8H20" />
      </svg>
    )
  }

  if (name === 'work') {
    return (
      <svg {...props}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 12h18" />
      </svg>
    )
  }

  return (
    <svg {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

function Navbar() {
  const { t, toggle } = useLang()
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const dockRef = useRef(null)
  const [pill, setPill] = useState({ x: 0, y: 0, w: 0, h: 0, ready: false })

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useLayoutEffect(() => {
    const dock = dockRef.current
    if (!dock) return

    function measure() {
      const parent = dock.closest('.navbar-collapse')
      const hidden = parent && getComputedStyle(parent).display === 'none'
      const active = dock.querySelector('.nav-link.active')

      if (hidden || !active) {
        setPill((current) => ({ ...current, ready: false }))
        return
      }

      const dockBox = dock.getBoundingClientRect()
      const box = active.getBoundingClientRect()
      setPill({
        x: box.left - dockBox.left,
        y: box.top - dockBox.top,
        w: box.width,
        h: box.height,
        ready: true,
      })
    }

    measure()
    document.fonts?.ready.then(measure).catch(() => {})
    const observer = new ResizeObserver(measure)
    observer.observe(dock)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [location.pathname, open, t])

  return (
    <header className="site-header sticky-top">
      <nav className="navbar navbar-expand-lg" aria-label="Hoofdmenu">
        <div className="container">
          <NavLink className="navbar-brand" to="/">
            ArdaCahitOzkaya
          </NavLink>
          <div className="nav-end">
            <button className="lang-switch" type="button" onClick={toggle} aria-label={t.switchTo}>
              {t.switchLabel}
            </button>
            <button
              className="navbar-toggler"
              type="button"
              aria-expanded={open}
              aria-controls="hoofdnavigatie"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="navbar-toggler-icon" />
              <span className="visually-hidden">{t.nav.menu}</span>
            </button>
          </div>
          <div
            className={`collapse navbar-collapse${open ? ' show' : ''}`}
            id="hoofdnavigatie"
          >
            <div className="nav-dock" ref={dockRef}>
              <span
                className={`nav-pill${pill.ready ? ' is-ready' : ''}`}
                style={{
                  transform: `translate(${pill.x}px, ${pill.y}px)`,
                  width: pill.w,
                  height: pill.h,
                }}
                aria-hidden="true"
              />
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                >
                  <Icon name={link.icon} />
                  {t.nav[link.key]}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
