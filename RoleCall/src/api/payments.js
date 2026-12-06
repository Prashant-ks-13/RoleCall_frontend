import { apiRequest } from './client'

export function createCheckoutSession(jobId) {
  return apiRequest('/api/payments/checkout-session', {
    method: 'POST',
    body: { jobId },
  })
}

export function getPaymentStatus(transactionId) {
  return apiRequest(`/api/payments/${transactionId}`)
}

export function getMyPayments({ page = 0, size = 20 } = {}) {
  const params = new URLSearchParams({ page: String(page), size: String(size) })
  return apiRequest(`/api/payments/mine?${params.toString()}`)
}
