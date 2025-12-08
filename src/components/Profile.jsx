import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/')
      return
    }

    const fetchUser = async () => {
      try {
        const base = process.env.REACT_APP_API_URL || ''
        const res = await fetch(`${base}/v1/API/users`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        const data = await res.json()
        if (!res.ok) {
          setError(data.message || 'Failed to load user')
          setLoading(false)
          return
        }
        setUser(data.user)
      } catch (err) {
        setError('Network error')
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/')
  }

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>
  if (error) return <div style={{ padding: 20, color: 'red' }}>{error}</div>

  return (
    <div style={{ maxWidth: 600, margin: '20px auto', padding: 20, border: '1px solid #ddd', borderRadius: 6 }}>
      <h2>Your Profile</h2>
      {user ? (
        <div>
          <p><strong>First name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      ) : (
        <div>No user data</div>
      )}
      <button onClick={handleLogout} style={{ marginTop: 12 }}>Logout</button>
    </div>
  )
}

export default Profile
