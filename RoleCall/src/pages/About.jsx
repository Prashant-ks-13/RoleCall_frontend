import { NavLink } from 'react-router-dom'
import {
  FaSeedling,
  FaChartLine,
  FaGlobeAmericas,
  FaHandsHelping,
} from 'react-icons/fa'
import journey from '../data/journey.json'
import SuccessStoryCarousel from '../components/SuccessStoryCarousel'

const JOURNEY_ICONS = {
  seedling: FaSeedling,
  chart: FaChartLine,
  globe: FaGlobeAmericas,
  hands: FaHandsHelping,
}

function About() {
  return (
    <>
      <section className="bg-indigo-600 px-6 py-16 text-center text-white md:py-20">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Our Story
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
          RoleCall started as a favor between friends. Here's how it grew
          into a place where careers actually happen.
        </p>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-800 dark:text-gray-100">
            The Journey
          </h2>

          <ol className="relative border-s-2 border-mist-200">
            {journey.map(({ year, title, description, icon }) => {
              const Icon = JOURNEY_ICONS[icon]
              return (
                <li key={year} className="mb-10 ms-8 last:mb-0">
                  <span className="absolute -start-5 flex h-10 w-10 items-center justify-center rounded-full bg-mist-600 text-white shadow-md">
                    <Icon />
                  </span>
                  <div className="rounded-xl bg-white p-5 shadow-lg dark:bg-gray-800">
                    <span className="text-sm font-semibold uppercase tracking-wide text-mist-600 dark:text-mist-300">
                      {year}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-gray-800 dark:text-gray-100">
                      {title}
                    </h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                      {description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="bg-mist-50 px-6 py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-800 dark:text-gray-100">
            Success Stories
          </h2>

          <SuccessStoryCarousel />
        </div>
      </section>

      <section className="flex flex-col items-center gap-6 px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          Ready to write your own story?
        </h2>
        <div className="flex gap-4">
          <NavLink
            to="/jobs"
            className="rounded-md bg-mist-500 px-5 py-2.5 font-medium text-white no-underline hover:bg-mist-600"
          >
            Browse Jobs
          </NavLink>
          <NavLink
            to="/add-job"
            className="rounded-md border border-mist-500 px-5 py-2.5 font-medium text-mist-600 no-underline hover:bg-mist-50 dark:text-mist-300 dark:hover:bg-mist-500/10"
          >
            Post a Job
          </NavLink>
        </div>
      </section>
    </>
  )
}

export default About
