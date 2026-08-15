import { apiRequest } from './client'

export function applyToJob(jobId) {
  return apiRequest('/api/applications', { method: 'POST', body: { jobId } })
}
