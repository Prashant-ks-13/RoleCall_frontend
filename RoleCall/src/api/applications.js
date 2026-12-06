import { apiRequest } from './client'

export function applyToJob(jobId) {
  return apiRequest('/api/applications', { method: 'POST', body: { jobId } })
}

export function getMyApplications({ page = 0, size = 20 } = {}) {
  const params = new URLSearchParams({ page: String(page), size: String(size) })
  return apiRequest(`/api/applications/mine?${params.toString()}`)
}

export function getApplicationsForJob(jobId, { page = 0, size = 50 } = {}) {
  const params = new URLSearchParams({ page: String(page), size: String(size) })
  return apiRequest(`/api/applications/job/${jobId}?${params.toString()}`)
}
