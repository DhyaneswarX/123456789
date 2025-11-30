import React, { useState, useEffect } from 'react'
import AchievementForm from './AchievementForm'
import { getSession } from '../utils/localStorageUtils'

export default function AchievementList({ onUpdate }) {
  const [achievements, setAchievements] = useState([])
  const [editingAchievement, setEditingAchievement] = useState(null)
  const [session] = useState(getSession())

  useEffect(() => {
    if (session?.email) {
      loadAchievements()
    }
  }, [session])

  const loadAchievements = () => {
    const data = JSON.parse(
      localStorage.getItem(`studentAchievements_${session.email}`) || '[]'
    )
    setAchievements(data.sort((a, b) => new Date(b.date) - new Date(a.date)))
  }

  const handleSubmit = (achievement) => {
    const existingData = JSON.parse(
      localStorage.getItem(`studentAchievements_${session.email}`) || '[]'
    )

    let updatedData
    if (editingAchievement) {
      updatedData = existingData.map(item => 
        item.id === achievement.id ? achievement : item
      )
    } else {
      updatedData = [...existingData, achievement]
    }

    // Save to student-specific storage
    localStorage.setItem(
      `studentAchievements_${session.email}`, 
      JSON.stringify(updatedData)
    )

    // Also save to global achievements for admin
    const globalAchievements = JSON.parse(localStorage.getItem('sea_achievements') || '[]')
    
    if (editingAchievement) {
      // Update existing achievement in global storage
      const globalIndex = globalAchievements.findIndex(a => a.id === achievement.id)
      if (globalIndex !== -1) {
        globalAchievements[globalIndex] = achievement
      }
    } else {
      // Add new achievement to global storage
      globalAchievements.push(achievement)
    }
    
    localStorage.setItem('sea_achievements', JSON.stringify(globalAchievements))

    loadAchievements()
    setEditingAchievement(null)
    onUpdate?.()
  }

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this achievement?')) return

    // Remove from student-specific storage
    const updatedData = achievements.filter(item => item.id !== id)
    localStorage.setItem(
      `studentAchievements_${session.email}`, 
      JSON.stringify(updatedData)
    )
    
    // Also remove from global achievements
    const globalAchievements = JSON.parse(localStorage.getItem('sea_achievements') || '[]')
    const updatedGlobal = globalAchievements.filter(item => item.id !== id)
    localStorage.setItem('sea_achievements', JSON.stringify(updatedGlobal))
    
    loadAchievements()
    onUpdate?.()
  }

  const handleEdit = (achievement) => {
    setEditingAchievement(achievement)
  }

  const cardStyle = {
    background: 'linear-gradient(180deg, #ffffff, #fbfbff)',
    padding: 18,
    borderRadius: 12,
    boxShadow: '0 10px 30px rgba(2,6,23,0.06)',
    transition: 'transform 0.18s ease, box-shadow 0.18s ease'
  }
  const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }
  const headerStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }
  const btnStyle = { background: 'transparent', border: 0, cursor: 'pointer', fontSize: 13, fontWeight: 600, padding: '4px 8px' }

  return (
    <div>
      <AchievementForm 
        onSubmit={handleSubmit} 
        editingAchievement={editingAchievement}
      />

      <div style={gridStyle}>
        {achievements.map(achievement => (
          <div key={achievement.id} style={cardStyle} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={headerStyle}>
              <h4 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{achievement.title}</h4>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => handleEdit(achievement)} style={{ ...btnStyle, color: '#2563eb' }}>
                  Edit
                </button>
                <button onClick={() => handleDelete(achievement.id)} style={{ ...btnStyle, color: '#dc2626' }}>
                  Delete
                </button>
              </div>
            </div>

            <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 8 }}>
              {new Date(achievement.date).toLocaleDateString()}
            </p>
            
            <p style={{ fontSize: 14, color: '#374151', marginBottom: 8 }}>{achievement.description}</p>
            
            {achievement.award && (
              <p style={{ fontSize: 13, color: '#059669', fontWeight: 600 }}>
                Award: {achievement.award}
              </p>
            )}
          </div>
        ))}

        {achievements.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 20px', color: '#9ca3af' }}>
            No achievements added yet. Add your first achievement above!
          </div>
        )}
      </div>
    </div>
  )
}
