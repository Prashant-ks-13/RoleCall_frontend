import { apiRequest } from './client'

export const JOB_TYPE_OPTIONS = [
  { value: 'FULL_TIME', label: 'Full-Time' },
  { value: 'PART_TIME', label: 'Part-Time' },
  { value: 'CONTRACT', label: 'Contract' },
  { value: 'INTERNSHIP', label: 'Internship' },
]

export const ARRANGEMENT_OPTIONS = [
  { value: 'ON_SITE', label: 'On-site' },
  { value: 'REMOTE', label: 'Remote' },
  { value: 'HYBRID', label: 'Hybrid' },
]

const TYPE_LABELS = Object.fromEntries(
  JOB_TYPE_OPTIONS.map((option) => [option.value, option.label])
)
const ARRANGEMENT_LABELS = Object.fromEntries(
  ARRANGEMENT_OPTIONS.map((option) => [option.value, option.label])
)

function formatSalary(min, max) {
  if (min == null && max == null) return null
  const format = (value) => `$${Number(value).toLocaleString()}`
  if (min != null && max != null) return `${format(min)} - ${format(max)}`
  return format(min ?? max)
}

export function mapJob(job) {
  return {
    ...job,
    typeLabel: TYPE_LABELS[job.type] ?? job.type,
    arrangementLabel: ARRANGEMENT_LABELS[job.arrangement] ?? job.arrangement,
    salary: formatSalary(job.salaryMin, job.salaryMax),
  }
}

export async function fetchJobs({ search = '', page = 0, size = 9 } = {}) {
  const params = new URLSearchParams({
    search,
    page: String(page),
    size: String(size),
  })
  const data = await apiRequest(`/api/jobs?${params.toString()}`, {
    skipAuth: true,
  })
  return {
    ...data,
    content: data.content.map(mapJob),
  }
}

export function createJob(job) {
  return apiRequest('/api/jobs', { method: 'POST', body: job })
}

export async function getJob(id) {
  const job = await apiRequest(`/api/jobs/${id}`, { skipAuth: true })
  return mapJob(job)
}

export async function getMyJobs({ page = 0, size = 20 } = {}) {
  const params = new URLSearchParams({ page: String(page), size: String(size) })
  const data = await apiRequest(`/api/jobs/mine?${params.toString()}`)
  return {
    ...data,
    content: data.content.map(mapJob),
  }
}
