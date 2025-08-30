import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../lib/api.js'

const AuthCtx = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (!token) return setUser(null)
    api.get('/auth/me', token).then(res => setUser(res.data)).catch(()=> setUser(null))
  }, [token])

  const login = async ({ email, password }) => {
    const res = await api.post('/auth/login', { email, password })
    setToken(res.data.token)
    localStorage.setItem('token', res.data.token)
    setUser(res.data.user)
  }
  const register = async ({ username, email, password }) => {
    const res = await api.post('/auth/register', { username, email, password })
    setToken(res.data.token)
    localStorage.setItem('token', res.data.token)
    setUser(res.data.user)
  }
  const logout = () => {
    setToken(''); localStorage.removeItem('token'); setUser(null)
  }

  return (
    <AuthCtx.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthCtx.Provider>
  )
}

export function useAuth() { return useContext(AuthCtx) }
