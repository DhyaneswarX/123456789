import React from 'react'

const MENU_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'events', label: 'Events' },
  { id: 'participation', label: 'Participation' }
]

export default function AdminSidebar({ activeTab, onTabChange, counts = {} }) {
  const wrapStyle = {
    height: '100vh',
    width: 240,
    background: 'linear-gradient(180deg, #0ea5e9 0%, #7c3aed 100%)',
    position: 'fixed',
    top: 0,
    left: 0,
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '4px 0 20px rgba(14,165,233,0.25)'
  }

  const logoStyle = {
    padding: '24px 20px',
    borderBottom: '1px solid rgba(255,255,255,0.15)',
    display: 'flex',
    alignItems: 'center',
    gap: 12
  }

  const logoIconStyle = {
    width: 40,
    height: 40,
    background: 'rgba(255,255,255,0.25)',
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
    fontWeight: 700,
    color: 'white'
  }

  const navStyle = { 
    padding: '20px 12px', 
    flex: 1,
    overflowY: 'auto'
  }

  const itemStyle = (active) => ({
    width: '100%',
    textAlign: 'left',
    padding: '12px 16px',
    borderRadius: 12,
    marginBottom: 8,
    background: active ? 'rgba(255,255,255,0.28)' : 'transparent',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: active ? 600 : 500,
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    transition: 'all 0.2s',
    backdropFilter: active ? 'blur(10px)' : 'none'
  })
  const countBadgeStyle = {
    marginLeft: 'auto',
    fontSize: 12,
    fontWeight: 700,
    background: 'rgba(255,255,255,0.25)',
    color: 'white',
    padding: '2px 8px',
    borderRadius: 999
  }

  const footerStyle = { 
    padding: 20, 
    borderTop: '1px solid rgba(255,255,255,0.15)',
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    textAlign: 'center'
  }

  return (
    <div style={wrapStyle}>
      <div style={logoStyle}>
        <div style={logoIconStyle}>AD</div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'white' }}>
            Admin Panel
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>
            Management
          </div>
        </div>
      </div>

      <nav style={navStyle}>
        {MENU_ITEMS.map(item => (
          <button 
            key={item.id} 
            onClick={() => onTabChange(item.id)} 
            style={itemStyle(activeTab === item.id)}
            onMouseOver={(e) => {
              if (activeTab !== item.id) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.18)'
              }
            }}
            onMouseOut={(e) => {
              if (activeTab !== item.id) {
                e.currentTarget.style.background = 'transparent'
              }
            }}
          >
            <span>{item.label}</span>
            {item.id === 'achievements' && typeof counts.achievements === 'number' && (
              <span style={countBadgeStyle}>{counts.achievements}</span>
            )}
            {item.id === 'events' && typeof counts.events === 'number' && (
              <span style={countBadgeStyle}>{counts.events}</span>
            )}
          </button>
        ))}
      </nav>

      <div style={footerStyle}>
        <div>© 2025 AchieveTrack</div>
        <div style={{ marginTop: 4 }}>Admin v1</div>
      </div>
    </div>
  )
}
