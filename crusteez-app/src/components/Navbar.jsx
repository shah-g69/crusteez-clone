import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { path: '/', label: 'HOME' },
    { path: '/about', label: 'ABOUT US' },
    { path: '/menu', label: 'MENU' },
    { path: '/catering', label: 'CATERING & EVENTS' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-ink/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>

          {/* Logo — far left */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', flexShrink: 0 }}>
            <span className="dial" style={{ width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ width: '14px', height: '14px', borderRadius: '50%', backgroundColor: '#1A1410' }}></span>
            </span>
            <span className="font-display" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#E84D2F' }}>Crusteez</span>
          </Link>

          {/* Nav links — center */}
          <div className="hidden lg:flex" style={{ display: 'flex', alignItems: 'center', gap: '2rem', flex: 1, justifyContent: 'center' }}>
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="font-display"
                style={{
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.2s',
                  color: location.pathname === link.path ? '#E84D2F' : 'rgba(255,247,232,0.8)',
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Search + ORDER NOW — far right */}
          <div className="hidden md:flex" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexShrink: 0 }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: 'rgba(255,247,232,0.7)' }} aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <Link
              to="/menu"
              className="font-display"
              style={{
                display: 'inline-block',
                fontWeight: 700,
                fontSize: '0.875rem',
                border: '2px solid rgba(255,247,232,0.3)',
                color: '#FFF7E8',
                padding: '10px 24px',
                borderRadius: '9999px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                transition: 'all 0.3s',
              }}
            >
              ORDER NOW
            </Link>
          </div>



        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="md:hidden" style={{ backgroundColor: '#1A1410', borderTop: '1px solid rgba(255,247,232,0.1)', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '16px', fontFamily: '"Baloo 2", sans-serif', fontSize: '0.875rem', fontWeight: 600 }}>
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              style={{
                textDecoration: 'none',
                transition: 'color 0.2s',
                color: location.pathname === link.path ? '#E84D2F' : 'rgba(255,247,232,0.8)',
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/menu"
            onClick={() => setMobileOpen(false)}
            className="font-display"
            style={{
              fontWeight: 700,
              fontSize: '0.875rem',
              border: '2px solid rgba(255,247,232,0.3)',
              color: '#FFF7E8',
              padding: '10px 20px',
              borderRadius: '9999px',
              textDecoration: 'none',
              textAlign: 'center',
              transition: 'all 0.3s',
            }}
          >
            ORDER NOW
          </Link>
        </nav>
      )}
    </header>
  )
}
