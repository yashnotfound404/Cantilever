import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { api } from '../lib/api.js'

export default function CommentBox({ activityId }) {
  const [comments, setComments] = useState([])
  const [message, setMessage] = useState('')
  const { token } = useAuth()

  useEffect(() => {
    api.get(`/comments/${activityId}`).then(res => setComments(res.data))
  }, [activityId])

  const send = async (e) => {
    e.preventDefault()
    if (!message.trim()) return
    const res = await api.post(`/comments/${activityId}`, { message }, token)
    setComments((c) => [...c, res.data])
    setMessage('')
  }

  return (
    <div className="card p-4">
      <h4 className="font-semibold mb-2">Comments</h4>
      <div className="space-y-2 max-h-48 overflow-auto pr-1">
        {comments.map((c) => (
          <div key={c._id} className="text-sm"><span className="font-medium">{c.userId?.username || 'User'}:</span> {c.message}</div>
        ))}
        {comments.length===0 && <div className="text-sm text-gray-500">No comments yet.</div>}
      </div>
      {token && (
        <form onSubmit={send} className="flex gap-2 mt-3">
          <input className="flex-1 input" value={message} onChange={(e)=>setMessage(e.target.value)} placeholder="Write a message" />
          <button className="btn btn-primary">Send</button>
        </form>
      )}
    </div>
  )
}
