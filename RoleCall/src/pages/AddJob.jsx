import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { createJob, JOB_TYPE_OPTIONS, ARRANGEMENT_OPTIONS } from '../api/jobs'

const EXPERIENCE_LEVELS = [
  '0-2 years',
  '2-4 years',
  '4-6 years',
  '6-8 years',
  '8-10 years',
  '10+ years',
]

const INITIAL_FORM = {
  title: '',
  company: '',
  location: '',
  type: '',
  arrangement: '',
  experienceLevel: '',
  salaryMin: '',
  salaryMax: '',
  description: '',
}

function validate(form) {
  const errors = {}

  if (!form.title.trim()) {
    errors.title = 'Job title is required.'
  } else if (form.title.trim().length < 3) {
    errors.title = 'Job title must be at least 3 characters.'
  }

  if (!form.company.trim()) {
    errors.company = 'Company name is required.'
  }

  if (!form.location.trim()) {
    errors.location = 'Location is required.'
  }

  if (!form.type) {
    errors.type = 'Select a job type.'
  }

  if (!form.arrangement) {
    errors.arrangement = 'Select a work arrangement.'
  }

  if (!form.experienceLevel) {
    errors.experienceLevel = 'Select an experience level.'
  }

  const min = Number(form.salaryMin)
  const max = Number(form.salaryMax)

  if (form.salaryMin === '') {
    errors.salaryMin = 'Minimum salary is required.'
  } else if (Number.isNaN(min) || min < 0) {
    errors.salaryMin = 'Minimum salary must be a positive number.'
  }

  if (form.salaryMax === '') {
    errors.salaryMax = 'Maximum salary is required.'
  } else if (Number.isNaN(max) || max < 0) {
    errors.salaryMax = 'Maximum salary must be a positive number.'
  }

  if (!errors.salaryMin && !errors.salaryMax && min > max) {
    errors.salaryMax =
      'Maximum salary must be greater than or equal to the minimum.'
  }

  if (!form.description.trim()) {
    errors.description = 'Description is required.'
  } else if (form.description.trim().length < 50) {
    errors.description = 'Description should be at least 50 characters.'
  }

  return errors
}

function fieldClass(hasError) {
  return `w-full rounded-md border bg-white px-3 py-2 text-gray-900 focus:outline-none dark:bg-gray-700 dark:text-gray-100 ${
    hasError
      ? 'border-red-400 focus:border-red-500 dark:border-red-500'
      : 'border-gray-300 focus:border-mist-500 dark:border-gray-600'
  }`
}

function AddJob() {
  const { user, isLoading } = useAuth()
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    setSubmitted(false)
    setSubmitError('')

    if (Object.keys(validationErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await createJob({
        title: form.title.trim(),
        company: form.company.trim(),
        location: form.location.trim(),
        type: form.type,
        arrangement: form.arrangement,
        experienceLevel: form.experienceLevel,
        salaryMin: Number(form.salaryMin),
        salaryMax: Number(form.salaryMax),
        description: form.description.trim(),
      })
      setSubmitted(true)
      setForm(INITIAL_FORM)
    } catch {
      setSubmitError("Couldn't post this job right now. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return null
  }

  if (!user) {
    return (
      <section className="flex flex-col items-center gap-4 px-6 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          Post a Job
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Log in as an employer to post a job.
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
      <section className="flex flex-col items-center gap-4 px-6 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          Post a Job
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Only employer accounts can post jobs. You're logged in as a job
          seeker.
        </p>
      </section>
    )
  }

  return (
    <section className="flex flex-col items-center px-6 py-16">
      <div className="w-full max-w-2xl rounded-xl bg-white p-8 shadow-lg dark:bg-gray-800">
        <h1 className="text-center text-3xl font-bold text-gray-800 dark:text-gray-100">
          Post a Job
        </h1>
        <p className="mt-2 text-center text-gray-600 dark:text-gray-400">
          Fill in the details below to list your opening.
        </p>

        {submitted && (
          <div className="mt-6 rounded-md bg-green-50 px-4 py-3 text-sm text-green-700 dark:bg-green-500/10 dark:text-green-400">
            Your job has been posted successfully.
          </div>
        )}
        {submitError && (
          <div className="mt-6 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-400">
            {submitError}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 flex flex-col gap-4"
        >
          <div>
            <label
              htmlFor="title"
              className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Job Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              minLength={3}
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Frontend Developer"
              className={fieldClass(errors.title)}
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.title}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="company"
              className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Company Name
            </label>
            <input
              id="company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="e.g. BrightPath Technologies"
              className={fieldClass(errors.company)}
            />
            {errors.company && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.company}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="location"
              className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Location
            </label>
            <input
              id="location"
              name="location"
              type="text"
              required
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Austin, TX"
              className={fieldClass(errors.location)}
            />
            {errors.location && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.location}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="type"
                className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Job Type
              </label>
              <select
                id="type"
                name="type"
                required
                value={form.type}
                onChange={handleChange}
                className={fieldClass(errors.type)}
              >
                <option value="">Select job type</option>
                {JOB_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.type && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.type}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="arrangement"
                className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Work Arrangement
              </label>
              <select
                id="arrangement"
                name="arrangement"
                required
                value={form.arrangement}
                onChange={handleChange}
                className={fieldClass(errors.arrangement)}
              >
                <option value="">Select arrangement</option>
                {ARRANGEMENT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.arrangement && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.arrangement}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="experienceLevel"
              className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Experience Level
            </label>
            <select
              id="experienceLevel"
              name="experienceLevel"
              required
              value={form.experienceLevel}
              onChange={handleChange}
              className={fieldClass(errors.experienceLevel)}
            >
              <option value="">Select experience level</option>
              {EXPERIENCE_LEVELS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.experienceLevel && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.experienceLevel}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="salaryMin"
                className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Minimum Salary ($)
              </label>
              <input
                id="salaryMin"
                name="salaryMin"
                type="number"
                min="0"
                step="1000"
                required
                value={form.salaryMin}
                onChange={handleChange}
                placeholder="e.g. 70000"
                className={fieldClass(errors.salaryMin)}
              />
              {errors.salaryMin && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.salaryMin}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="salaryMax"
                className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Maximum Salary ($)
              </label>
              <input
                id="salaryMax"
                name="salaryMax"
                type="number"
                min="0"
                step="1000"
                required
                value={form.salaryMax}
                onChange={handleChange}
                placeholder="e.g. 90000"
                className={fieldClass(errors.salaryMax)}
              />
              {errors.salaryMax && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.salaryMax}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Job Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={5}
              required
              minLength={50}
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the role, responsibilities, and requirements..."
              className={fieldClass(errors.description)}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.description}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 rounded-md bg-mist-500 px-4 py-2.5 font-medium text-white hover:bg-mist-600 disabled:opacity-60"
          >
            {isSubmitting ? 'Posting...' : 'Post Job'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default AddJob
