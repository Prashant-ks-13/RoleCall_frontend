import { useEffect, useState } from 'react'
import { useParams, NavLink } from 'react-router-dom'
import { FaMapMarker } from 'react-icons/fa'
import { useAuth } from '../context/useAuth'
import { getJob } from '../api/jobs'
import { applyToJob } from '../api/applications'
import { createCheckoutSession } from '../api/payments'
import { ApiError } from '../api/client'

function JobDetail() {
  const { jobId } = useParams()
  const { user } = useAuth()

  const [job, setJob] = useState(null)
  const [status, setStatus] = useState('loading')

  const [applyState, setApplyState] = useState('idle')
  const [applyError, setApplyError] = useState('')

  const [featureState, setFeatureState] = useState('idle')
  const [featureError, setFeatureError] = useState('')

  useEffect(() => {
    let cancelled = false

    getJob(jobId)
      .then((data) => {
        if (!cancelled) {
          setJob(data)
          setStatus('success')
        }
      })
      .catch((err) => {
        if (cancelled) return
        setStatus(err instanceof ApiError && err.status === 404 ? 'not-found' : 'error')
      })

    return () => {
      cancelled = true
    }
  }, [jobId])

  const handleApply = async () => {
    setApplyState('submitting')
    setApplyError('')
    try {
      await applyToJob(jobId)
      setApplyState('applied')
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setApplyState('duplicate')
      } else {
        setApplyState('error')
        setApplyError("Couldn't submit your application. Please try again.")
      }
    }
  }

  const handleFeature = async () => {
    setFeatureState('submitting')
    setFeatureError('')
    try {
      const { transactionId, checkoutUrl } = await createCheckoutSession(jobId)
      sessionStorage.setItem('rolecall.pendingPaymentTransactionId', transactionId)
      window.location.href = checkoutUrl
    } catch {
      setFeatureState('error')
      setFeatureError("Couldn't start checkout right now. Please try again.")
    }
  }

  if (status === 'loading') {
    return (
      <section className="flex flex-col items-center px-6 py-16">
        <p className="text-gray-500 dark:text-gray-400">Loading job...</p>
      </section>
    )
  }

  if (status === 'not-found') {
    return (
      <section className="flex flex-col items-center gap-4 px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Job not found
        </h1>
        <NavLink
          to="/jobs"
          className="rounded-md bg-mist-500 px-5 py-2.5 font-medium text-white no-underline hover:bg-mist-600"
        >
          Browse Jobs
        </NavLink>
      </section>
    )
  }

  if (status === 'error') {
    return (
      <section className="flex flex-col items-center px-6 py-16">
        <p className="text-gray-500 dark:text-gray-400">
          Couldn't load this job right now. Please try again later.
        </p>
      </section>
    )
  }

  const isOwner = user?.role === 'EMPLOYER' && user.id === job.employerId

  return (
    <section className="flex flex-col items-center px-6 py-16">
      <div className="w-full max-w-2xl rounded-xl bg-mist-100 p-8 shadow-lg dark:bg-gray-800">
        <div className="mb-4 text-gray-600 dark:text-gray-400">
          {job.typeLabel}
        </div>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold dark:text-gray-100">{job.title}</h1>
          <span className="text-gray-600 dark:text-gray-400">{job.company}</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
          <span className="text-orange-700 dark:text-orange-400">
            <FaMapMarker className="mb-1 mr-1 inline text-lg" />
            {job.location}
          </span>
          <span>{job.arrangementLabel}</span>
          <span>{job.experienceLevel}</span>
          {job.status === 'FEATURED' && (
            <span className="rounded-full bg-amber-200 px-2 py-0.5 text-xs font-semibold text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
              Featured
            </span>
          )}
        </div>

        {job.salary && (
          <h3 className="mt-4 text-mist-600 dark:text-mist-300">
            {job.salary} / Year
          </h3>
        )}

        <div className="my-5 border border-gray-200 dark:border-gray-700"></div>

        <p className="whitespace-pre-line text-gray-700 dark:text-gray-300">
          {job.description}
        </p>

        <div className="mt-8 border-t border-gray-200 pt-6 dark:border-gray-700">
          {!user && (
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                Log in to apply for this job.
              </p>
              <NavLink
                to="/login"
                className="rounded-md bg-mist-500 px-5 py-2.5 font-medium text-white no-underline hover:bg-mist-600"
              >
                Log In
              </NavLink>
            </div>
          )}

          {user?.role === 'CANDIDATE' && (
            <div className="flex flex-col items-center gap-2 text-center">
              {applyState === 'applied' && (
                <p className="rounded-md bg-green-50 px-4 py-2 text-sm text-green-700 dark:bg-green-500/10 dark:text-green-400">
                  Application submitted!
                </p>
              )}
              {applyState === 'duplicate' && (
                <p className="rounded-md bg-mist-50 px-4 py-2 text-sm text-mist-700 dark:bg-mist-500/10 dark:text-mist-300">
                  You've already applied to this job.
                </p>
              )}
              {applyState === 'error' && (
                <p className="rounded-md bg-red-50 px-4 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-400">
                  {applyError}
                </p>
              )}
              {applyState !== 'applied' && applyState !== 'duplicate' && (
                <button
                  type="button"
                  onClick={handleApply}
                  disabled={applyState === 'submitting'}
                  className="rounded-md bg-mist-500 px-6 py-2.5 font-medium text-white hover:bg-mist-600 disabled:opacity-60"
                >
                  {applyState === 'submitting' ? 'Submitting...' : 'Apply Now'}
                </button>
              )}
            </div>
          )}

          {isOwner && (
            <div className="flex flex-col items-center gap-2 text-center">
              <NavLink
                to={`/jobs/${jobId}/applicants`}
                className="rounded-md border border-mist-500 px-5 py-2 text-sm font-medium text-mist-600 no-underline hover:bg-mist-50 dark:text-mist-300 dark:hover:bg-mist-500/10"
              >
                View Applicants ({job.applicantCount})
              </NavLink>
              {job.status === 'FEATURED' ? (
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  This listing is already featured.
                </p>
              ) : (
                <>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Get more visibility for this listing.
                  </p>
                  {featureState === 'error' && (
                    <p className="rounded-md bg-red-50 px-4 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-400">
                      {featureError}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={handleFeature}
                    disabled={featureState === 'submitting'}
                    className="rounded-md bg-amber-500 px-6 py-2.5 font-medium text-white hover:bg-amber-600 disabled:opacity-60"
                  >
                    {featureState === 'submitting'
                      ? 'Redirecting to checkout...'
                      : 'Feature This Listing'}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default JobDetail
