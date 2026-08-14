import { useState } from 'react'
import AuthContext from './auth-context'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const login = (email) => {
    const name = email.split('@')[0] || 'Candidate'
    setUser({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      title: 'Job Seeker',
      lastUpdated: new Date().toISOString(),
    })
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
