import { NavLink } from 'react-router-dom'
import { FaTools } from 'react-icons/fa'

function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <FaTools className="text-6xl text-mist-500" />
      <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100">
        404
      </h1>
      <p className="text-xl font-semibold text-gray-700 dark:text-gray-300">
        This page is under construction
      </p>
      <p className="max-w-md text-gray-600 dark:text-gray-400">
        We're still working on this one. Please check back later.
      </p>
      <NavLink
        to="/"
        className="mt-4 inline-block rounded-md bg-mist-500 px-5 py-2.5 font-medium text-white no-underline hover:bg-mist-600"
      >
        Back to Home
      </NavLink>
    </section>
  )
}

export default NotFound
