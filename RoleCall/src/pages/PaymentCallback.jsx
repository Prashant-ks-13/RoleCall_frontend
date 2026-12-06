import { useEffect, useState } from 'react'
import { useSearchParams, NavLink } from 'react-router-dom'
import { getPaymentStatus } from '../api/payments'

const POLL_INTERVAL_MS = 2000
const MAX_ATTEMPTS = 10

function PaymentCallback() {
  const [searchParams] = useSearchParams()
  const linkStatus = searchParams.get('razorpay_payment_link_status')
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    const transactionId = sessionStorage.getItem(
      'rolecall.pendingPaymentTransactionId'
    )
    if (!transactionId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- no pending transaction to poll for (e.g. direct/refreshed visit), resolves immediately
      setStatus('unknown')
      return
    }

    let cancelled = false
    let attempts = 0

    const poll = () => {
      getPaymentStatus(transactionId)
        .then((transaction) => {
          if (cancelled) return

          if (transaction.status === 'SUCCEEDED') {
            setStatus('succeeded')
            sessionStorage.removeItem('rolecall.pendingPaymentTransactionId')
          } else if (transaction.status === 'FAILED') {
            setStatus('failed')
            sessionStorage.removeItem('rolecall.pendingPaymentTransactionId')
          } else {
            attempts += 1
            if (attempts >= MAX_ATTEMPTS) {
              setStatus('pending')
            } else {
              setTimeout(poll, POLL_INTERVAL_MS)
            }
          }
        })
        .catch(() => {
          if (!cancelled) setStatus('unknown')
        })
    }

    poll()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className="flex flex-col items-center gap-4 px-6 py-16 text-center">
      {status === 'checking' && (
        <>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Confirming your payment...
          </h1>
          <p className="text-gray-600 dark:text-gray-400">This only takes a few seconds.</p>
        </>
      )}

      {status === 'succeeded' && (
        <>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Payment successful
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Your job listing is now featured.
          </p>
        </>
      )}

      {status === 'failed' && (
        <>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Payment failed</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Your payment wasn't completed. You can try again from the job's
            page.
          </p>
        </>
      )}

      {status === 'pending' && (
        <>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Still confirming...
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            This is taking longer than expected. Check back on the job's
            page in a moment{linkStatus ? ` (Razorpay reports: ${linkStatus})` : ''}.
          </p>
        </>
      )}

      {status === 'unknown' && (
        <>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Payment status</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {linkStatus
              ? `Razorpay reports this payment as: ${linkStatus}.`
              : "We couldn't determine your payment status from here."}{' '}
            Check the job's page for the latest status.
          </p>
        </>
      )}

      <NavLink
        to="/jobs"
        className="rounded-md bg-mist-500 px-5 py-2.5 font-medium text-white no-underline hover:bg-mist-600"
      >
        Browse Jobs
      </NavLink>
    </section>
  )
}

export default PaymentCallback
