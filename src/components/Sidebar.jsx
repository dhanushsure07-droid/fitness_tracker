import { useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Icon from './Icon'

const NAV = [
  { path: '/',        label: 'Dashboard',       icon: 'dashboard' },
  { path: '/add',     label: 'Add Workout',     icon: 'add' },
  { path: '/history', label: 'Workout History', icon: 'history' },
  { path: '/goals',   label: 'Goals',           icon: 'goal' },
]

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useApp()

  const go = (path) => { navigate(path); onClose() }

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,.55)',
            zIndex: 99,
            display: 'none',
          }}
          className="mobile-overlay"
        />
      )}
      <style>{`.mobile-overlay { display:block !important; }
        @media(min-width:769px){ .mobile-overlay{ display:none !important; } }`}
      </style>

      <aside className={`sidebar${open ? ' open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div style={{
            width: 34, height: 34, background: 'var(--accent)',
            borderRadius: 9, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 16, flexShrink: 0,
          }}>⚡</div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: 2 }}>FITTRACK</span>
          <button
            onClick={onClose}
            style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--text3)', padding: 4, display: 'none' }}
            className="sidebar-close-btn"
          >
            <Icon name="x" size={16} />
          </button>
          <style>{`@media(max-width:768px){ .sidebar-close-btn{ display:block !important; } }`}</style>
        </div>

        {/* Nav */}
        <nav className="sidebar-nav">
          {NAV.map(n => (
            <button
              key={n.path}
              className={`nav-item${location.pathname === n.path ? ' active' : ''}`}
              onClick={() => go(n.path)}
            >
              <Icon name={n.icon} size={17} />
              {n.label}
            </button>
          ))}
        </nav>

        {/* User */}
        <div className="sidebar-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 8px', borderRadius: 10, marginBottom: 6 }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent), var(--accent3))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: 14, color: '#000', flexShrink: 0,
            }}>
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.email}</div>
            </div>
          </div>
          <button className="nav-item" onClick={logout}>
            <Icon name="logout" size={16} /> Sign Out
          </button>
        </div>
      </aside>
    </>
  )
}
