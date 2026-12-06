import { useEffect, useState } from 'react'
import { useParams, NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getJob } from '../api/jobs'
import { getApplicationsForJob } from '../api/applications'
import { getPublicProfile } from '../api/users'
import { exportToCsv } from '../utils/exportCsv'
import { isSafeUrl } from '../utils/safeUrl'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { dateStyle: 'medium' })
}

function JobApplicants() {
  const { jobId } = useParams()
  const { user } = useAuth()
  const [job, setJob] = useState(null)
  const [applicants, setApplicants] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    if (!user) return
    let cancelled = false

    getJob(jobId)
      .then(async (jobData) => {
        if (cancelled) return

        if (user.role !== 'EMPLOYER' || jobData.employerId !== user.id) {
          setStatus('forbidden')
          return
        }

        setJob(jobData)

        const { content } = await getApplicationsForJob(jobId, { size: 100 })
        const enriched = await Promise.all(
          content.map(async (application) => {
            try {
              const profile = await getPublicProfile(application.candidateId)
              return { ...application, candidate: profile }
            } catch {
              return { ...application, candidate: null }
            }
          })
        )

        if (!cancelled) {
          setApplicants(enriched)
          setStatus('success')
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [jobId, user])

  const handleExport = () => {
    exportToCsv(
      `rolecall-applicants-${jobId}.csv`,
      applicants.map((a) => ({
        Name: a.candidate?.fullName || 'Not provided',
        Email: 'Not shared',
        Phone: 'Not shared',
        Resume: a.resumeSnapshotUrl || 'Not provided',
        Status: a.status,
        'Applied On': formatDate(a.createdAt),
      }))
    )
  }

  if (!user) {
    return (
      <section className="flex flex-col items-center gap-4 px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Applicants
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Log in as an employer to view applicants.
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

  if (status === 'forbidden') {
    return (
      <section className="flex flex-col items-center px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Applicants
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          You can only view applicants for jobs you posted.
        </p>
      </section>
    )
  }

  if (status === 'error') {
    return (
      <section className="flex flex-col items-center px-6 py-16 text-center">
        <p className="text-gray-500 dark:text-gray-400">
          Couldn't load applicants right now. Please try again later.
        </p>
      </section>
    )
  }

  return (
    <section className="flex flex-col items-center px-6 py-16">
      <div className="w-full max-w-4xl">
        <div className="mb-2 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            Applicants{job ? ` for ${job.title}` : ''}
          </h1>
          {status === 'success' && applicants.length > 0 && (
            <button
              type="button"
              onClick={handleExport}
              className="rounded-md bg-mist-500 px-4 py-2 text-sm font-medium text-white hover:bg-mist-600"
            >
              Export to Excel
            </button>
          )}
        </div>

        <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
          Email and phone number aren't shown here — RoleCall only exposes a
          candidate's public profile fields to employers, which don't
          include contact details.
        </p>

        {status === 'loading' && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            Loading...
          </p>
        )}
        {status === 'success' && applicants.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            No applicants yet.
          </p>
        )}

        {status === 'success' && applicants.length > 0 && (
          <div className="overflow-x-auto rounded-lg bg-white shadow dark:bg-gray-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-mist-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Resume</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Applied On</th>
                </tr>
              </thead>
              <tbody>
                {applicants.map((a) => (
                  <tr
                    key={a.id}
                    className="border-t border-gray-100 dark:border-gray-700 dark:text-gray-200"
                  >
                    <td className="px-4 py-3">
                      {a.candidate?.fullName || 'Not provided'}
                    </td>
                    <td className="px-4 py-3 text-gray-400">Not shared</td>
                    <td className="px-4 py-3 text-gray-400">Not shared</td>
                    <td className="px-4 py-3">
                      {a.resumeSnapshotUrl && isSafeUrl(a.resumeSnapshotUrl) ? (
                        <a
                          href={a.resumeSnapshotUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-mist-600 hover:underline dark:text-mist-300"
                        >
                          View
                        </a>
                      ) : a.resumeSnapshotUrl ? (
                        <span className="text-gray-400">Invalid link</span>
                      ) : (
                        <span className="text-gray-400">Not provided</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-mist-100 px-2 py-1 text-xs font-semibold text-mist-700 dark:bg-mist-500/20 dark:text-mist-300">
                        {a.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">{formatDate(a.createdAt)}</td>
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

export default JobApplicants
