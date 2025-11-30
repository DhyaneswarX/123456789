import React, { useState, useEffect } from 'react'
import { getSession } from '../utils/localStorageUtils'

export default function EventList({ onUpdate }) {
  const [publicEvents, setPublicEvents] = useState([])
  const [joinedEvents, setJoinedEvents] = useState([])
  const [hoveredCard, setHoveredCard] = useState(null)
  const [session] = useState(getSession())
  const [justJoined, setJustJoined] = useState(null)

  useEffect(() => {
    if (session?.email) {
      loadEvents()
    }
  }, [session])

  const loadEvents = () => {
    const pub = JSON.parse(localStorage.getItem('publicEvents') || '[]')
    const joined = JSON.parse(localStorage.getItem(`studentEvents_${session.email}`) || '[]')
    setPublicEvents(pub.sort((a, b) => new Date(b.date) - new Date(a.date)))
    setJoinedEvents(joined)
  }

  const isJoined = (eventId) => joinedEvents.some(e => e.id === eventId)

  const joinEvent = (event) => {
    const existing = JSON.parse(localStorage.getItem(`studentEvents_${session.email}`) || '[]')
    if (existing.some(e => e.id === event.id)) return
    const joined = { ...event, role: 'Participant', joinedAt: new Date().toISOString() }
    const updated = [...existing, joined]
    localStorage.setItem(`studentEvents_${session.email}`, JSON.stringify(updated))
    
    // Show success feedback
    setJustJoined(event.id)
    setTimeout(() => setJustJoined(null), 2000)
    
    loadEvents()
    onUpdate?.()
  }

  // Editing/deleting removed: students cannot create or modify events

  const cardStyle = (id) => ({
    background: 'linear-gradient(135deg, #ffffff, #f9fafb)',
    borderRadius: 14,
    padding: 20,
    boxShadow: '0 4px 20px rgba(2,6,23,0.06)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    transform: hoveredCard === id ? 'translateY(-4px)' : 'translateY(0)',
    ...(hoveredCard === id && { boxShadow: '0 12px 30px rgba(2,6,23,0.12)' })
  })

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: 20
  }

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12
  }

  const btnStyle = {
    padding: '6px 12px',
    borderRadius: 8,
    border: 'none',
    cursor: 'pointer',
    fontSize: 12,
    fontWeight: 600,
    transition: 'opacity 0.2s',
    background: 'transparent'
  }

  return (
    <div>
      {/* Available public events from admin */}
      {publicEvents.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: '#9ca3af' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📅</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#374151', marginBottom: 8 }}>
            No Events Available Yet
          </div>
          <p style={{ fontSize: 14, margin: 0 }}>
            Check back later! The admin will post public events here for you to join.
          </p>
        </div>
      ) : (
        <div style={gridStyle}>
          {publicEvents.map(event => {
            const eventDate = new Date(event.date)
            const isUpcoming = eventDate >= new Date().setHours(0, 0, 0, 0)
            
            return (
            <div 
              key={event.id} 
              style={cardStyle(event.id)}
              onMouseEnter={() => setHoveredCard(event.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={headerStyle}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#1f2937' }}>
                      {event.name}
                    </div>
                    {isUpcoming && (
                      <span style={{ 
                        fontSize: 10, 
                        fontWeight: 700, 
                        color: '#059669', 
                        background: '#d1fae5',
                        padding: '2px 6px',
                        borderRadius: 4,
                        textTransform: 'uppercase'
                      }}>
                        Upcoming
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 8 }}>
                    {new Date(event.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>
                <div>
                  {isJoined(event.id) ? (
                    <span style={{ ...btnStyle, background: '#ecfdf5', color: '#065f46', border: '1px solid #a7f3d0', cursor: 'default' }}>
                      ✓ Joined
                    </span>
                  ) : (
                    <button
                      onClick={() => joinEvent(event)}
                      style={{ 
                        ...btnStyle, 
                        background: justJoined === event.id ? '#ecfdf5' : '#eef2ff', 
                        color: justJoined === event.id ? '#065f46' : '#4f46e5', 
                        border: `1px solid ${justJoined === event.id ? '#a7f3d0' : '#c7d2fe'}`
                      }}
                      onMouseOver={(e) => e.target.style.opacity = '0.85'}
                      onMouseOut={(e) => e.target.style.opacity = '1'}
                    >
                      {justJoined === event.id ? '✓ Joined!' : 'Join'}
                    </button>
                  )}
                </div>
              </div>

              {/* Details chips */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {event.type && (<span style={{ fontSize: 12, fontWeight: 600, color: '#7c3aed', background: '#f3e8ff', padding: '4px 10px', borderRadius: 6 }}>{event.type}</span>)}
                {event.time && (<span style={{ fontSize: 12, fontWeight: 600, color: '#1e40af', background: '#dbeafe', padding: '4px 10px', borderRadius: 6 }}>{event.time}</span>)}
                {event.venue && (<span style={{ fontSize: 12, fontWeight: 600, color: '#065f46', background: '#d1fae5', padding: '4px 10px', borderRadius: 6 }}>{event.venue}</span>)}
                {event.place && (<span style={{ fontSize: 12, fontWeight: 600, color: '#92400e', background: '#fef3c7', padding: '4px 10px', borderRadius: 6 }}>{event.place}</span>)}
              </div>

              {event.description && (
                <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.5, marginTop: 10 }}>
                  {event.description}
                </p>
              )}
            </div>
          )})}
        </div>
      )}
    </div>
  )
}