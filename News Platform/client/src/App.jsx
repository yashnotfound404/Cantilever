import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import NewsFeed from './pages/NewsFeed.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Saved from './pages/Saved.jsx';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 sm:px-6 py-6">
        <Routes>
          <Route path="/" element={<NewsFeed />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="/Saved" element={<Saved />} />
        </Routes>
      </main>
      
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600 text-sm">
            © 2025 NewsLive - Breaking News & Updates
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App
