import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getMe, logout } from '../lib/api.js';
import { FaNewspaper, FaSearch, FaUser, FaBell, FaBookmark } from 'react-icons/fa';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getMe().then(u => setUser(u)).catch(() => setUser(null));
  }, []);

  const onLogout = async () => {
    try {
      await logout();
      setUser(null);
      navigate('/');
    } catch {}
  };

  return (
    <nav className="bg-white shadow sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img src="/MainLogo.png" alt="NewsLive Logo" className="h-8 w-8" />
          <Link to="/" className="text-xl font-bold text-blue-600 flex items-center transition-colors duration-200 hover:text-blue-800">
            <span>NewsLive</span>
          </Link>
        </div>
        
        <div className="hidden md:flex items-center space-x-6 text-gray-600">
          <Link to="/" className="flex items-center space-x-1 hover:text-blue-600 transition-colors duration-200">
            <FaNewspaper />
            <span>Headlines</span>
          </Link>
          <Link to="/Saved" className="flex items-center space-x-1 hover:text-blue-600 transition-colors duration-200">
            <FaBookmark />
            <span>Saved</span>
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                <FaBell className="text-xl" />
              </Link>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">Hi, {user.username}</span>
                <button 
                  onClick={onLogout} 
                  className="px-4 py-1.5 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors duration-200">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200">Login</Link>
              <Link to="/register" className="px-4 py-1.5 bg-gray-100 text-gray-800 rounded-md hover:bg-gray-200 transition-colors duration-200">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
