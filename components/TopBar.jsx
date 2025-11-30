import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { clearSession } from '../utils/localStorageUtils'

export default function TopBar({ profile, onProfileClick }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const nav = useNavigate()

  const handleLogout = () => {
    clearSession()
    nav('/')
  }

  const topBarStyle = {
    position: 'fixed',
    top: 0,
    left: 240, // offset for sidebar
    right: 0,
    height: 96,
    background: 'linear-gradient(180deg, #ffffff, #fafbff)',
    borderBottom: '1px solid rgba(2,6,23,0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 32px',
    zIndex: 100,
    boxShadow: '0 2px 8px rgba(2,6,23,0.04)'
  }

  const brandStyle = {
    fontSize: 20,
    fontWeight: 700,
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  }

  const profileContainerStyle = {
    position: 'relative'
  }

  const avatarWrapStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    cursor: 'pointer',
    padding: '6px 12px',
    borderRadius: 12,
    background: isHovered ? 'rgba(0,0,0,0.03)' : 'transparent',
    transition: 'background 0.2s'
  }

  const avatarStyle = {
    width: 44,
    height: 44,
    borderRadius: '50%',
    border: '2px solid #667eea',
    objectFit: 'cover',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 20,
    color: 'white',
    fontWeight: 600
  }

  const dropdownStyle = {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: 8,
    background: 'white',
    borderRadius: 12,
    boxShadow: '0 8px 24px rgba(2,6,23,0.15)',
    minWidth: 200,
    overflow: 'hidden',
    zIndex: 1000
  }

  const dropdownItemStyle = {
    padding: '12px 16px',
    cursor: 'pointer',
    borderBottom: '1px solid rgba(2,6,23,0.06)',
    transition: 'background 0.2s',
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    gap: 8
  }

  const getInitials = (name) => {
    if (!name) return '?'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  return (
    <div style={topBarStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={brandStyle}>AchieveTrack</div>
        <div style={{ fontSize: 13, color: '#6b7280' }}>
          Track your journey, celebrate your wins
        </div>
      </div>

      <div style={profileContainerStyle}>
        <div 
          style={avatarWrapStyle}
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {profile?.profilePicture ? (
            <img 
              src={profile.profilePicture} 
              alt="Profile" 
              style={avatarStyle}
            />
          ) : (
            <div style={avatarStyle}>
              {getInitials(profile?.name)}
            </div>
          )}
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1f2937' }}>
              {profile?.name || 'Student'}
            </div>
            <div style={{ fontSize: 12, color: '#6b7280' }}>
              {profile?.department || 'Department'}
            </div>
          </div>
          <div style={{ fontSize: 12, color: '#9ca3af' }}>▼</div>
        </div>

        {isDropdownOpen && (
          <>
            <div 
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 999
              }}
              onClick={() => setIsDropdownOpen(false)}
            />
            <div style={dropdownStyle}>
              <div 
                style={dropdownItemStyle}
                onClick={() => {
                  onProfileClick()
                  setIsDropdownOpen(false)
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#f9fafb'}
                onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <span>Edit Profile</span>
              </div>
              <div 
                style={{ ...dropdownItemStyle, borderBottom: 'none', color: '#dc2626' }}
                onClick={handleLogout}
                onMouseOver={(e) => e.currentTarget.style.background = '#fef2f2'}
                onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <span>Logout</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
