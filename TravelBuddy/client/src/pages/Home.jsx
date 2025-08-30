import { useEffect, useMemo, useState } from 'react'
import Map from '../components/Map.jsx'
import ActivityCard from '../components/ActivityCard.jsx'
import ActivityForm from '../components/ActivityForm.jsx'
import CommentBox from '../components/CommentBox.jsx'
import ProfileCard from '../components/ProfileCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { api } from '../lib/api.js'

export default function Home() {
  const [activities, setActivities] = useState([])
  const [users, setUsers] = useState([])
  const [selected, setSelected] = useState(null)
  const { token } = useAuth()

  useEffect(() => {
    api.get('/activities').then((res) => setActivities(res.data))
    api.get('/users').then((res) => setUsers(res.data))
  }, [])

  const center = useMemo(() => {
    if (users[0]?.location) return users[0].location
    if (activities[0]?.location) return { lat: activities[0].location.lat, lng: activities[0].location.lng }
    return { lat: 37.7749, lng: -122.4194 }
  }, [users, activities])

  const markers = useMemo(() => {
    const userMarkers = users.filter(u=>u.location).map((u) => ({ lat: u.location.lat, lng: u.location.lng, title: u.username }))
    const activityMarkers = activities.map((a) => ({ lat: a.location.lat, lng: a.location.lng, title: a.title }))
    return [...userMarkers, ...activityMarkers]
  }, [users, activities])

  const onCreate = async (data) => {
    const payload = { 
      ...data, 
      datetime: new Date(data.datetime).toISOString(),
      location: { ...data.location, name: '' }
    }
    const res = await api.post('/activities', payload, token)
    setActivities((prev) => [res.data, ...prev])
  }

  const onJoin = async (id) => {
    const res = await api.post(`/activities/${id}/join`, {}, token)
    setActivities((prev) => prev.map((a) => (a._id === id ? res.data : a)))
  }

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="md:col-span-2 space-y-4">
        <div id="map">
          <h2 className="text-lg font-semibold mb-2">Map</h2>
          <Map center={center} markers={markers} height={360} />
        </div>
        <div id="activities">
          <h2 className="text-lg font-semibold mb-2">Activities</h2>
          {activities.length === 0 ? (
            <div className="card p-4 text-gray-600">No activities yet. {token ? 'Create the first one below.' : 'Login to create activities.'}</div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {activities.map((a) => (
                <div key={a._id} onClick={()=> setSelected(a)} className="cursor-pointer">
                  <ActivityCard activity={a} onJoin={token? onJoin : null} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold mb-2">Profile</h2>
          {token ? (
            <ProfileCard />
          ) : (
            <div className="card p-4 text-gray-600 text-sm">Login to edit your profile and show your location to others.</div>
          )}
        </div>
        <div id="create">
          <h2 className="text-lg font-semibold mb-2">Create Activity</h2>
          {token ? (
            <ActivityForm onCreate={onCreate} />
          ) : (
            <div className="card p-4 text-gray-600 text-sm">Login to create activities.</div>
          )}
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">Comments</h2>
          {selected ? (
            <CommentBox activityId={selected._id} />
          ) : (
            <div className="card p-4 text-gray-600 text-sm">Select an activity to view and post comments.</div>
          )}
        </div>
      </div>
    </div>
  )
}
