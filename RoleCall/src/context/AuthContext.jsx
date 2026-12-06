import { useEffect, useState } from 'react'
import AuthContext from './auth-context'
import { getAccessToken } from '../api/client'
import * as authApi from '../api/auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!getAccessToken()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- no token means there's no async profile fetch to wait on, so loading resolves immediately
      setIsLoading(false)
      return
    }

    authApi
      .getCurrentUser()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setIsLoading(false))
  }, [])

  const login = async (email, password) => {
    await authApi.login({ email, password })
    const profile = await authApi.getCurrentUser()
    setUser(profile)
    return profile
  }

  const register = async (email, password, role) => {
    await authApi.register({ email, password, role })
    const profile = await authApi.getCurrentUser()
    setUser(profile)
    return profile
  }

  const logout = () => {
    authApi.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
