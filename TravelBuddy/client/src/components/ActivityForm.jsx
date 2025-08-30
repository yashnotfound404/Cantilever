import { useState } from 'react'
import Map from './Map.jsx'

export default function ActivityForm({ onCreate }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [datetime, setDatetime] = useState('')
  const [participantLimit, setParticipantLimit] = useState(10)
  const [location, setLocation] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    if (!location) return
    onCreate({ title, description, datetime, participantLimit, location })
  }

  return (
    <form onSubmit={submit} className="card p-4 space-y-3" id="create">
      <h3 className="text-lg font-semibold">Create Activity</h3>
      <input className="w-full input" placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} />
      <textarea className="w-full input min-h-24" placeholder="Description" value={description} onChange={(e)=>setDescription(e.target.value)} />
      <input type="datetime-local" className="w-full input" value={datetime} onChange={(e)=>setDatetime(e.target.value)} />
      <input type="number" className="w-full input" value={participantLimit} min={1} onChange={(e)=>setParticipantLimit(Number(e.target.value))} />
      <div>
        <div className="text-sm text-gray-600 mb-2">Pick a location on the map</div>
        <Map center={{ lat: 37.7749, lng: -122.4194 }} markers={location? [location] : []} height={240} onClick={(pos)=> setLocation({ ...pos })} />
        {location && (
          <div className="text-sm text-gray-700 mt-2">Selected: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}</div>
        )}
      </div>
      <button className="btn btn-primary">Create</button>
    </form>
  )
}
