import React, { useState, useEffect } from 'react'
import { getUsers, resetUserPassword } from '../utils/localStorageUtils'

export default function DevTools() {
  const [users, setUsers] = useState([])
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('student')
  const [newPass, setNewPass] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    setUsers(getUsers())
  }, [])

  const handleReset = (e) => {
    e.preventDefault()
    if (!email || !newPass) return setMsg('Please provide email and new password')
    const ok = resetUserPassword(email, role, newPass)
    if (ok) {
      setMsg('Password reset successfully')
      setUsers(getUsers())
    } else {
      setMsg('Failed to reset password (user not found)')
    }
  }

  return (
    <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded">
      <h4 className="font-semibold mb-2">Dev Tools (visible with ?dev=true)</h4>
      <form onSubmit={handleReset} className="flex flex-col sm:flex-row sm:items-end gap-2">
        <div className="flex-1">
          <label className="block text-xs text-gray-600">Email</label>
          <input className="w-full p-2 border rounded" value={email} onChange={e=>setEmail(e.target.value)} placeholder="user@example.com" />
        </div>
        <div>
          <label className="block text-xs text-gray-600">Role</label>
          <select className="p-2 border rounded" value={role} onChange={e=>setRole(e.target.value)}>
            <option value="student">student</option>
            <option value="admin">admin</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-gray-600">New Password</label>
          <input className="p-2 border rounded" value={newPass} onChange={e=>setNewPass(e.target.value)} placeholder="newpass123" />
        </div>
        <div>
          <button className="px-3 py-2 bg-blue-600 text-white rounded" type="submit">Reset</button>
        </div>
      </form>

      {msg && <div className="mt-2 text-sm">{msg}</div>}

      <div className="mt-4">
        <h5 className="font-medium">Stored users</h5>
        <pre className="text-xs max-h-40 overflow-auto bg-white p-2 border rounded mt-2">{JSON.stringify(users, null, 2)}</pre>
      </div>
    </div>
  )
}
