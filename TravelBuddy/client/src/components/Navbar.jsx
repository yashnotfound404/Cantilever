import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { token, user, logout } = useAuth()
  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <img src="/MainLogo.png" alt="Travel Buddy" className="h-8 w-8 object-contain drop-shadow-sm" />
          <span className="text-xl font-semibold text-brand group-hover:text-brand-dark transition-colors">Travel Buddy</span>
        </Link>
        <div className="hidden md:flex items-center gap-2 text-sm">
          <Link to="/" className="px-3 py-2 rounded-md hover:bg-gray-50 transition-colors">Explore</Link>
          <a href="#activities" className="px-3 py-2 rounded-md hover:bg-gray-50 transition-colors">Activities</a>
          <a href="#create" className="px-3 py-2 rounded-md hover:bg-gray-50 transition-colors">Create</a>
        </div>
        <div className="flex items-center gap-3">
          {token ? (
            <>
              <span className="hidden sm:block text-gray-600">Hi, {user?.username}</span>
              <button onClick={logout} className="btn btn-primary">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
