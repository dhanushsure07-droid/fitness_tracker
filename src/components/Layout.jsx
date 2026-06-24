import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Icon from './Icon'

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="main-content">
        {/* Mobile Header */}
        <header className="mobile-header">
          <button
            onClick={() => setSidebarOpen(true)}
            style={{ background: 'none', border: 'none', color: 'var(--text)', padding: 4, display: 'flex' }}
            aria-label="Open menu"
          >
            <Icon name="menu" size={22} />
          </button>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: 2 }}>FITTRACK</span>
        </header>

        <Outlet />
      </div>
    </div>
  )
}
