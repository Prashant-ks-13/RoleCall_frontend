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
