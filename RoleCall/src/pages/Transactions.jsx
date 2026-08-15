import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getMyPayments } from '../api/payments'
import { getJob } from '../api/jobs'
import { exportToCsv } from '../utils/exportCsv'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { dateStyle: 'medium' })
}

function Transactions() {
  const { user } = useAuth()
  const [status, setStatus] = useState('loading')
  const [transactions, setTransactions] = useState([])

  useEffect(() => {
    if (!user || user.role !== 'EMPLOYER') return
    let cancelled = false

    getMyPayments({ size: 100 })
      .then(async (data) => {
        if (cancelled) return
        const enriched = await Promise.all(
          data.content.map(async (transaction) => {
            try {
              const job = await getJob(transaction.jobId)
              return { ...transaction, job }
            } catch {
              return { ...transaction, job: null }
            }
          })
        )
        if (!cancelled) {
          setTransactions(enriched)
          setStatus('success')
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [user])

  const handleExport = () => {
    exportToCsv(
      'rolecall-transactions.csv',
      transactions.map((t) => ({
        'Job Title': t.job?.title ?? t.jobId,
        Company: t.job?.company ?? '',
        Type: t.type,
        Amount: t.amount,
        Currency: t.currency,
        Status: t.status,
        Date: formatDate(t.createdAt),
      }))
    )
  }

  if (!user) {
    return (
      <section className="flex flex-col items-center gap-4 px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Transactions
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Log in as an employer to view your transactions.
        </p>
        <NavLink
          to="/login"
          className="rounded-md bg-mist-500 px-5 py-2.5 font-medium text-white no-underline hover:bg-mist-600"
        >
          Log In
        </NavLink>
      </section>
    )
  }

  if (user.role !== 'EMPLOYER') {
    return (
      <section className="flex flex-col items-center px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Transactions
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Only employer accounts have transactions.
        </p>
      </section>
    )
  }

  return (
    <section className="flex flex-col items-center px-6 py-16">
      <div className="w-full max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            Transactions
          </h1>
          {status === 'success' && transactions.length > 0 && (
            <button
              type="button"
              onClick={handleExport}
              className="rounded-md bg-mist-500 px-4 py-2 text-sm font-medium text-white hover:bg-mist-600"
            >
              Export to Excel
            </button>
          )}
        </div>

        {status === 'loading' && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            Loading...
          </p>
        )}
        {status === 'error' && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            Couldn't load your transactions right now.
          </p>
        )}
        {status === 'success' && transactions.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            No transactions yet.
          </p>
        )}

        {status === 'success' && transactions.length > 0 && (
          <div className="overflow-x-auto rounded-lg bg-white shadow dark:bg-gray-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-mist-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                <tr>
                  <th className="px-4 py-3">Job</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr
                    key={t.id}
                    className="border-t border-gray-100 dark:border-gray-700 dark:text-gray-200"
                  >
                    <td className="px-4 py-3">
                      {t.job ? (
                        <NavLink
                          to={`/jobs/${t.jobId}`}
                          className="text-mist-600 no-underline hover:underline dark:text-mist-300"
                        >
                          {t.job.title}
                        </NavLink>
                      ) : (
                        t.jobId
                      )}
                    </td>
                    <td className="px-4 py-3">{t.type}</td>
                    <td className="px-4 py-3">
                      {t.currency} {Number(t.amount).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-mist-100 px-2 py-1 text-xs font-semibold text-mist-700 dark:bg-mist-500/20 dark:text-mist-300">
                        {t.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">{formatDate(t.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

export default Transactions
