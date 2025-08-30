import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { api } from '../lib/api.js'

export default function ProfileCard() {
  const { token, user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!token) return
    api.get('/auth/me', token).then((res) => setProfile(res.data))
  }, [token])

  if (!token) return null
  if (!profile) return <div className="card p-4">Loading profile...</div>

  const save = async () => {
    setSaving(true)
    try {
      const res = await api.put('/auth/me', { bio: profile.bio, destination: profile.destination, location: profile.location }, token)
      setProfile(res.data)
    } finally {
      setSaving(false)
    }
  }

  const useMyLocation = () => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const location = { lat: pos.coords.latitude, lng: pos.coords.longitude }
      const res = await api.put('/auth/me', { location }, token)
      setProfile(res.data)
    })
  }

  return (
    <div className="card p-4 space-y-2">
      <h3 className="text-lg font-semibold">Profile</h3>
      <div className="text-sm text-gray-700">Username: {user?.username}</div>
      <textarea className="w-full input min-h-20" placeholder="Bio" value={profile.bio || ''} onChange={(e)=> setProfile({ ...profile, bio: e.target.value })} />
      <input className="w-full input" placeholder="Upcoming destination" value={profile.destination || ''} onChange={(e)=> setProfile({ ...profile, destination: e.target.value })} />
      <div className="flex items-center gap-2 text-sm text-gray-700">
        <span>Location:</span>
        <span>{profile.location?.lat ? `${profile.location.lat.toFixed(3)}, ${profile.location.lng.toFixed(3)}` : 'Not set'}</span>
        <button type="button" className="ml-auto btn btn-secondary" onClick={useMyLocation}>Use my location</button>
      </div>
      <button onClick={save} disabled={saving} className="btn btn-primary disabled:opacity-50">{saving? 'Saving...' : 'Save'}</button>
    </div>
  )
}
