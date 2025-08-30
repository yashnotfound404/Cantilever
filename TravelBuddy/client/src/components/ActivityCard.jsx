export default function ActivityCard({ activity, onJoin }) {
  const spotsLeft = activity.participantLimit - activity.participants.length
  const dateStr = new Date(activity.datetime).toLocaleString()
  return (
    <div className="card p-4 hover:-translate-y-0.5 transition-transform">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold">{activity.title}</h3>
        <span className={`text-xs px-2 py-0.5 rounded-full ${spotsLeft>0 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{spotsLeft>0 ? `${spotsLeft} left` : 'Full'}</span>
      </div>
      <p className="text-gray-600 mt-1 mb-2 line-clamp-3">{activity.description}</p>
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>{dateStr}</span>
        <span>📍 {activity.location?.name || `${activity.location.lat.toFixed(3)}, ${activity.location.lng.toFixed(3)}`}</span>
      </div>
      <div className="flex items-center justify-end mt-3">
        {onJoin && (
          <button onClick={() => onJoin(activity._id)} className="btn btn-primary disabled:opacity-50" disabled={spotsLeft<=0}>
            Join
          </button>
        )}
      </div>
    </div>
  )
}
