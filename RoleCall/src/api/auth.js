import { apiRequest, setTokens, clearTokens } from './client'

export async function register({ email, password, role }) {
  const data = await apiRequest('/api/auth/register', {
    method: 'POST',
    body: { email, password, ...(role ? { role } : {}) },
    skipAuth: true,
  })
  setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken })
  return data
}

export async function login({ email, password }) {
  const data = await apiRequest('/api/auth/login', {
    method: 'POST',
    body: { email, password },
    skipAuth: true,
  })
  setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken })
  return data
}

export function logout() {
  clearTokens()
}

export function getCurrentUser() {
  return apiRequest('/api/users/me')
}
