import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getMyApplications } from '../api/applications'
import { getMyJobs, getJob } from '../api/jobs'

function Profile() {
  const { user } = useAuth()
  const [status, setStatus] = useState('loading')
  const [applications, setApplications] = useState([])
  const [jobs, setJobs] = useState([])
  const [totalCount, setTotalCount] = useState(0)

  useEffect(() => {
    if (!user) return
    let cancelled = false

    if (user.role === 'CANDIDATE') {
      getMyApplications({ size: 50 })
        .then(async (data) => {
          if (cancelled) return
          const enriched = await Promise.all(
            data.content.map(async (application) => {
              try {
                const job = await getJob(application.jobId)
                return { ...application, job }
              } catch {
                return { ...application, job: null }
              }
            })
          )
          if (!cancelled) {
            setApplications(enriched)
            setTotalCount(data.totalElements)
            setStatus('success')
          }
        })
        .catch(() => {
          if (!cancelled) setStatus('error')
        })
    } else if (user.role === 'EMPLOYER') {
      getMyJobs({ size: 50 })
        .then((data) => {
          if (!cancelled) {
            setJobs(data.content)
            setTotalCount(data.totalElements)
            setStatus('success')
          }
        })
        .catch(() => {
          if (!cancelled) setStatus('error')
        })
    }

    return () => {
      cancelled = true
    }
  }, [user])

  if (!user) {
    return (
      <section className="flex flex-col items-center gap-4 px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Profile
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Log in to view your profile.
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

  return (
    <section className="flex flex-col items-center px-6 py-16">
      <div className="w-full max-w-3xl">
        <h1 className="text-center text-3xl font-bold text-gray-800 dark:text-gray-100">
          {user.fullName || user.email}
        </h1>
        <p className="mt-1 text-center text-gray-600 dark:text-gray-400">
          {user.role === 'EMPLOYER' ? 'Employer' : 'Job Seeker'}
        </p>

        {status === 'loading' && (
          <p className="mt-8 text-center text-gray-500 dark:text-gray-400">
            Loading...
          </p>
        )}
        {status === 'error' && (
          <p className="mt-8 text-center text-gray-500 dark:text-gray-400">
            Couldn't load your profile data right now.
          </p>
        )}

        {status === 'success' && user.role === 'CANDIDATE' && (
          <div className="mt-8">
            <p className="mb-4 text-center text-lg text-gray-700 dark:text-gray-300">
              You have applied to{' '}
              <span className="font-bold text-mist-600 dark:text-mist-300">
                {totalCount}
              </span>{' '}
              {totalCount === 1 ? 'job' : 'jobs'}.
            </p>
            <ul className="flex flex-col gap-3">
              {applications.map((application) => (
                <li
                  key={application.id}
                  className="flex items-center justify-between rounded-lg bg-mist-100 px-4 py-3 dark:bg-gray-800"
                >
                  <div>
                    <NavLink
                      to={`/jobs/${application.jobId}`}
                      className="font-semibold text-gray-800 no-underline hover:underline dark:text-gray-100"
                    >
                      {application.job?.title ?? 'Job'}
                    </NavLink>
                    {application.job && (
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {application.job.company}
                      </p>
                    )}
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-mist-700 dark:bg-gray-700 dark:text-mist-300">
                    {application.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {status === 'success' && user.role === 'EMPLOYER' && (
          <div className="mt-8">
            <p className="mb-4 text-center text-lg text-gray-700 dark:text-gray-300">
              You have posted{' '}
              <span className="font-bold text-mist-600 dark:text-mist-300">
                {totalCount}
              </span>{' '}
              {totalCount === 1 ? 'job' : 'jobs'}.
            </p>
            <ul className="flex flex-col gap-3">
              {jobs.map((job) => (
                <li
                  key={job.id}
                  className="flex items-center justify-between rounded-lg bg-mist-100 px-4 py-3 dark:bg-gray-800"
                >
                  <div>
                    <NavLink
                      to={`/jobs/${job.id}`}
                      className="font-semibold text-gray-800 no-underline hover:underline dark:text-gray-100"
                    >
                      {job.title}
                    </NavLink>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {job.applicantCount}{' '}
                      {job.applicantCount === 1 ? 'applicant' : 'applicants'}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-mist-700 dark:bg-gray-700 dark:text-mist-300">
                    {job.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

export default Profile
