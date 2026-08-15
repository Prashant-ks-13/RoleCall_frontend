import { apiRequest } from './client'

export function getPublicProfile(userId) {
  return apiRequest(`/api/users/${userId}`)
}
